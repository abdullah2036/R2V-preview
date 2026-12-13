/**
 * Database access for the preview: the same Postgres schema and queries as the platform, running inside the
 * visitor's browser (PGlite). Each visitor starts from a ready-made copy of the demo data (built with the site) and
 * their changes are kept in this browser only; nothing is sent to a server. Same interface as the platform's lib/db.
 */
import type { PGlite } from '@electric-sql/pglite';
import { MIGRATIONS, VERSION } from '@/lib/preview/migrations.generated';

export type Row = Record<string, unknown>;
type Runner = <T = Row>(text: string, params?: unknown[]) => Promise<T[]>;
/** Inside a transaction: the query runner plus a multi-statement exec bound to the same transaction. */
export type TxRunner = Runner & { exec: (sql: string) => Promise<void> };

const JSON_VALUE = Symbol.for('r2v.json');
export interface JsonParam { readonly [JSON_VALUE]: unknown }
/** Mark a value for a json/jsonb column. */
export function json(value: unknown): JsonParam {
  return { [JSON_VALUE]: value } as JsonParam;
}
const isJson = (p: unknown): p is JsonParam => typeof p === 'object' && p !== null && JSON_VALUE in p;
const prep = (params: unknown[]) => params.map((p) => (p === undefined ? null : isJson(p) ? JSON.stringify(p[JSON_VALUE]) : p));

export function assertDbConfig(): void {}

const DAY = 86_400_000;
const g = globalThis as unknown as { __r2vDb?: Promise<PGlite> };
const browser = typeof window !== 'undefined';

/* ---------- engine files ---------- */

/** Fetch a file shipped gzipped; decompress unless the host already did. */
async function asset(name: string): Promise<ArrayBuffer> {
  const res = await fetch(`/pglite/${name}?v=${VERSION}`);
  if (!res.ok) throw new Error(`could not load ${name}`);
  const buf = await res.arrayBuffer();
  const b = new Uint8Array(buf, 0, 2);
  if (b[0] !== 0x1f || b[1] !== 0x8b) return buf;
  return new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}

let engine: Promise<[ArrayBuffer, ArrayBuffer, ArrayBuffer]> | undefined;
/** Start downloading the engine early (e.g. while the visitor reads the landing page). */
export function preloadEngine() {
  if (!browser) return;
  if (!engine) {
    // the demo copy is only needed on a first visit; fetching it now just puts it in the browser cache
    void fetch(`/pglite/demo.tar.gz?v=${VERSION}`).then((r) => r.arrayBuffer()).catch(() => {});
  }
  engine ??= Promise.all([asset('pglite.wasm.gz'), asset('initdb.wasm.gz'), asset('pglite.data.gz')]);
  engine.catch(() => { engine = undefined; });
}

/* ---------- the visitor's saved copy (IndexedDB) ---------- */

const STORE = 'snapshots';
function idb<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T> | void): Promise<T | undefined> {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open('r2v-preview', 1);
    open.onupgradeneeded = () => open.result.createObjectStore(STORE);
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result;
      const tx = db.transaction(STORE, mode);
      const req = fn(tx.objectStore(STORE));
      tx.oncomplete = () => { db.close(); resolve(req ? req.result : undefined); };
      tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
    };
  });
}

const readSaved = () => idb<Blob>('readonly', (s) => s.get(VERSION)).catch(() => undefined);

let saving: Promise<void> | null = null;
let again = false;
/** Keep the visitor's changes: called after every change; saves are coalesced. */
export function persist(): void {
  if (!browser || !g.__r2vDb) return;
  if (saving) { again = true; return; }
  saving = (async () => {
    do {
      again = false;
      const db = await g.__r2vDb!;
      const snap = await db.dumpDataDir('gzip');
      await idb('readwrite', (s) => { s.clear(); s.put(snap, VERSION); });
    } while (again);
  })().catch((e) => console.warn('[preview] could not save changes in this browser', e)).finally(() => { saving = null; });
}

