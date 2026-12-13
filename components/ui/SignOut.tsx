'use client';
import { useRouter } from 'next/navigation';
import { LangToggle, useLang } from '@/components/ui/lang';
import { setRoleCookie } from '@/lib/preview/roles';

/** Sign-out link and language switch under the user's name in every sidebar (in the preview: leave the role). */
export function SignOut() {
  const { t } = useLang();
  const router = useRouter();
  const leave = () => { setRoleCookie(null); router.replace('/'); router.refresh(); };
  return (
    <span style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '6px 12px', marginTop: '4px' }}>
      <button type="button" onClick={leave} style={{ fontFamily: 'inherit', fontSize: '14px', color: '#8FA6D0', background: 'transparent', border: 0, padding: 0, cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
        {t('تسجيل الخروج', 'Sign out')}
      </button>
      <LangToggle style={{ height: '28px', padding: '0 10px', fontSize: '13px', gap: '5px' }} />
    </span>
  );
}
