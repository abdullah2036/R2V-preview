// Same handler as the platform's app/api/admin/verify/[code]/route.ts, run in the browser.
import { NextResponse } from '@/lib/preview/next-server';
import { route, readJson, requireRole } from '@/lib/auth/guard';
import { approveLab, requestRemeasure, saveLab } from '@/lib/data/pipeline';

export const POST = route(async (req: Request, ctx: { params: Promise<{ code: string }> }) => {
  const s = await requireRole('admin');
  const code = decodeURIComponent((await ctx.params).code);
  const body = await readJson<{ action: string; mg?: number; ca?: number; ec?: number; recoveryPct?: number }>(req);
  const lab = { mg: body.mg, ca: body.ca, ec: body.ec, recoveryPct: body.recoveryPct };
  if (body.action === 'approve') {
    const { analysis } = await approveLab(code, lab, s.uid);
    return NextResponse.json({ ok: true, rvi: analysis.rvi, confidence: analysis.confidence });
  }
  if (body.action === 'remeasure') { await requestRemeasure(code, s.uid); return NextResponse.json({ ok: true }); }
  if (body.action === 'save') { const a = await saveLab(code, lab); return NextResponse.json({ ok: true, diffs: a.lab?.diffs ?? {}, maxDiff: a.lab?.maxDiffPct ?? null, rvi: a.rvi }); }
  return NextResponse.json({ ok: false, error: 'إجراء غير معروف' }, { status: 400 });
});
