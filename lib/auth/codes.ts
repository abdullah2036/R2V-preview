/** Email codes: the preview has no accounts, so no code is ever issued or accepted. Same interface as the platform. */
export type Purpose = 'signup' | 'login' | 'team' | 'team_signup';
export const CODE_TTL_MS = 10 * 60 * 1000;
export const MAX_ATTEMPTS = 5;
export const CODES_PER_IP = 10;
export const CODES_GLOBAL_PER_HOUR = 150;

export function normalizeEmail(email: string): string {
  return String(email ?? '').trim().toLowerCase();
}

export function isEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 254;
}


export type IssueResult = { ok: true } | { ok: false; error: 'rate' | 'email' | 'mail_config' };
export async function issueCode(_email: string, _purpose: Purpose, _payload?: unknown, _ip?: string | null): Promise<IssueResult> {
  return { ok: false, error: 'mail_config' };
}

export type VerifyResult<P = unknown> = { ok: true; payload: P } | { ok: false; error: 'invalid' | 'expired' | 'attempts' };
export async function verifyCode<P = unknown>(_email: string, _purpose: Purpose, _code: string): Promise<VerifyResult<P>> {
  return { ok: false, error: 'invalid' };
}
