// Same handler as the platform's app/api/device/route.ts, run in the browser.
import { NextResponse } from '@/lib/preview/next-server';
import { route, readJson, requireRole } from '@/lib/auth/guard';
import { one } from '@/lib/db';

export const POST = route(async (req: Request) => {
  const s = await requireRole('owner');
  const { action } = await readJson<{ action: string }>(req);
  if (action !== 'calibrate') return NextResponse.json({ ok: false, error: 'إجراء غير معروف' }, { status: 400 });
  const r = await one<{ calibrated_at: string }>(
    `insert into device_state (owner_id, calibrated_at) values ($1, now())
     on conflict (owner_id) do update set calibrated_at = now() returning calibrated_at`, [s.uid]);
  return NextResponse.json({ ok: true, calibratedAt: new Date(r!.calibrated_at).toISOString() });
});
