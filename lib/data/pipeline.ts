/** Broker (team) side: lab verification, publishing, smart matching and the deal pipeline. */
import { query, one, json } from '@/lib/db';
import { HttpError } from '@/lib/http';
import type { Analysis, LabInput } from '@/lib/ai/analyze';
import { A } from '@/lib/ai/assumptions';
import { rankPartners, type Product } from '@/lib/ai/matching';
import { notify } from '@/lib/email/send';
import { tpl } from '@/lib/email/templates';
import { getSubmissionByCode, reanalyzeWithLab, type SubmissionRow } from './submissions';
import { commission, currentQuarter, EVALUATION_FEE, SUBSCRIPTION_YEAR } from './money';
import type { Lang } from '@/lib/i18n';
import { en as dataEn } from '@/lib/i18n-data';

const fmt = (v: number, d = 0) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const LEVEL_COST = ['', 'منخفضة', 'متوسطة', 'مرتفعة'];
const LEVEL_RET = ['', 'منخفض', 'متوسط', 'مرتفع'];
export const productWord = (p: string) => (p === 'irrigation' ? 'مياه ري' : p === 'ca' ? 'كالسيوم' : p === 'nacl' ? 'كلوريد الصوديوم' : 'مغنيسيوم');
const productWordEn = (p: string) => (p === 'irrigation' ? 'Irrigation water' : p === 'ca' ? 'Calcium' : p === 'nacl' ? 'Sodium chloride' : 'Magnesium');

async function mustGet(code: string): Promise<SubmissionRow> {
  const s = await getSubmissionByCode(code);
  if (!s) throw new HttpError(404, 'العيّنة غير موجودة');
  return s;
}

function cleanLab(lab: LabInput): LabInput {
  const n = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : null);
  return { mg: n(lab.mg), ca: n(lab.ca), ec: n(lab.ec), recoveryPct: n(lab.recoveryPct) };
}

async function upsertLab(s: SubmissionRow, lab: LabInput, a: Analysis, decision: 'pending' | 'approved' | 'remeasure', adminId: string | null, source: 'manual' | 'excel') {
  await query(
    `insert into lab_results (submission_id, mg, ca, ec, recovery_pct, diffs, max_diff, source, decision, decided_by, decided_at)
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, case when $9 = 'pending' then null else now() end)
     on conflict (submission_id) do update set mg = excluded.mg, ca = excluded.ca, ec = excluded.ec, recovery_pct = excluded.recovery_pct,
       diffs = excluded.diffs, max_diff = excluded.max_diff, source = excluded.source, decision = excluded.decision,
       decided_by = excluded.decided_by, decided_at = excluded.decided_at`,
    [s.id, lab.mg, lab.ca, lab.ec, lab.recoveryPct, json(a.lab?.diffs ?? {}), a.lab?.maxDiffPct ?? null, source, decision, adminId],
  );
}

/** Store lab values (e.g. from the lab's Excel file) without deciding yet. */
export async function saveLab(code: string, lab: LabInput, source: 'manual' | 'excel' = 'manual'): Promise<Analysis> {
  const s = await mustGet(code);
  if (s.status === 'published') throw new HttpError(409, 'الفرصة منشورة بالفعل');
  const clean = cleanLab(lab);
  const a = await reanalyzeWithLab(s.id, clean);
  await upsertLab(s, clean, a, 'pending', null, source);
  return a;
}

/** Approve lab results: blocked above ±15 %; re-scores the sample with the lab (D from the lab). */
export async function approveLab(code: string, lab: LabInput, adminId: string): Promise<{ analysis: Analysis }> {
  const s = await mustGet(code);
  if (s.status === 'published') throw new HttpError(409, 'الفرصة منشورة بالفعل');
  if (s.status === 'analyzed') throw new HttpError(409, 'لم تطلب المحطة التحقق من هذه العيّنة بعد');
  const clean = cleanLab(lab);
  const a = await reanalyzeWithLab(s.id, clean);
  if (!a.lab) throw new HttpError(400, 'أدخل نتيجة مخبرية واحدة على الأقل');
  if (a.lab.maxDiffPct > A.rvi.labMax) {
    await upsertLab(s, clean, a, 'pending', adminId, 'manual');
    throw new HttpError(409, `فرق الحساس عن المختبر ${fmt(a.lab.maxDiffPct, 1)}٪ يتجاوز الحد الأقصى ±15٪، اطلب إعادة القياس`);
  }
  await upsertLab(s, clean, a, 'approved', adminId, 'manual');
  await query(
    `update submissions set status = 'verified', verified_at = now(), analysis = $2, rvi = $3, recommended = $4 where id = $1`,
    [s.id, json(a), a.rvi, a.recommended],
  );
  return { analysis: a };
}

