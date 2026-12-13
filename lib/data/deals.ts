/**
 * Marketplace and deal rooms. Identity rule: a plant's identity (org, person, email, phone) is returned to a
 * partner only after that partner signed the NDA on that opportunity, and a partner's identity is returned to
 * the plant only after the same signature. Every query here selects identity columns only on that condition.
 */
import { query, one } from '@/lib/db';
import { HttpError } from '@/lib/http';
import type { Session } from '@/lib/auth/session';
import { rankPartners, type Product } from '@/lib/ai/matching';
import { notify, teamEmail } from '@/lib/email/send';
import { tpl, type Contact } from '@/lib/email/templates';

export type Stage = 'interest' | 'approved' | 'nda_signed' | 'deal' | 'declined';

export interface PublicOpportunity {
  code: string; title: string; region: string; product: Product; rvi: number; confidence: string;
  figures: Record<string, string | number | null>; recovery_pct: number | null; verified: boolean;
  published_at: string; views: number; interested: number;
}

const OPP_COLS = `o.code, o.title, o.region, o.product, o.rvi, o.confidence, o.figures, o.recovery_pct, o.verified, o.published_at, o.views,
  (select count(*)::int from interests i where i.opportunity_id = o.id and i.stage <> 'declined') as interested`;

export async function listOpportunities(f: { product?: string | null; q?: string | null; verifiedOnly?: boolean }): Promise<PublicOpportunity[]> {
  const where: string[] = [];
  const params: unknown[] = [];
  if (f.product && ['mg', 'ca', 'nacl', 'irrigation'].includes(f.product)) { params.push(f.product); where.push(`o.product = $${params.length}`); }
  if (f.verifiedOnly) where.push('o.verified');
  if (f.q && f.q.trim()) { params.push(`%${f.q.trim()}%`); where.push(`(o.title ilike $${params.length} or o.region ilike $${params.length} or o.code ilike $${params.length})`); }
  return query<PublicOpportunity>(`select ${OPP_COLS} from opportunities o ${where.length ? 'where ' + where.join(' and ') : ''} order by o.rvi desc, o.published_at desc`, params);
}

export async function countView(code: string): Promise<void> {
  await query(`update opportunities set views = views + 1 where code = $1`, [code]);
}

export interface InterestView {
  id: string; stage: Stage; message: string; match_score: number | null; created_at: string; updated_at: string;
  approved_at: string | null; nda_signed_at: string | null; owner_confirmed: boolean; partner_confirmed: boolean;
}
const INT_COLS = `i.id, i.stage, i.message, i.match_score, i.created_at, i.updated_at, i.approved_at, i.nda_signed_at,
  (i.owner_confirmed_at is not null) as owner_confirmed, (i.partner_confirmed_at is not null) as partner_confirmed`;

export interface Counterpart { org: string; name: string; phone: string; email: string; title: string }

/** One opportunity as `viewer` may see it. */
export async function getOpportunity(code: string, viewer: Session | null) {
  const opp = await one<PublicOpportunity & { id: string; owner_id: string }>(`select o.id, o.owner_id, ${OPP_COLS} from opportunities o where o.code = $1`, [code]);
  if (!opp) return null;
  const { id, owner_id, ...pub } = opp;
  let interest: InterestView | null = null;
  let counterpart: Counterpart | null = null;
  if (viewer?.role === 'partner') {
    interest = await one<InterestView>(`select ${INT_COLS} from interests i where i.opportunity_id = $1 and i.partner_id = $2`, [id, viewer.uid]);
    if (interest && (interest.stage === 'nda_signed' || interest.stage === 'deal')) {
      counterpart = await one<Counterpart>(`select org_name as org, name, phone, email, job_title as title from users where id = $1`, [owner_id]);
    }
  }
  return { ...pub, interest, counterpart, isOwner: viewer?.uid === owner_id };
}

async function scoreFor(partnerId: string, opp: { product: Product; region: string }): Promise<number> {
  const hist = await query<{ product: Product; region: string }>(
    `select o.product, o.region from interests i join opportunities o on o.id = i.opportunity_id where i.partner_id = $1`, [partnerId]);
  return rankPartners(opp, [{ id: partnerId, history: hist }])[0].score;
}

