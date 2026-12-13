/** Session access for the preview: no accounts, the visitor picks a role and uses that role's demo account. */
import { redirect } from 'next/navigation';
import type { Role, Session } from './session';
import { HttpError } from '@/lib/http';
import { serverLang } from '@/lib/i18n-server';
import { errorEn } from '@/lib/i18n-errors';
import { one } from '@/lib/db';
import { PREVIEW_COOKIE, asRole, DEMO_EMAIL } from '@/lib/preview/roles';

function cookieRole(): Role | null {
  if (typeof document === 'undefined') return null;
  return asRole(document.cookie.match(new RegExp(`(?:^|; )${PREVIEW_COOKIE}=([^;]*)`))?.[1]);
}

/** The visitor's demo account for the role they picked, or null before they pick one. */
export async function getSession(): Promise<Session | null> {
  const role = cookieRole();
  if (!role) return null;
  const u = await one<{ id: string; name: string; org_name: string }>('select id, name, org_name from users where email = $1', [DEMO_EMAIL[role]]);
  return u ? { uid: u.id, role, name: u.name, org: u.org_name } : null;
}

/** For pages: send the visitor to the role choice when they have not picked one, or to their home in the wrong role. */
export async function pageSession(...roles: Role[]): Promise<Session> {
  const s = await getSession();
  if (!s || !roles.includes(s.role)) {
    if (roles.includes('admin') && roles.length === 1) redirect('/team');
    redirect(s ? homeFor(s.role) : '/signup?mode=login');
  }
  return s;
}

export function homeFor(role: Role): string {
  return role === 'admin' ? '/admin' : role === 'partner' ? '/market' : '/owner';
}

export { HttpError };

export async function requireRole(...roles: Role[]): Promise<Session> {
  const s = await getSession();
  if (!s) throw new HttpError(401, 'سجّل الدخول أولًا');
  if (!roles.includes(s.role)) throw new HttpError(403, 'هذا الإجراء غير متاح لنوع حسابك');
  return s;
}

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

/** Error responses in the interface language. */
async function inLang(res: Response): Promise<Response> {
  if (res.status < 400 || !res.headers.get('content-type')?.includes('json') || (await serverLang()) !== 'en') return res;
  const body = await res.clone().json().catch(() => null) as { error?: unknown } | null;
  if (!body || typeof body.error !== 'string') return res;
  return jsonResponse({ ...body, error: errorEn(body.error) }, res.status);
}

/** Wrap a handler: HttpError -> JSON error response; anything else -> 500. */
export function route<A extends unknown[]>(fn: (...args: A) => Promise<Response>) {
  return async (...args: A): Promise<Response> => {
    let res: Response;
    try {
      res = await fn(...args);
    } catch (e) {
      if (e instanceof HttpError) res = jsonResponse({ ok: false, error: e.message }, e.status);
      else {
        console.error(e);
        res = jsonResponse({ ok: false, error: 'حدث خطأ غير متوقع، حاول مرة أخرى' }, 500);
      }
    }
    return inLang(res);
  };
}

export async function readJson<T = Record<string, unknown>>(req: Request): Promise<T> {
  try { return (await req.json()) as T; } catch { throw new HttpError(400, 'طلب غير صالح'); }
}
