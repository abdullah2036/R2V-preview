// Same handler as the platform's app/api/opportunities/[code]/route.ts, run in the browser.
import { NextResponse } from '@/lib/preview/next-server';
import { route, getSession } from '@/lib/auth/guard';
import { getOpportunity } from '@/lib/data/deals';

/** Public read; identity fields appear only for a partner who signed this opportunity's NDA. */
export const GET = route(async (_req: Request, ctx: { params: Promise<{ code: string }> }) => {
  const s = await getSession();
  const o = await getOpportunity(decodeURIComponent((await ctx.params).code), s);
  if (!o) return NextResponse.json({ ok: false, error: 'الفرصة غير موجودة' }, { status: 404 });
  return NextResponse.json({ ok: true, opportunity: o }, { headers: { 'cache-control': 'no-store' } });
});
