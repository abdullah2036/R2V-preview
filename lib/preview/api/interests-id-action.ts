// Same handler as the platform's app/api/interests/[id]/[action]/route.ts, run in the browser.
import { NextResponse } from '@/lib/preview/next-server';
import { route, requireRole } from '@/lib/auth/guard';
import { transition, type Action } from '@/lib/data/deals';

export const POST = route(async (_req: Request, ctx: { params: Promise<{ id: string; action: string }> }) => {
  const s = await requireRole('owner', 'partner');
  const { id, action } = await ctx.params;
  if (!['approve', 'decline', 'sign', 'confirm'].includes(action)) return NextResponse.json({ ok: false, error: 'إجراء غير معروف' }, { status: 400 });
  const r = await transition(id, s, action as Action);
  return NextResponse.json({ ok: true, stage: r.stage });
});
