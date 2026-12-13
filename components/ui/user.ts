import type { Session } from '@/lib/auth/session';
import type { Lang } from '@/lib/i18n';
import { en as dataEn } from '@/lib/i18n-data';

export interface UserVals { initial: string; name: string; org: string }

/** Sidebar user block values from the session. */
export function userVals(s: Pick<Session, 'name' | 'org' | 'role'>, lang: Lang = 'ar'): UserVals {
  const en = lang === 'en';
  const name = s.name ? (en ? dataEn(s.name) : s.name) : en ? 'User' : 'مستخدم';
  const org = s.role === 'admin' ? (en ? 'Reject2Value team' : 'فريق Reject2Value') : en ? dataEn(s.org) : s.org;
  return { initial: name.trim().charAt(0) || 'R', name, org };
}

/** Sidebar values for someone browsing without an account. */
export const visitorVals = (lang: Lang): UserVals => (lang === 'en'
  ? { initial: 'G', name: 'Guest', org: 'Free browsing for companies and investors' }
  : { initial: 'ز', name: 'زائر', org: 'تصفّح مجاني للشركات والمستثمرين' });
