/** Runs before every page: picks the interface language from the cookie (Arabic by default) and serves that version
 *  under the same URL, and sends visitors to the role choice (or their own home) the way the platform does. */
import { NextResponse, type NextRequest } from 'next/server';
import { LANG_COOKIE, asLang, isLang } from '@/lib/i18n';
import { PREVIEW_COOKIE, asRole } from '@/lib/preview/roles';
import { safeNext } from '@/lib/auth/next';

const OWNER = ['/upload', '/owner', '/offers', '/device'];
const YEAR = 60 * 60 * 24 * 365;

export async function proxy(req: NextRequest) {
  const { pathname, search, searchParams } = req.nextUrl;

  // ?lang=en or ?lang=ar on any page link switches the language and drops the parameter
  const asked = searchParams.get('lang');
  if (isLang(asked)) {
    const clean = req.nextUrl.clone();
    clean.searchParams.delete('lang');
    const res = NextResponse.redirect(clean);
    res.cookies.set(LANG_COOKIE, asked, { path: '/', maxAge: YEAR, sameSite: 'lax', secure: req.nextUrl.protocol === 'https:' });
    return res;
  }

  const role = asRole(req.cookies.get(PREVIEW_COOKIE)?.value);
  if (pathname.startsWith('/admin') || OWNER.some((p) => pathname === p || pathname.startsWith(p + '/'))) {
    if (pathname.startsWith('/admin')) {
      if (role !== 'admin') return NextResponse.redirect(new URL('/team', req.url));
    } else {
      if (!role) return NextResponse.redirect(new URL(`/signup?mode=login&next=${encodeURIComponent(pathname + search)}`, req.url));
      if (role !== 'owner') return NextResponse.redirect(new URL(role === 'admin' ? '/admin' : '/market', req.url));
    }
  }
  if (pathname === '/team/signup' || (pathname === '/team' && role === 'admin')) return NextResponse.redirect(new URL(role === 'admin' ? '/admin' : '/team', req.url));
  // already exploring: the role choice sends the visitor on, as the sign-up page does for signed-in users
  if (pathname === '/signup' && role) {
    const next = safeNext(searchParams.get('next'));
    return NextResponse.redirect(new URL(next && role === 'owner' ? next : role === 'admin' ? '/admin' : role === 'partner' ? '/market' : '/owner', req.url));
  }

  const url = req.nextUrl.clone();
  url.pathname = `/${asLang(req.cookies.get(LANG_COOKIE)?.value)}${pathname === '/' ? '' : pathname}`;
  return NextResponse.rewrite(url);
}

// every page; not API routes, Next's own files or static files
export const config = { matcher: ['/((?!api/|_next/|.*\\.[a-z0-9]+$).*)'] };
