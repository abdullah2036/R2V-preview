// Same data loading as the platform's app/[lang]/admin/verify/[code]/page.tsx, run in the browser.
import { notFound } from 'next/navigation';
import { VerifyClient } from '@/components/screens/VerifyClient';
import { pageSession } from '@/lib/auth/guard';
import { userVals } from '@/components/ui/user';
import { serverLang } from '@/lib/i18n-server';
import { getSubmissionByCode } from '@/lib/data/submissions';
import { query, one } from '@/lib/db';

const fmt = (v: number, d = 0) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

export default async function Page({ params }: { params: Promise<{ code: string }> }) {
  const s = await pageSession('admin');
  const code = decodeURIComponent((await params).code);
  const sub = await getSubmissionByCode(code);
  if (!sub) notFound();
  const owner = await one<{ org_name: string }>(`select org_name from users where id = $1`, [sub.owner_id]);
  const lab = await one<{ mg: number | null; ca: number | null; ec: number | null; recovery_pct: number | null }>(`select mg, ca, ec, recovery_pct from lab_results where submission_id = $1`, [sub.id]);
  const means = await one<{ mg: number | null; ca: number | null; ec: number | null }>(`select avg(mg) as mg, avg(ca) as ca, avg(ec) as ec from sample_rows where submission_id = $1`, [sub.id]);
  const opp = await one<{ id: string; code: string }>(`select id, code from opportunities where submission_id = $1`, [sub.id]);
  const sent = opp ? await one<{ c: number }>(`select count(*)::int as c from match_sends where opportunity_id = $1`, [opp.id]) : null;
  const month = new Date(); month.setUTCDate(1); month.setUTCHours(0, 0, 0, 0);
  const stats = (await query<{ verified: number; avg: number | null; remeasured: number }>(
    `select count(*) filter (where decision = 'approved')::int as verified, avg(max_diff) filter (where decision = 'approved') as avg,
            count(*) filter (where decision = 'remeasure')::int as remeasured
     from lab_results where decided_at >= $1`, [month.toISOString()]))[0];
  const a = sub.analysis;
  const num = (x: unknown) => (x === null || x === undefined ? null : Number(x));
  const minerals = a.recommended === 'minerals';
  const lang = await serverLang();
  const en = lang === 'en';
  return (
    <VerifyClient
      user={userVals(s, lang)}
      data={{
        code: sub.code, org: owner?.org_name ?? '', status: sub.status, oppCode: opp?.code ?? null, sentCount: sent?.c ?? 0,
        sensor: { mg: num(means?.mg), ca: num(means?.ca), ec: num(means?.ec) },
        lab: { mg: num(lab?.mg), ca: num(lab?.ca), ec: num(lab?.ec), rec: num(lab?.recovery_pct) },
        rvi: sub.rvi, recommended: a.recommended, title: a.opportunity.title,
        v1: minerals ? `${fmt(a.composition.mg.value)} mg/L` : `${fmt(a.irrigation.volumeM3d)} ${en ? 'm³/day' : 'm³/يوم'}`,
        v2: minerals ? `${fmt(a.mgTheoreticalTpd, 1)} ${en ? 't/day' : 'طن/يوم'}` : `EC ${fmt(a.irrigation.productEcDsM, 1)} dS/m`,
        stats: { verified: stats?.verified ?? 0, avgDiff: Number(stats?.avg ?? 0), remeasured: stats?.remeasured ?? 0 },
      }}
    />
  );
}