/** A partner expresses interest. One interest per partner per opportunity; repeats return the existing one. */
export async function expressInterest(partner: Session, code: string, message: string): Promise<{ id: string; stage: Stage }> {
  if (partner.role !== 'partner') throw new HttpError(403, 'إبداء الاهتمام متاح لحسابات الشركات والمستثمرين');
  const opp = await one<{ id: string; owner_id: string; product: Product; region: string }>(`select id, owner_id, product, region from opportunities where code = $1`, [code]);
  if (!opp) throw new HttpError(404, 'الفرصة غير موجودة');
  const existing = await one<{ id: string; stage: Stage }>(`select id, stage from interests where opportunity_id = $1 and partner_id = $2`, [opp.id, partner.uid]);
  if (existing) return existing;
  const score = await scoreFor(partner.uid, opp);
  const msg = String(message ?? '').trim().slice(0, 1000);
  const ins = await one<{ id: string; stage: Stage }>(
    `insert into interests (opportunity_id, partner_id, message, match_score) values ($1, $2, $3, $4)
     on conflict (opportunity_id, partner_id) do nothing returning id, stage`, [opp.id, partner.uid, msg, score]);
  if (!ins) return (await one<{ id: string; stage: Stage }>(`select id, stage from interests where opportunity_id = $1 and partner_id = $2`, [opp.id, partner.uid]))!;
  const owner = await one<{ email: string }>(`select email from users where id = $1`, [opp.owner_id]);
  await notify(tpl.newInterest(owner!.email, code, msg));
  return ins;
}

export type Action = 'approve' | 'decline' | 'sign' | 'confirm';

interface Row {
  id: string; stage: Stage; opportunity_id: string; partner_id: string; owner_id: string; code: string;
  owner_confirmed_at: string | null; partner_confirmed_at: string | null;
}

const contacts = (u: { org_name: string; name: string; phone: string; email: string }): Contact =>
  ({ org: u.org_name, name: u.name, phone: u.phone, email: u.email });

