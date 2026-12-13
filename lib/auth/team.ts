/**
 * Team accounts by request. Anyone can ask to join, but only after proving they own the email (6-digit code),
 * and nobody gets in until an existing team member approves the request. Team membership lives in the database.
 */
import bcrypt from 'bcryptjs';
import { query, one, tx } from '@/lib/db';
import { sendLater } from '@/lib/email/send';
import { tpl } from '@/lib/email/templates';
import { serverLang } from '@/lib/i18n-server';
import { issueCode, verifyCode, normalizeEmail, isEmail } from './codes';

export const TEAM_ORG = 'فريق Reject2Value';
export const MIN_PASSWORD = 10;
/** Requests per hour that still email the team, so a burst can't flood inboxes (they still show in the list). */
const NOTIFY_PER_HOUR = 10;

type Fail<E extends string> = { ok: false; error: E };
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function startTeamSignup(
  input: { name: string; email: string; password: string }, ip?: string | null,
): Promise<{ ok: true } | Fail<'team_invalid' | 'weak' | 'team_exists' | 'taken' | 'pending' | 'rate' | 'email' | 'mail_config'>> {
  const email = normalizeEmail(input.email);
  const name = String(input.name ?? '').trim().slice(0, 120);
  const password = String(input.password ?? '');
  if (!name || !isEmail(email)) return { ok: false, error: 'team_invalid' };
  if (password.length < MIN_PASSWORD || password.length > 200) return { ok: false, error: 'weak' };
  const u = await one<{ role: string }>(`select role from users where email = $1`, [email]);
  if (u) return { ok: false, error: u.role === 'admin' ? 'team_exists' : 'taken' };
  if (await one(`select 1 from team_requests where email = $1 and status = 'pending'`, [email])) return { ok: false, error: 'pending' };
  const hash = await bcrypt.hash(password, 12);
  return issueCode(email, 'team_signup', { name, hash }, ip);
}

/** Right code: record the request and tell the current team. No session is created here. */
export async function completeTeamSignup(
  rawEmail: string, code: string,
): Promise<{ ok: true } | Fail<'invalid' | 'expired' | 'attempts' | 'taken' | 'pending'>> {
  const email = normalizeEmail(rawEmail);
  const v = await verifyCode<{ name: string; hash: string }>(email, 'team_signup', code);
  if (!v.ok) return v;
  if (await one(`select 1 from users where email = $1`, [email])) return { ok: false, error: 'taken' };
  const row = await one<{ id: string }>(
    `insert into team_requests (email, name, password_hash, lang) values ($1, $2, $3, $4)
     on conflict (email) where status = 'pending' do nothing returning id`,
    [email, v.payload.name, v.payload.hash, await serverLang()],
  );
  if (!row) return { ok: false, error: 'pending' };
  const recent = await one<{ c: number }>(`select count(*)::int as c from team_requests where created_at > now() - interval '1 hour'`);
  if ((recent?.c ?? 0) <= NOTIFY_PER_HOUR) {
    const team = await query<{ email: string }>(`select email from users where role = 'admin' and not is_demo`);
    await sendLater(team.map((t) => tpl.teamRequest(t.email, v.payload.name, email)));
  }
  return { ok: true };
}

/** An existing team member accepts or turns down a pending request. */
export async function decideTeamRequest(
  id: string, approve: boolean, by: string,
): Promise<{ ok: true } | Fail<'not_found' | 'taken'>> {
  if (!UUID.test(id)) return { ok: false, error: 'not_found' };
  const r = await tx(async (q) => {
    const [req] = await q<{ email: string; name: string; password_hash: string; lang: string }>(
      `select email, name, password_hash, lang from team_requests where id = $1 and status = 'pending' for update`, [id],
    );
    if (!req) return { ok: false as const, error: 'not_found' as const };
    if (approve) {
      const [u] = await q<{ id: string }>(
        `insert into users (email, name, org_name, role, password_hash, job_title, lang) values ($1, $2, $3, 'admin', $4, $3, $5)
         on conflict (email) do nothing returning id`,
        [req.email, req.name, TEAM_ORG, req.password_hash, req.lang === 'en' ? 'en' : 'ar'],
      );
      if (!u) {
        await q(`update team_requests set status = 'rejected', decided_at = now(), decided_by = $2 where id = $1`, [id, by]);
        return { ok: false as const, error: 'taken' as const };
      }
    }
    await q(`update team_requests set status = $2, decided_at = now(), decided_by = $3 where id = $1`, [id, approve ? 'approved' : 'rejected', by]);
    return { ok: true as const, email: req.email, name: req.name, lang: (req.lang === 'en' ? 'en' : 'ar') as 'ar' | 'en' };
  });
  if (!r.ok) return r;
  await sendLater({ ...(approve ? tpl.teamApproved(r.email, r.name) : tpl.teamDeclined(r.email, r.name)), lang: r.lang });
  return { ok: true };
}

export interface TeamData {
  pending: { id: string; name: string; email: string; created_at: string }[];
  members: { id: string; name: string; email: string; last_login_at: string | null }[];
}

export async function teamData(): Promise<TeamData> {
  const [pending, members] = await Promise.all([
    query<{ id: string; name: string; email: string; created_at: string | Date }>(
      `select id, name, email, created_at from team_requests where status = 'pending' order by created_at`),
    query<{ id: string; name: string; email: string; last_login_at: string | Date | null }>(
      `select id, name, email, last_login_at from users where role = 'admin' and not is_demo order by created_at`),
  ]);
  const iso = (d: string | Date | null) => (d ? new Date(d).toISOString() : null);
  return {
    pending: pending.map((p) => ({ ...p, created_at: iso(p.created_at)! })),
    members: members.map((m) => ({ ...m, last_login_at: iso(m.last_login_at) })),
  };
}
