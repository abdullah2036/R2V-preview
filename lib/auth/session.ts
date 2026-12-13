export type Role = 'owner' | 'partner' | 'admin';
export interface Session { uid: string; role: Role; name: string; org: string }
