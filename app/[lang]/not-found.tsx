'use client';
import Link from 'next/link';
import { useLang } from '@/components/ui/lang';

export default function NotFound() {
  const { t, dir } = useLang();
  return (
    <main dir={dir} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '18px', padding: '24px', textAlign: 'center', background: 'linear-gradient(180deg,#040b30 0%,#061451 40%,#040b33 100%)', color: '#FFFFFF', fontFamily: "'IBM Plex Sans Arabic', 'Segoe UI', Tahoma, sans-serif" }}>
      <b style={{ fontFamily: "'Alexandria', sans-serif", fontSize: '64px', lineHeight: 1 }}>404</b>
      <p style={{ margin: 0, fontSize: '18px', color: '#C9D8F2' }}>{t('لم نجد هذه الصفحة', "We couldn't find this page")}</p>
      <Link href="/" style={{ color: '#7ADBE7', fontWeight: 600, fontSize: '17px' }}>{t('العودة إلى الصفحة الرئيسية', 'Back to the home page')}</Link>
    </main>
  );
}
