'use client';
import { useLang } from '@/components/ui/lang';

/** "Soon" badge for sidebar items whose page is not built yet. */
export function Soon() {
  const { t } = useLang();
  return (
    <span style={{ marginInlineStart: 'auto', fontSize: '12px', fontWeight: 600, padding: '2px 9px', borderRadius: '999px', background: 'rgba(255,255,255,0.1)', color: '#8FA6D0' }}>
      {t('قريبًا', 'Soon')}
    </span>
  );
}
