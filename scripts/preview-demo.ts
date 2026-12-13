// Builds the ready-made demo database every visitor's browser starts from (public/pglite/demo.tar.gz).
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { engineFor, migrate } from '@/lib/db';
import { seedDemo } from '@/lib/data/seed';

/**
 * The write-ahead log segment still holds everything written while building; the database only reads it from the
 * last checkpoint on. Blank the pages before that so the file compresses to almost nothing.
 */
function slimWal(tar: Buffer): Buffer {
  const entries = new Map<string, { at: number; size: number }>();
  for (let off = 0; off + 512 <= tar.length;) {
    const name = tar.toString('utf8', off, off + 100).replace(/\0.*$/s, '');
    if (!name) break;
    const size = parseInt(tar.toString('utf8', off + 124, off + 136).replace(/\0.*$/s, '').trim() || '0', 8);
    entries.set(name.replace(/^\/+/, ''), { at: off + 512, size });
    off += 512 + Math.ceil(size / 512) * 512;
  }
  const find = (test: (name: string) => boolean) => [...entries].find(([n]) => test(n))?.[1];
  const control = find((n) => n.endsWith('global/pg_control'));
  if (!control) return tar;
  const redo = tar.readBigUInt64LE(control.at + 40); // ControlFileData.checkPointCopy.redo
  const seg = (redo / 0x1000000n).toString(16).toUpperCase().padStart(8, '0');
  const wal = find((n) => /pg_wal\/[0-9A-F]{24}$/.test(n) && n.endsWith(seg));
  if (!wal) return tar;
  const keepFrom = Number((redo % 0x1000000n) / 8192n) * 8192; // the page holding the redo point, and after
  // keep the segment's first page (its header is checked) and the page holding the redo point onwards
  if (keepFrom > 8192) tar.fill(0, wal.at + 8192, wal.at + Math.min(keepFrom, wal.size));
  return tar;
}

async function main() {
  const t0 = Date.now();
  await migrate();
  const db = await engineFor();
  await db.exec(`create table if not exists preview_meta (key text primary key, value text not null)`);
  await seedDemo();
  await db.query(`insert into preview_meta (key, value) values ('seeded_at', $1) on conflict (key) do update set value = excluded.value`, [String(Date.now())]);
  await db.exec('checkpoint');
  const tar = Buffer.from(await (await db.dumpDataDir('none')).arrayBuffer());
  const out = path.join(process.cwd(), 'public', 'pglite', 'demo.tar.gz');
  fs.writeFileSync(out, zlib.gzipSync(slimWal(tar), { level: 9 }));
  await db.close();
  console.log(`[preview] demo database ready (${Math.round(fs.statSync(out).size / 1024)} KB, ${Date.now() - t0} ms)`);
}

main().catch((e) => { console.error(e); process.exit(1); });
