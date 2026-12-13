// Same handler as the platform's app/api/admin/team/[id]/[action]/route.ts, run in the browser.
import { NextResponse } from '@/lib/preview/next-server';
import { route, requireRole } from '@/lib/auth/guard';
import { decideTeamRequest } from '@/lib/auth/team';

const ERRORS = {
  not_found: 'هذا الطلب لم يعد بانتظار الموافقة',
  taken: 'هذا البريد صار مسجّلًا لحساب آخر، فرُفض الطلب',
};

export const POST = route(async (_req: Request, ctx: { params: Promise<{ id: string; action: string }> }) => {
  const s = await requireRole('admin');
  const { id, action } = await ctx.params;
  if (action !== 'approve' && action !== 'reject') return NextResponse.json({ ok: false, error: 'طلب غير صالح' }, { status: 400 });
  const r = await decideTeamRequest(id, action === 'approve', s.uid);
  if (r.ok) return NextResponse.json({ ok: true });
  return NextResponse.json({ ok: false, error: ERRORS[r.error] }, { status: r.error === 'not_found' ? 404 : 409 });
});
