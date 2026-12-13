// Same handler as the platform's app/api/admin/match/[opp]/route.ts, run in the browser.
import { NextResponse } from '@/lib/preview/next-server';
import { route, requireRole } from '@/lib/auth/guard';
import { sendMatches } from '@/lib/data/pipeline';

export const POST = route(async (_req: Request, ctx: { params: Promise<{ opp: string }> }) => {
  await requireRole('admin');
  const sent = await sendMatches(decodeURIComponent((await ctx.params).opp), 3);
  return NextResponse.json({ ok: true, sent });
});
