/**
 * Email in the preview: nothing is sent. The platform emails people at these moments (codes, offers, NDAs,
 * lab decisions); the preview keeps the same calls so every flow runs the same way, and delivers nowhere.
 */
export interface SentMail {
  to: string; subject: string; html: string; text: string;
  en?: { subject: string; html: string; text: string };
  lang?: 'ar' | 'en';
}
type Transport = (m: SentMail) => Promise<boolean>;

export function setMailTransport(_t: Transport | null) {}
export function mailConfigured() { return false; }
export function mailProblem(): 'not_configured' | null { return null; }
export async function verifyMailLogin(): Promise<string> { return 'preview'; }
export async function deliver(_msg: SentMail): Promise<boolean> { return true; }
export function notify(_m: SentMail | SentMail[]): Promise<void> { return Promise.resolve(); }
export async function sendLater(_m: SentMail | SentMail[]): Promise<void> {}
export function teamEmail(): string { return 'team@reject2value.demo.invalid'; }
