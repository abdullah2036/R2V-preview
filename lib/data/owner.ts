/** Read models for the plant owner's screens. */
import { query, one } from '@/lib/db';

export interface OfferPreview { opp_code: string; opp_title: string; stage: string; match_score: number | null; created_at: string }

/** Latest interests on this owner's opportunities that still need the owner's attention. */
export async function offersPreview(ownerId: string, limit = 2): Promise<OfferPreview[]> {
  return query<OfferPreview>(
    `select o.code as opp_code, o.title as opp_title, i.stage, i.match_score, i.created_at
     from interests i join opportunities o on o.id = i.opportunity_id
     where o.owner_id = $1 and i.stage in ('interest', 'approved', 'nda_signed')
     order by i.created_at desc limit $2`, [ownerId, limit]);
}

export async function pendingOffersCount(ownerId: string): Promise<number> {
  const r = await one<{ c: number }>(
    `select count(*)::int as c from interests i join opportunities o on o.id = i.opportunity_id
     where o.owner_id = $1 and i.stage = 'interest'`, [ownerId]);
  return r?.c ?? 0;
}

export async function partnerCount(): Promise<number> {
  const r = await one<{ c: number }>(`select count(*)::int as c from users where role = 'partner'`);
  return r?.c ?? 0;
}

export async function opportunityForSubmission(submissionId: string): Promise<{ code: string } | null> {
  return one<{ code: string }>(`select code from opportunities where submission_id = $1`, [submissionId]);
}

export async function remeasureReason(submissionId: string): Promise<string | null> {
  const r = await one<{ max_diff: number | null }>(`select max_diff from lab_results where submission_id = $1`, [submissionId]);
  return r?.max_diff ? `فرق قراءات الحساس عن نتيجة المختبر ${r.max_diff.toFixed(1)}٪، وهو أعلى من الحد المقبول ±15٪` : null;
}
