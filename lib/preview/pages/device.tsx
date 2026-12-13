// Same data loading as the platform's app/[lang]/device/page.tsx, run in the browser.
import { DeviceClient } from '@/components/screens/DeviceClient';
import { pageSession } from '@/lib/auth/guard';
import { userVals } from '@/components/ui/user';
import { serverLang } from '@/lib/i18n-server';
import { getSubmission } from '@/lib/data/submissions';
import { one } from '@/lib/db';

export default async function Page() {
  const s = await pageSession('owner');
  const sub = await getSubmission(s.uid);
  const dev = await one<{ calibrated_at: string | null }>(`select calibrated_at from device_state where owner_id = $1`, [s.uid]);
  const lab = sub ? await one<{ mg: number | null; diffs: { mg?: number; ec?: number } | null }>(`select mg, diffs from lab_results where submission_id = $1`, [sub.id]) : null;
  const a = sub?.analysis;
  return (
    <DeviceClient
      user={userVals(s, await serverLang())}
      data={{
        ec: a?.ecMs ?? (a ? a.sensors.rejectEcUs / 1000 : 98.6),
        mg: a ? a.composition.mg.value : 2600,
        flowH: a ? a.flowM3d / 24 : 500,
        labMg: lab?.mg ?? null,
        calibratedAt: dev?.calibrated_at ? new Date(dev.calibrated_at).toISOString() : null,
        accMg: lab?.diffs?.mg ?? null, accEc: lab?.diffs?.ec ?? null,
      }}
    />
  );
}
