'use client';
/**
 * Shows one of the platform's screens with its data loaded in the browser: runs the platform's own page code
 * (lib/preview/pages) against the visitor's copy of the database. Reloads when the page is refreshed or the
 * language changes, keeping the current screen on display meanwhile, as the platform does.
 */
import { useEffect, useState, type ReactNode } from 'react';
import { notFound, useRouter } from 'next/navigation';
import { dbReady } from '@/lib/db';
import { installApi } from '@/lib/preview/api-runtime';
import { Loader } from '@/components/ui/Loader';
import { useLang } from '@/components/ui/lang';

installApi();

type Load = (p: { params: Promise<Record<string, string>>; searchParams: Promise<Record<string, string | undefined>> }) => Promise<ReactNode>;
const SCREENS: Record<string, () => Promise<{ default: Load }>> = {
  admin: () => import('@/lib/preview/pages/admin') as never,
  'admin-team': () => import('@/lib/preview/pages/admin-team') as never,
  'admin-verify': () => import('@/lib/preview/pages/admin-verify') as never,
  device: () => import('@/lib/preview/pages/device') as never,
  market: () => import('@/lib/preview/pages/market') as never,
  opportunity: () => import('@/lib/preview/pages/opportunity') as never,
  offers: () => import('@/lib/preview/pages/offers') as never,
  owner: () => import('@/lib/preview/pages/owner') as never,
  upload: () => import('@/lib/preview/pages/upload') as never,
};

function Missing(): never { notFound(); }

export function Screen({ id, params = {}, search = {}, stamp, dark = false }: {
  id: keyof typeof SCREENS; params?: Record<string, string>; search?: Record<string, string | undefined>; stamp: number; dark?: boolean;
}) {
  const router = useRouter();
  const { lang, t } = useLang();
  const [node, setNode] = useState<ReactNode>(null);
  const [missing, setMissing] = useState(false);
  const [failed, setFailed] = useState(false);
  const [slow, setSlow] = useState(false);
  const key = JSON.stringify([id, params, search, stamp, lang]);

  useEffect(() => {
    let live = true;
    const timer = setTimeout(() => live && setSlow(true), 1200);
    (async () => {
      try {
        await dbReady();
        const { default: load } = await SCREENS[id]();
        const el = await load({ params: Promise.resolve(params), searchParams: Promise.resolve(search) });
        if (live) { setNode(el); setFailed(false); }
      } catch (e) {
        const digest = String((e as { digest?: string })?.digest ?? '');
        if (digest.startsWith('NEXT_REDIRECT')) { if (live) router.replace(digest.split(';')[2] || '/'); return; }
        if (digest.startsWith('NEXT_HTTP_ERROR_FALLBACK;404')) { if (live) setMissing(true); return; }
        console.error(e);
        if (live) setFailed(true);
      } finally {
        clearTimeout(timer);
        if (live) setSlow(false);
      }
    })();
    return () => { live = false; clearTimeout(timer); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  if (missing) return <Missing />;
  if (node) return node;
  return (
    <>
      <Loader dark={dark} />
      {(slow || failed) && (
        <p role="status" style={{ position: 'fixed', insetInline: 0, bottom: '18vh', zIndex: 51, margin: 0, textAlign: 'center', fontFamily: "'IBM Plex Sans Arabic', sans-serif", fontSize: '15px', color: dark ? '#C9D8F2' : '#3B4E78' }}>
          {failed
            ? <>{t('تعذّر تجهيز المعاينة على هذا المتصفح', "The preview couldn't start in this browser")} · <a href="" style={{ color: '#1971E5' }}>{t('أعد المحاولة', 'Try again')}</a></>
            : t('نجهّز نسختك من المعاينة… أول زيارة فقط', 'Preparing your copy of the preview… first visit only')}
        </p>
      )}
    </>
  );
}