/** Throw away this visitor's copy and start again from the demo data. */
export async function resetDatabase(): Promise<void> {
  await saving?.catch(() => {});
  try { await (await g.__r2vDb)?.close(); } catch { /* already closed */ }
  g.__r2vDb = undefined;
  await idb('readwrite', (s) => { s.clear(); }).catch(() => {});
}

/* ---------- opening ---------- */

/** Move every date in the demo data forward so it reads as recent (it was built when the site was deployed). */
async function freshenDates(db: PGlite) {
  const at = (await db.query<{ v: string }>(`select value as v from preview_meta where key = 'seeded_at'`)).rows[0]?.v;
  const days = at ? Math.floor((Date.now() - Number(at)) / DAY) : 0;
  if (days <= 0) return;
  const cols = (await db.query<{ t: string; c: string; ty: string }>(
    `select table_name as t, column_name as c, data_type as ty from information_schema.columns
      where table_schema = 'public' and data_type in ('timestamp with time zone', 'timestamp without time zone', 'date')
        and table_name not in ('schema_migrations', 'preview_meta')`,
  )).rows;
  await db.transaction(async (t) => {
    for (const { t: table, c, ty } of cols) {
      const step = ty === 'date' ? `${days}` : `interval '${days} days'`;
      await t.query(`update "${table}" set "${c}" = "${c}" + ${step} where "${c}" is not null`);
    }
    await t.query(`update preview_meta set value = $1 where key = 'seeded_at'`, [String(Number(at) + days * DAY)]);
  });
}

async function open(): Promise<PGlite> {
  const { PGlite } = await import('@electric-sql/pglite');
  // building the demo copy at deploy time (Node): a blank in-memory database
  if (!browser) return PGlite.create();

  preloadEngine();
  const saved = await readSaved();
  const [[pg, initdb, data], start] = await Promise.all([
    engine!,
    saved ?? asset('demo.tar.gz').then((b) => new Blob([b], { type: 'application/x-tar' })),
  ]);
  const [pgliteWasmModule, initdbWasmModule] = await Promise.all([WebAssembly.compile(pg), WebAssembly.compile(initdb)]);
  const db = await PGlite.create({
    pgliteWasmModule, initdbWasmModule, fsBundle: new Blob([data]), loadDataDir: start, relaxedDurability: true,
  });
  if (!saved) await freshenDates(db);
  return db;
}

function driver(): Promise<PGlite> {
  if (!g.__r2vDb) g.__r2vDb = open().catch((e) => { g.__r2vDb = undefined; throw e; });
  return g.__r2vDb;
}

/** The visitor's copy, ready for queries. */
export async function dbReady(): Promise<void> {
  await driver();
}

/** Apply pending migrations (used when building the demo copy). */
export async function migrate(): Promise<void> {
  const db = await driver();
  await db.exec(`create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())`);
  const applied = new Set((await db.query<{ name: string }>(`select name from schema_migrations`)).rows.map((r) => r.name));
  for (const m of MIGRATIONS) {
    if (applied.has(m.name)) continue;
    await db.transaction(async (t) => {
      await t.exec(m.sql);
      await t.query(`insert into schema_migrations (name) values ($1) on conflict do nothing`, [m.name]);
    });
  }
}

type Hook = () => Promise<void>;
export function onReady(_h: Hook) {}

export async function query<T = Row>(text: string, params: unknown[] = []): Promise<T[]> {
  const db = await driver();
  return (await db.query<T>(text, prep(params))).rows;
}

export async function one<T = Row>(text: string, params: unknown[] = []): Promise<T | null> {
  const rows = await query<T>(text, params);
  return rows[0] ?? null;
}

export async function tx<T>(fn: (q: TxRunner) => Promise<T>): Promise<T> {
  const db = await driver();
  return db.transaction((t) => {
    const run: Runner = async <R,>(text: string, params: unknown[] = []) => (await t.query<R>(text, prep(params))).rows;
    return fn(Object.assign(run, { exec: async (text: string) => { await t.exec(text); } }));
  });
}

/** The engine itself, for building the demo copy. */
export const engineFor = driver;