export async function requestRemeasure(code: string, adminId: string): Promise<void> {
  const s = await mustGet(code);
  if (s.status === 'published') throw new HttpError(409, 'الفرصة منشورة بالفعل');
  if (s.status === 'remeasure') return;
  const lab = await one<{ max_diff: number | null }>(`select max_diff from lab_results where submission_id = $1`, [s.id]);
  if (lab) await query(`update lab_results set decision = 'remeasure', decided_by = $2, decided_at = now() where submission_id = $1`, [s.id, adminId]);
  await query(`update submissions set status = 'remeasure' where id = $1`, [s.id]);
  const owner = await one<{ email: string }>(`select email from users where id = $1`, [s.owner_id]);
  await notify(tpl.remeasure(owner!.email, code, lab?.max_diff ? Number(lab.max_diff) : null));
}

function opportunityFigures(a: Analysis) {
  const m = a.paths.minerals, ir = a.paths.irrigation;
  const rec = a.recommended === 'minerals' ? m : ir;
  const minerals = a.recommended === 'minerals';
  return {
    k1: minerals ? 'التركيز' : 'الكمية اليومية',
    v1: minerals ? `${fmt(a.composition.mg.value)} mg/L` : `${fmt(a.irrigation.volumeM3d)} m³`,
    concentration: fmt(a.composition.mg.value),
    dailyVolume: fmt(a.flowM3d),
    theoreticalTpd: fmt(a.mgTheoreticalTpd, 1),
    irrigationVolume: fmt(a.irrigation.volumeM3d),
    irrigationEc: fmt(a.irrigation.productEcDsM, 1),
    cost: LEVEL_COST[rec.cost], ret: LEVEL_RET[rec.ret],
    keyRisk: minerals ? 'دقة ISE · يُعالج بالتحقق المخبري' : 'اشتراطات الري · تجارب ميدانية قبل الاستخدام',
    altPath: minerals ? `مياه ري · RVI ${ir.rvi}` : `مغنيسيوم · RVI ${m.rvi}`,
    labDiffPct: a.lab?.maxDiffPct ?? null,
    flowStabilityPct: a.flowStabilityPct,
    reliability: rec.D,
    days: a.days,
  };
}

/** Publish an approved sample as an anonymised opportunity. Idempotent per sample. */
export interface PublishOptions { oppCode?: string; product?: Product; title?: string; figures?: Record<string, string | number | null> }