/** Move a deal room forward. Repeats of an action already taken are no-ops; out-of-order actions are 409. */
export async function transition(interestId: string, actor: Session, action: Action): Promise<{ id: string; stage: Stage }> {
  const load = () => one<Row>(
    `select i.id, i.stage, i.opportunity_id, i.partner_id, o.owner_id, o.code, i.owner_confirmed_at, i.partner_confirmed_at
     from interests i join opportunities o on o.id = i.opportunity_id where i.id = $1`, [interestId]);
  const r = await load();
  if (!r) throw new HttpError(404, 'الطلب غير موجود');
  const isOwner = actor.role === 'owner' && actor.uid === r.owner_id;
  const isPartner = actor.role === 'partner' && actor.uid === r.partner_id;
  const done = (x: Row) => ({ id: x.id, stage: x.stage });
  const people = async () => {
    const owner = (await one<{ org_name: string; name: string; phone: string; email: string }>(`select org_name, name, phone, email from users where id = $1`, [r.owner_id]))!;
    const partner = (await one<{ org_name: string; name: string; phone: string; email: string }>(`select org_name, name, phone, email from users where id = $1`, [r.partner_id]))!;
    return { owner, partner };
  };

  if (action === 'approve' || action === 'decline') {
    if (!isOwner) throw new HttpError(403, 'هذا الإجراء لصاحب الفرصة فقط');
    const target: Stage = action === 'approve' ? 'approved' : 'declined';
    const already = action === 'approve' ? ['approved', 'nda_signed', 'deal'] : ['declined'];
    if (already.includes(r.stage)) return done(r);
    if (r.stage !== 'interest') throw new HttpError(409, 'لا يمكن تنفيذ هذا الإجراء في هذه المرحلة');
    const upd = await one<Row>(
      `update interests set stage = $2, ${action === 'approve' ? 'approved_at' : 'declined_at'} = now(), updated_at = now()
       where id = $1 and stage = 'interest' returning id, stage`, [r.id, target]);
    if (!upd) return done((await load())!);
    const { partner } = await people();
    await notify(action === 'approve' ? tpl.interestApproved(partner.email, r.code) : tpl.interestDeclined(partner.email, r.code));
    return done(upd as Row);
  }

  if (action === 'sign') {
    if (!isPartner) throw new HttpError(403, 'توقيع الاتفاقية للشركة صاحبة الطلب فقط');
    if (r.stage === 'nda_signed' || r.stage === 'deal') return done(r);
    if (r.stage !== 'approved') throw new HttpError(409, 'تنتظر الاتفاقية موافقة المحطة أولًا');
    const upd = await one<Row>(
      `update interests set stage = 'nda_signed', nda_signed_at = now(), nda_signer_name = $2, updated_at = now()
       where id = $1 and stage = 'approved' returning id, stage`, [r.id, actor.name]);
    if (!upd) return done((await load())!);
    const { owner, partner } = await people();
    await notify([tpl.ndaSigned(owner.email, r.code, contacts(partner), true), tpl.ndaSigned(partner.email, r.code, contacts(owner), false)]);
    return done(upd as Row);
  }

  // confirm
  if (!isOwner && !isPartner) throw new HttpError(403, 'اعتماد الصفقة لطرفيها فقط');
  if (r.stage === 'deal') return done(r);
  if (r.stage !== 'nda_signed') throw new HttpError(409, 'تُعتمد الصفقة بعد توقيع اتفاقية السرية');
  const col = isOwner ? 'owner_confirmed_at' : 'partner_confirmed_at';
  if ((isOwner && r.owner_confirmed_at) || (isPartner && r.partner_confirmed_at)) return done(r);
  const upd = await one<Row & { owner_confirmed_at: string | null; partner_confirmed_at: string | null }>(
    `update interests set ${col} = now(), updated_at = now() where id = $1 and stage = 'nda_signed' and ${col} is null
     returning id, stage, owner_confirmed_at, partner_confirmed_at`, [r.id]);
  if (!upd) return done((await load())!);
  const { owner, partner } = await people();
  if (upd.owner_confirmed_at && upd.partner_confirmed_at) {
    const deal = await one<Row>(`update interests set stage = 'deal', deal_at = now(), updated_at = now() where id = $1 and stage = 'nda_signed' returning id, stage`, [r.id]);
    if (deal) {
      await notify([tpl.dealDone(owner.email, r.code), tpl.dealDone(partner.email, r.code), tpl.dealTeam(teamEmail(), r.code, owner.org_name, partner.org_name)]);
      return done(deal);
    }
    return done((await load())!);
  }
  await notify(isOwner ? tpl.dealPending(partner.email, r.code, true) : tpl.dealPending(owner.email, r.code, false));
  return done(upd);
}

/** The plant's offers screen: its opportunities, their interests, and performance. */
export async function ownerOffers(ownerId: string) {
  const opps = await query<{ id: string; code: string; title: string; product: Product; region: string; views: number; published_at: string }>(
    `select id, code, title, product, region, views, published_at from opportunities where owner_id = $1 order by published_at desc`, [ownerId]);
  const out = [];
  for (const o of opps) {
    const rows = await query<InterestView & { partner_id: string }>(
      `select ${INT_COLS}, i.partner_id from interests i where i.opportunity_id = $1 and i.stage <> 'declined' order by i.match_score desc nulls last, i.created_at`, [o.id]);
    const interests = [];
    for (const r of rows) {
      const { partner_id, ...rest } = r;
      const partner = r.stage === 'nda_signed' || r.stage === 'deal'
        ? await one<Counterpart>(`select org_name as org, name, phone, email, job_title as title from users where id = $1`, [partner_id])
        : null;
      interests.push({ ...rest, partner });
    }
    out.push({
      code: o.code, title: o.title, product: o.product, region: o.region,
      stats: {
        views: o.views, interested: rows.length,
        bestMatch: rows.reduce((m, r) => Math.max(m, r.match_score ?? 0), 0),
        days: Math.max(0, Math.floor((Date.now() - new Date(o.published_at).getTime()) / 86400000)),
      },
      interests,
    });
  }
  return out;
}

/** "My interests" for a partner. */
export async function partnerInterests(partnerId: string) {
  return query<{ id: string; code: string; title: string; stage: Stage; updated_at: string; partner_confirmed: boolean }>(
    `select i.id, o.code, o.title, i.stage, i.updated_at, (i.partner_confirmed_at is not null) as partner_confirmed
     from interests i join opportunities o on o.id = i.opportunity_id where i.partner_id = $1 order by i.updated_at desc`, [partnerId]);
}
