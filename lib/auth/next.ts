/** A post-login destination is accepted only as a same-site path: no scheme, no `//`, no backslash (raw or encoded). */
export function safeNext(next: unknown): string | null {
  if (typeof next !== 'string' || !next.startsWith('/') || next.startsWith('//')) return null;
  if (next.includes('\\') || /%5c/i.test(next)) return null;
  return /^\/[\w\-/.?=&%]*$/.test(next) ? next : null;
}