export async function publish(code: string, region: string, adminId: string, opts: PublishOptions = {}): Promise<{ oppCode: string }> {
  void adminId;
  const s = await mustGet(code);
  const existing = await one<{ code: string }>(`select code from opportunities where submission_id = $1`, [s.id]);
  if (existing) return { oppCode: existing.code };
  if (s.status !== 'verified') throw new HttpError(409, 'اعتمد نتائج المختبر قبل النشر');
  const r = String(region ?? '').trim().slice(0, 80);
  if (!r) throw new HttpError(400, 'حدّد المنطقة التي تظهر للشركات');
  const a = s.analysis;
  if (!a.publishable) throw new HttpError(409, 'مؤشر هذه العيّنة لا يسمح بالنشر (أقل من 70 أو فرق مخبري أعلى من ±15٪)');
  let oppCode = opts.oppCode;
  if (!oppCode) {
    const seq = await one<{ n: string }>(`select nextval('opp_seq')::text as n`);
    oppCode = `OPP-${String(seq!.n).padStart(3, '0')}`;
  }
  const inserted = await one<{ code: string }>(
    `insert into opportunities (code, submission_id, owner_id, product, title, region, rvi, confidence, figures, recovery_pct, is_demo)
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, (select is_demo from submissions where id = $2))
     on conflict (submission_id) do nothing returning code`,
    [oppCode, s.id, s.owner_id, opts.product ?? a.opportunity.product, opts.title ?? a.opportunity.title, r, a.rvi, a.confidence,
      json({ ...opportunityFigures(a), ...(opts.figures ?? {}) }), a.lab?.recoveryPct ?? null],
  );
  if (!inserted) {
    const again = await one<{ code: string }>(`select code from opportunities where submission_id = $1`, [s.id]);
    return { oppCode: again!.code };
  }
  await query(`update submissions set status = 'published', published_at = now() where id = $1`, [s.id]);
  const owner = await one<{ email: string }>(`select email from users where id = $1`, [s.owner_id]);
  await notify(tpl.published(owner!.email, oppCode, opts.title ?? a.opportunity.title));
  await sendMatches(oppCode, 3);
  return { oppCode };
}

async function partnerHistories() {
  const partners = await query<{ id: string; name: string; org_name: string; email: string }>(`select id, name, org_name, email from users where role = 'partner' order by created_at`);
  const hist = await query<{ partner_id: string; product: Product; region: string }>(
    `select i.partner_id, o.product, o.region from interests i join opportunities o on o.id = i.opportunity_id`);
  return partners.map((p) => ({ ...p, history: hist.filter((h) => h.partner_id === p.id).map((h) => ({ product: h.product, region: h.region })) }));
}

export async function rankedPartnersFor(oppCode: string) {
  const opp = await one<{ id: string; product: Product; region: string; title: string; rvi: number }>(`select id, product, region, title, rvi from opportunities where code = $1`, [oppCode]);
  if (!opp) throw new HttpError(404, 'الفرصة غير موجودة');
  const partners = await partnerHistories();
  const ranked = rankPartners(opp, partners);
  const sent = new Set((await query<{ partner_id: string }>(`select partner_id from match_sends where opportunity_id = $1`, [opp.id])).map((r) => r.partner_id));
  const byId = new Map(partners.map((p) => [p.id, p]));
  return { opp, ranked: ranked.map((r) => ({ ...r, partner: byId.get(r.partnerId)!, sent: sent.has(r.partnerId) })) };
}

/** Email the best-matching partners that haven't received this opportunity yet. Returns how many were sent. */
export async function sendMatches(oppCode: string, limit = 3): Promise<number> {
  const { opp, ranked } = await rankedPartnersFor(oppCode);
  const todo = ranked.filter((r) => !r.sent).slice(0, limit);
  let n = 0;
  for (const r of todo) {
    const ins = await query(`insert into match_sends (opportunity_id, partner_id) values ($1, $2) on conflict do nothing returning partner_id`, [opp.id, r.partnerId]);
    if (!ins.length) continue;
    n++;
    await notify(tpl.matchSent(r.partner.email, oppCode, opp.title, opp.region, opp.rvi, r.score));
  }
  return n;
}

export async function setDealValue(interestId: string, value: number): Promise<{ commission: number }> {
  if (!Number.isFinite(value) || value <= 0) throw new HttpError(400, 'أدخل قيمة صفقة صحيحة');
  const c = commission(value);
  const r = await one(`update interests set deal_value = $2, commission = $3, updated_at = now() where id = $1 and stage = 'deal' returning id`, [interestId, value, c]);
  if (!r) throw new HttpError(404, 'الصفقة غير موجودة');
  return { commission: c };
}

export interface PipelineItem { code: string; label: string; sub: string; href?: string; pct?: number; id?: string; dealValue?: number | null; commission?: number | null; review?: boolean; verified?: boolean }

