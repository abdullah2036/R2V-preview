// Same handler as the platform's app/api/lang/route.ts, run in the browser.
import { NextResponse } from '@/lib/preview/next-server';
import { getSession } from '@/lib/auth/guard';
import { query } from '@/lib/db';
import { isLang } from '@/lib/i18n';

/** POST /api/lang { lang } — remembers the interface language on the signed-in account, so emails match it. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  if (!isLang(body?.lang)) return NextResponse.json({ ok: false }, { status: 400 });
  const s = await getSession();
  if (s) await query(`update users set lang = $2 where id = $1`, [s.uid, body.lang]).catch(() => {});
  return NextResponse.json({ ok: true });
}
