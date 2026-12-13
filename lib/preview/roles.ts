import type { Role } from '@/lib/auth/session';

/** The role a preview visitor picked (no account, no credentials). */
export const PREVIEW_COOKIE = 'rv_preview';
export const ROLES: Role[] = ['owner', 'partner', 'admin'];
export const asRole = (v: unknown): Role | null => (ROLES.includes(v as Role) ? (v as Role) : null);

/** Each role uses one of the demo accounts from the demo data. */
export const DEMO_EMAIL: Record<Role, string> = {
  owner: 'west-coast@plants.demo.invalid',
  partner: 'procurement@chem.demo.invalid',
  admin: 'team@reject2value.demo.invalid',
};

/** Where the real platform lives. */
export const REAL_SITE = 'https://reject2value.vercel.app';

export function setRoleCookie(role: Role | null) {
  const secure = location.protocol === 'https:' ? '; secure' : '';
  document.cookie = role
    ? `${PREVIEW_COOKIE}=${role}; path=/; max-age=31536000; samesite=lax${secure}`
    : `${PREVIEW_COOKIE}=; path=/; max-age=0; samesite=lax${secure}`;
}
