/** The two pieces of next/server the platform's request handlers use, for running them in the browser. */
export const NextResponse = {
  json(body: unknown, init: ResponseInit = {}) {
    const headers = new Headers(init.headers);
    headers.set('content-type', 'application/json');
    return new Response(JSON.stringify(body), { ...init, headers });
  },
};
export function after(fn: () => unknown) { setTimeout(() => { void fn(); }, 0); }
