import { LANG_COOKIE, asLang, type Lang } from './i18n';

/** Interface language: on the server from the request cookie, in the browser from document.cookie. */
export async function serverLang(): Promise<Lang> {
  if (typeof document !== 'undefined') {
    return asLang(document.cookie.match(new RegExp(`(?:^|; )${LANG_COOKIE}=([^;]*)`))?.[1]);
  }
  try {
    const { cookies } = await import('next/headers');
    return asLang((await cookies()).get(LANG_COOKIE)?.value);
  } catch { return 'ar'; }
}
