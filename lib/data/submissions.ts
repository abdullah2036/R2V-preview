/** Plant submissions: an uploaded batch of samples plus its stored AI analysis. */
import { query, one, tx, json } from '@/lib/db';
import { HttpError } from '@/lib/http';
import { analyze, type Analysis, type SampleRow, type LabInput } from '@/lib/ai/analyze';
import { notify, teamEmail } from '@/lib/email/send';
import { tpl } from '@/lib/email/templates';

export const MAX_ROWS = 5000;

export type SubmissionStatus = 'analyzed' | 'verification_requested' | 'verified' | 'remeasure' | 'published';
export interface SubmissionRow {
  id: string; code: string; owner_id: string; source: 'excel' | 'manual' | 'sensor'; file_name: string | null;
  row_count: number; plant_type: 'seawater' | 'brackish'; analysis: Analysis; rvi: number;
  recommended: 'minerals' | 'irrigation'; status: SubmissionStatus;
  requested_at: string | null; verified_at: string | null; published_at: string | null; created_at: string;
}

const COLS = 'id, code, owner_id, source, file_name, row_count, plant_type, analysis, rvi, recommended, status, requested_at, verified_at, published_at, created_at';

const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : null);
const str = (v: unknown, max = 200) => (v === null || v === undefined ? null : String(v).slice(0, max) || null);

/** Keep only the fields we store, with numbers checked. */
export function cleanRows(rows: unknown): SampleRow[] {
  if (!Array.isArray(rows)) throw new HttpError(400, 'لا توجد صفوف في الطلب');
  return rows.map((r: Record<string, unknown>) => ({
    sampleId: str(r?.sampleId, 80), sampledAt: typeof r?.sampledAt === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(r.sampledAt) ? r.sampledAt : null,
    mg: num(r?.mg), ca: num(r?.ca), na: num(r?.na), k: num(r?.k), cl: num(r?.cl), so4: num(r?.so4), hco3: num(r?.hco3),
    ec: num(r?.ec), feedEc: num(r?.feedEc), ph: num(r?.ph), tempC: num(r?.tempC), recovery: num(r?.recovery), flow: num(r?.flow),
    notes: str(r?.notes, 500), labName: str(r?.labName, 120),
  }));
}

function saudiDate(d = new Date()): string {
  const k = new Date(d.getTime() + 3 * 3600 * 1000); // Arabia Standard Time
  return `${k.getUTCFullYear()}-${String(k.getUTCMonth() + 1).padStart(2, '0')}${String(k.getUTCDate()).padStart(2, '0')}`;
}

export async function createSubmission(
  ownerId: string,
  input: { rows: unknown; source: 'excel' | 'manual' | 'sensor'; fileName?: string | null; plantType?: 'seawater' | 'brackish'; isDemo?: boolean; createdAt?: Date },
): Promise<{ code: string; analysis: Analysis }> {
  const rows = cleanRows(input.rows);
  if (!rows.length) throw new HttpError(400, 'لا توجد صفوف صالحة للاستيراد');
  if (rows.length > MAX_ROWS) throw new HttpError(400, `الحد الأقصى ${MAX_ROWS.toLocaleString('en-US')} صف في الملف الواحد`);
  const ecs = rows.map((r) => r.ec).filter((x): x is number => typeof x === 'number' && x > 0);
  const meanEc = ecs.length ? ecs.reduce((a, b) => a + b, 0) / ecs.length : null;
  // seawater RO reject runs ~60-110 mS/cm; brackish RO reject is well under 30 mS/cm
  const plantType = input.plantType ?? (meanEc !== null && meanEc < 30 ? 'brackish' : 'seawater');
  let analysis: Analysis;
  try {
    analysis = analyze({ rows, plantType, source: input.source });
  } catch (e) {
    throw new HttpError(400, (e as Error).message);
  }
  const created = input.createdAt ?? new Date();
  const day = saudiDate(created);
  for (let attempt = 0; attempt < 6; attempt++) {
    try {
      return await tx(async (q) => {
        const n = await q<{ c: string }>(`select count(*)::int as c from submissions where code like $1`, [`RK-${day}-%`]);
        const code = `RK-${day}-${String(Number(n[0].c) + 1 + attempt).padStart(2, '0')}`;
        const sub = await q<{ id: string }>(
          `insert into submissions (code, owner_id, source, file_name, row_count, plant_type, analysis, rvi, recommended, is_demo, created_at)
           values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) returning id`,
          [code, ownerId, input.source, input.fileName ?? null, rows.length, plantType, json(analysis), analysis.rvi,
            analysis.recommended, !!input.isDemo, created.toISOString()],
        );
        const id = sub[0].id;
        for (let i = 0; i < rows.length; i += 400) {
          const chunk = rows.slice(i, i + 400);
          const params: unknown[] = [];
          const values = chunk.map((r, j) => {
            const b = j * 17;
            params.push(id, r.sampleId, r.sampledAt, r.mg, r.ca, r.na, r.k, r.cl, r.so4, r.hco3, r.ec, r.ph, r.tempC, r.feedEc, r.recovery, r.flow, r.notes ?? (r.labName ? `مختبر: ${r.labName}` : null));
            return `(${Array.from({ length: 17 }, (_, k) => `$${b + k + 1}`).join(', ')})`;
          });
          await q(`insert into sample_rows (submission_id, sample_id, sampled_at, mg, ca, na, k, cl, so4, hco3, ec, ph, temp_c, feed_ec, recovery, flow_m3d, notes) values ${values.join(', ')}`, params);
        }
        return { code, analysis };
      });
    } catch (e) {
      if (!/unique|duplicate/i.test(String((e as Error).message))) throw e;
    }
  }
  throw new HttpError(503, 'تعذّر حفظ العيّنة الآن، أعد المحاولة');
}

