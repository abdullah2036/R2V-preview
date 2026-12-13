// Same handler as the platform's app/api/admin/publish/[code]/route.ts, run in the browser.
import { NextResponse } from '@/lib/preview/next-server';
import { route, readJson, requireRole } from '@/lib/auth/guard';
import { publish } from '@/lib/data/pipeline';

export const POST = route(async (req: Request, ctx: { params: Promise<{ code: string }> }) => {
  const s = await requireRole('admin');
  const code = decodeURIComponent((await ctx.params).code);
  const { region } = await readJson<{ region: string }>(req);
  const r = await publish(code, region, s.uid);
  return NextResponse.json({ ok: true, oppCode: r.oppCode });
});