export async function pipelineData(lang: Lang = 'ar') {
  const en = lang === 'en';
  const t = <T,>(ar: T, e: T): T => (en ? e : ar);
  const dx = (s: string) => (en ? dataEn(s) : s);
  const pw = (p: string) => (en ? productWordEn(p) : productWord(p));
  const q = currentQuarter();
  const subs = await query<SubmissionRow & { org_name: string; has_lab: boolean; lab_decision: string | null; max_diff: number | null }>(
    `select s.*, u.org_name, (l.id is not null) as has_lab, l.decision as lab_decision, l.max_diff
     from submissions s join users u on u.id = s.owner_id left join lab_results l on l.submission_id = s.id
     where s.status in ('verification_requested', 'verified', 'remeasure') order by s.requested_at nulls last, s.created_at`);
  const opps = await query<{ id: string; code: string; product: string; region: string; title: string; rvi: number; interested: number; published_at: string }>(
    `select o.id, o.code, o.product, o.region, o.title, o.rvi, o.published_at,
            (select count(*)::int from interests i where i.opportunity_id = o.id and i.stage <> 'declined') as interested
     from opportunities o order by o.published_at desc`);
  const ints = await query<{ id: string; stage: string; code: string; product: string; partner: string; deal_value: string | null; commission: string | null; deal_at: string | null }>(
    `select i.id, i.stage, o.code, o.product, p.org_name as partner, i.deal_value, i.commission, i.deal_at
     from interests i join opportunities o on o.id = i.opportunity_id join users p on p.id = i.partner_id
     where i.stage in ('approved', 'nda_signed', 'deal') order by i.updated_at desc`);
  const plants = await one<{ total: number; fresh: number }>(
    `select count(*)::int as total, count(*) filter (where created_at >= $1 and created_at < $2)::int as fresh from users where role = 'owner'`,
    [q.start.toISOString(), q.end.toISOString()]);
  const comm = await one<{ c: string | null; n: number }>(
    `select coalesce(sum(commission), 0)::text as c, count(*) filter (where commission is not null)::int as n from interests
     where stage = 'deal' and deal_at >= $1 and deal_at < $2`, [q.start.toISOString(), q.end.toISOString()]);

  const days = (iso: string | null) => (iso ? Math.max(1, Math.ceil((Date.now() - new Date(iso).getTime()) / 86400000)) : 1);
  const word = (s: SubmissionRow) => pw(s.recommended === 'irrigation' ? 'irrigation' : 'mg');
  const fresh: PipelineItem[] = subs.filter((s) => s.status === 'verification_requested' && !s.has_lab)
    .map((s) => ({ code: s.code, label: `${word(s)} · ${dx(s.org_name)}`, sub: t(`RVI أولي ${s.rvi}`, `Preliminary RVI ${s.rvi}`), href: `/admin/verify/${s.code}` }));
  const lab: PipelineItem[] = subs.filter((s) => (s.status === 'verification_requested' && s.has_lab) || s.status === 'verified' || s.status === 'remeasure')
    .map((s) => {
      const d = Math.min(5, days(s.requested_at));
      const ar = new Intl.NumberFormat('ar-SA-u-nu-arab', { maximumFractionDigits: 1 });
      const review = s.status === 'verification_requested' && s.max_diff !== null && Number(s.max_diff) > A.rvi.labTarget;
      return {
        code: s.code, label: `${word(s)} · ${dx(s.org_name)}`, href: `/admin/verify/${s.code}`, pct: Math.round((d / 5) * 100), review, verified: s.status === 'verified',
        sub: en
          ? (s.status === 'verified' ? 'Approved · ready to publish'
            : s.status === 'remeasure' ? 'Waiting for re-measurement'
            : review ? `Sensor vs lab difference ${fmt(Number(s.max_diff), 1)}% · above the ±10% target`
            : `Day ${d} of 5`)
          : s.status === 'verified' ? 'معتمدة · جاهزة للنشر'
          : s.status === 'remeasure' ? 'بانتظار إعادة القياس'
          : review ? `الفرق بين الحساس والمختبر ${ar.format(Number(s.max_diff))}٪ · فوق المستهدف ±10٪`
          : `اليوم ${ar.format(d)} من ٥`,
      };
    });
  const published: PipelineItem[] = opps.map((o) => ({
    code: o.code, label: `${pw(o.product)} · ${dx(o.region)}`, href: `/market/${o.code}`,
    sub: en ? (!o.interested ? 'No interest yet' : o.interested === 1 ? '1 interested party' : `${o.interested} interested parties`) : !o.interested ? 'لا اهتمام حتى الآن' : o.interested === 1 ? 'جهة مهتمة واحدة' : o.interested === 2 ? 'جهتان مهتمتان'
      : `${new Intl.NumberFormat('ar-SA-u-nu-arab').format(o.interested)} ${o.interested <= 10 ? 'جهات مهتمة' : 'جهة مهتمة'}`,
  }));
  const nda: PipelineItem[] = ints.filter((i) => i.stage === 'approved' || i.stage === 'nda_signed').map((i) => ({
    code: i.code, id: i.id, label: `${pw(i.product)} ↔ ${dx(i.partner)}`, sub: i.stage === 'approved' ? t('بانتظار توقيع الشركة', 'Waiting for the company to sign') : t('تم التوقيع · تفاوض', 'Signed · negotiating'),
  }));
  const deal: PipelineItem[] = ints.filter((i) => i.stage === 'deal').map((i) => ({
    code: i.code, id: i.id, label: `${pw(i.product)} ↔ ${dx(i.partner)}`,
    sub: i.commission ? t(`عمولة ${fmt(Number(i.commission))} ريال`, `Fee SAR ${fmt(Number(i.commission))}`) : t('عمولة مستحقة · أدخل قيمة الصفقة', 'Fee due · enter the deal value'),
    dealValue: i.deal_value ? Number(i.deal_value) : null, commission: i.commission ? Number(i.commission) : null,
  }));

  const evaluation = (plants?.fresh ?? 0) * EVALUATION_FEE;
  const subscriptions = Math.round(((plants?.total ?? 0) * SUBSCRIPTION_YEAR) / 4);
  const commissionSum = Math.round(Number(comm?.c ?? 0));

  let match: null | { oppCode: string; product: string; partners: { name: string; sub: string; score: number }[]; allSent: boolean } = null;
  if (opps.length) {
    const target = opps[0];
    const { ranked } = await rankedPartnersFor(target.code);
    const top = ranked.slice(0, 3);
    if (top.length) {
      match = {
        oppCode: target.code,
        product: target.product === 'irrigation' ? 'Water' : target.product === 'ca' ? 'Ca' : target.product === 'nacl' ? 'NaCl' : 'Mg',
        partners: top.map((r) => ({
          name: dx(r.partner.org_name || r.partner.name), score: r.score,
          sub: en
            ? (r.partner.history.some((h) => h.product === target.product) ? `Has shown interest in ${productWordEn(target.product).toLowerCase()} before` : r.partner.history.length ? 'Active in the marketplace' : 'Registered partner · no interest yet')
            : r.partner.history.some((h) => h.product === target.product) ? `سبق أن أبدت اهتمامًا ${({ mg: 'بالمغنيسيوم', ca: 'بالكالسيوم', nacl: 'بكلوريد الصوديوم', irrigation: 'بمياه الري' } as Record<string, string>)[target.product]}` : r.partner.history.length ? 'شريك نشط في السوق' : 'شريك مسجّل · لم يُبدِ اهتمامًا بعد',
        })),
        allSent: top.every((r) => r.sent),
      };
    }
  }

  const queue = [...fresh, ...lab].slice(0, 3).map((i) => ({ ...i }));
  return {
    quarter: t(q.label, q.labelEn),
    kpis: { awaiting: fresh.length + lab.filter((l) => !l.verified).length, published: opps.length, ndas: nda.length, deals: deal.length },
    revenue: {
      evaluation, subscriptions, commission: commissionSum, total: evaluation + subscriptions + commissionSum,
      newPlants: plants?.fresh ?? 0, plants: plants?.total ?? 0, dealsWithValue: comm?.n ?? 0,
    },
    columns: { fresh, lab, published, nda, deal },
    queue, match,
  };
}

export type PipelineData = Awaited<ReturnType<typeof pipelineData>>;