export async function getSubmission(ownerId: string, code?: string | null): Promise<SubmissionRow | null> {
  return code
    ? one<SubmissionRow>(`select ${COLS} from submissions where owner_id = $1 and code = $2`, [ownerId, code])
    : one<SubmissionRow>(`select ${COLS} from submissions where owner_id = $1 order by created_at desc limit 1`, [ownerId]);
}

export async function getSubmissionByCode(code: string): Promise<SubmissionRow | null> {
  return one<SubmissionRow>(`select ${COLS} from submissions where code = $1`, [code]);
}

export async function listSubmissions(ownerId: string): Promise<SubmissionRow[]> {
  return query<SubmissionRow>(`select ${COLS} from submissions where owner_id = $1 order by created_at desc`, [ownerId]);
}

/** Owner asks the team to verify and publish. Idempotent; only for publishable results. */
export async function requestVerification(ownerId: string, code: string): Promise<SubmissionRow> {
  const s = await getSubmission(ownerId, code);
  if (!s) throw new HttpError(404, 'العيّنة غير موجودة');
  if (s.status !== 'analyzed' && s.status !== 'remeasure') return s;
  if (!s.analysis.publishable) throw new HttpError(409, 'نتيجة هذه العيّنة لا تسمح بالنشر حاليًا');
  const updated = await one<SubmissionRow>(
    `update submissions set status = 'verification_requested', requested_at = now()
     where id = $1 and status in ('analyzed', 'remeasure') returning ${COLS}`, [s.id]);
  if (!updated) return (await getSubmission(ownerId, code))!;
  const owner = await one<{ email: string; org_name: string }>(`select email, org_name from users where id = $1`, [ownerId]);
  const product = s.analysis.recommended === 'minerals' ? 'استرداد المغنيسيوم' : 'مياه ري بعد تحلية جزئية';
  await notify([
    tpl.verificationRequestedOwner(owner!.email, code),
    tpl.verificationRequestedTeam(teamEmail(), code, owner!.org_name, s.rvi, product),
  ]);
  return updated;
}

/** Re-run the analysis with lab results (used by the broker's verification step). */
export async function reanalyzeWithLab(submissionId: string, lab: LabInput): Promise<Analysis> {
  const s = await one<SubmissionRow>(`select ${COLS} from submissions where id = $1`, [submissionId]);
  if (!s) throw new HttpError(404, 'العيّنة غير موجودة');
  const rows = await query<Record<string, number | string | null>>(
    `select sample_id, sampled_at::text as sampled_at, mg, ca, na, k, cl, so4, hco3, ec, ph, temp_c, feed_ec, recovery, flow_m3d from sample_rows where submission_id = $1`, [submissionId]);
  const sample: SampleRow[] = rows.map((r) => ({
    sampleId: r.sample_id as string, sampledAt: (r.sampled_at as string) ?? null,
    mg: r.mg as number, ca: r.ca as number, na: r.na as number, k: r.k as number, cl: r.cl as number, so4: r.so4 as number, hco3: r.hco3 as number,
    ec: r.ec as number, ph: r.ph as number, tempC: r.temp_c as number, feedEc: r.feed_ec as number, recovery: r.recovery as number, flow: r.flow_m3d as number,
  }));
  return analyze({ rows: sample, plantType: s.plant_type, source: s.source, lab });
}
