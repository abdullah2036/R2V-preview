// Same handler as the platform's app/api/interests/route.ts, run in the browser.
import { NextResponse } from '@/lib/preview/next-server';
import { route, readJson, requireRole } from '@/lib/auth/guard';
import { expressInterest } from '@/lib/data/deals';

export const POST = route(async (req: Request) => {
  const s = await requireRole('partner');
  const { code, message } = await readJson<{ code: string; message?: string }>(req);
  const r = await expressInterest(s, String(code ?? ''), message ?? '');
  return NextResponse.json({ ok: true, id: r.id, stage: r.stage });
});
