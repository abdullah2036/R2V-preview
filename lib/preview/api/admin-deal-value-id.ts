// Same handler as the platform's app/api/admin/deal-value/[id]/route.ts, run in the browser.
import { NextResponse } from '@/lib/preview/next-server';
import { route, readJson, requireRole } from '@/lib/auth/guard';
import { setDealValue } from '@/lib/data/pipeline';

export const POST = route(async (req: Request, ctx: { params: Promise<{ id: string }> }) => {
  await requireRole('admin');
  const { value } = await readJson<{ value: number }>(req);
  const r = await setDealValue((await ctx.params).id, Number(value));
  return NextResponse.json({ ok: true, commission: r.commission });
});
