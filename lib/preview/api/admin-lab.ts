// Same handler as the platform's app/api/admin/lab/route.ts, run in the browser.
import { NextResponse } from '@/lib/preview/next-server';
import { route, readJson, requireRole } from '@/lib/auth/guard';
import { saveLab } from '@/lib/data/pipeline';
import { query } from '@/lib/db';

/** Lab results file: rows matched to submissions by submission code (RK-…) or by a sample ID inside a submission. */
export const POST = route(async (req: Request) => {
  await requireRole('admin');
  const { rows } = await readJson<{ rows: { code?: string; mg?: number; ca?: number; ec?: number; recoveryPct?: number }[] }>(req);
  if (!Array.isArray(rows)) return NextResponse.json({ ok: false, error: 'لا توجد صفوف' }, { status: 400 });
  let matched = 0;
  const seen = new Set<string>();
  for (const r of rows.slice(0, 2000)) {
    const key = String(r.code ?? '').trim();
    if (!key) continue;
    const hit = await query<{ code: string }>(
      `select s.code from submissions s where s.status in ('verification_requested', 'verified', 'remeasure')
         and (s.code = $1 or exists (select 1 from sample_rows sr where sr.submission_id = s.id and sr.sample_id = $1))
       order by s.created_at desc limit 1`, [key]);
    if (!hit.length || seen.has(hit[0].code)) continue;
    try {
      await saveLab(hit[0].code, { mg: r.mg ?? null, ca: r.ca ?? null, ec: r.ec ?? null, recoveryPct: r.recoveryPct ?? null }, 'excel');
      seen.add(hit[0].code);
      matched++;
    } catch { /* skip rows that cannot be scored */ }
  }
  return NextResponse.json({ ok: true, matched, total: rows.length });
});
