'use client';
/** Interface language for client components, and the switch that changes it. */
import { createContext, useContext, useMemo, useTransition, type CSSProperties } from 'react';
import { useRouter } from 'next/navigation';
import { LANG_COOKIE, dirOf, tr, type Lang } from '@/lib/i18n';
import { en as dataEn } from '@/lib/i18n-data';

const LangCtx = createContext<Lang>('ar');

export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <LangCtx.Provider value={lang}>{children}</LangCtx.Provider>;
}

export function useLang() {
  const lang = useContext(LangCtx);
  return useMemo(() => {
    const isEn = lang === 'en';
    /** platform-generated text from the database, in the interface language */
    const d = <T extends string | null | undefined>(s: T): T => (isEn ? (dataEn(s) as T) : s);
    return { lang, en: isEn, dir: dirOf(lang), t: tr(lang), d, locale: isEn ? 'en-GB' : 'ar-SA' };
  }, [lang]);
}

const tones = {
  dark: { color: '#E3EEFF', border: '1px solid rgba(255,255,255,0.28)', background: 'rgba(255,255,255,0.06)' },
  light: { color: '#0C1975', border: '1px solid rgba(12,25,117,0.2)', background: '#FFFFFF' },
} as const;

/** Shows the other language; switching keeps the visitor on the same page. */
export function LangToggle({ tone = 'dark', className, style }: { tone?: keyof typeof tones; className?: string; style?: CSSProperties }) {
  const { en } = useLang();
  const router = useRouter();
  const [pending, start] = useTransition();
  const next: Lang = en ? 'ar' : 'en';
  const go = () => {
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax${location.protocol === 'https:' ? '; secure' : ''}`;
    // remembered on the account too, so emails arrive in the same language
    fetch('/api/lang', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ lang: next }), keepalive: true }).catch(() => {});
    start(() => router.refresh());
  };
  return (
    <button
      type="button" onClick={go} disabled={pending} className={className} lang={next} dir={dirOf(next)}
      aria-label={en ? 'التبديل إلى العربية' : 'Switch to English'}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '7px', height: '36px', padding: '0 14px', boxSizing: 'border-box',
        borderRadius: '999px', fontFamily: "'IBM Plex Sans Arabic', 'Segoe UI', Tahoma, sans-serif",
        fontSize: '15px', fontWeight: 600, lineHeight: 1, whiteSpace: 'nowrap', cursor: 'pointer', flex: 'none',
        opacity: pending ? 0.6 : 1, transition: 'opacity .2s', ...tones[tone], ...style,
      }}
    >
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="12" cy="12" r="9.5" /><path d="M2.5 12h19M12 2.5c2.6 2.8 3.9 6 3.9 9.5s-1.3 6.7-3.9 9.5M12 2.5C9.4 5.3 8.1 8.5 8.1 12s1.3 6.7 3.9 9.5" />
      </svg>
      {en ? 'العربية' : 'English'}
    </button>
  );
}
