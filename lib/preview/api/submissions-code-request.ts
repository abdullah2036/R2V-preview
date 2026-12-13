// Same handler as the platform's app/api/submissions/[code]/request/route.ts, run in the browser.
import { NextResponse } from '@/lib/preview/next-server';
import { route, requireRole } from '@/lib/auth/guard';
import { requestVerification } from '@/lib/data/submissions';

export const POST = route(async (_req: Request, ctx: { params: Promise<{ code: string }> }) => {
  const s = await requireRole('owner');
  const { code } = await ctx.params;
  const sub = await requestVerification(s.uid, decodeURIComponent(code));
  return NextResponse.json({ ok: true, status: sub.status });
});
