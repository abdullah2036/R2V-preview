/**
 * Answers the screens' /api/ requests inside the browser with the platform's own handlers, against the visitor's
 * copy of the database. Every other request goes to the network as usual.
 */
import { dbReady, persist } from '@/lib/db';
import { ROUTES } from './routes';

const reply = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

async function handle(req: Request): Promise<Response> {
  const { pathname } = new URL(req.url);
  for (const r of ROUTES) {
    const m = r.re.exec(pathname);
    if (!m) continue;
    const fn = (await r.load())[req.method as 'GET' | 'POST'];
    if (!fn) return reply({ ok: false, error: 'Method not allowed' }, 405);
    await dbReady();
    const params = Object.fromEntries(r.keys.map((k, i) => [k, m[i + 1]]));
    const res = await fn(req, { params: Promise.resolve(params) as Promise<never> });
    if (req.method !== 'GET' && res.ok) persist(); // keep the visitor's change in this browser
    return res;
  }
  return reply({ ok: true }, 200); // requests the preview has no use for (e.g. sign-out, health)
}

let installed = false;
export function installApi() {
  if (installed || typeof window === 'undefined') return;
  installed = true;
  const network = window.fetch.bind(window);
  window.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
    const href = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    const url = new URL(href, location.href);
    if (url.origin !== location.origin || !url.pathname.startsWith('/api/')) return network(input, init);
    return handle(input instanceof Request ? input : new Request(url, init));
  };
}
