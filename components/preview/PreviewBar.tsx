'use client';
/**
 * Shown on every page of the preview: says plainly that this is a simulation with sample data, and opens a guide
 * with the role switch, a step-by-step walkthrough for each role, "start over", and the way to the real platform.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useLang } from '@/components/ui/lang';
import { PREVIEW_COOKIE, REAL_SITE, asRole, setRoleCookie } from '@/lib/preview/roles';
import { preloadEngine, resetDatabase } from '@/lib/db';
import type { Role } from '@/lib/auth/session';

type Text = [ar: string, en: string];
interface Step { id: string; role: Role; href: string; title: Text; body: Text }

const STEPS: Record<Role, Step[]> = {
  owner: [
    { id: 'o1', role: 'owner', href: '/upload', title: ['أضف عيّنة', 'Add a sample'], body: ['اضغط «جرّب الملف التجريبي»، وراجع المطابقة، ثم استورد', 'Press “Try the sample file”, review the matching, then import'] },
    { id: 'o2', role: 'owner', href: '/owner', title: ['اقرأ النتيجة', 'Read the result'], body: ['مؤشر قيمة الرجيع والقرار المقترح ومصدر كل رقم، ثم «اطلب التحقق والنشر»', 'The brine value index, the suggested decision and where each number comes from, then “Request verification and publishing”'] },
    { id: 'o3', role: 'owner', href: '/offers', title: ['راجع العروض', 'Review the offers'], body: ['وافق على اهتمام شركة؛ تبقى الهويتان مخفيتين حتى توقيع اتفاقية السرية', 'Approve a company’s interest. Both names stay hidden until the NDA is signed'] },
    { id: 'o4', role: 'owner', href: '/device', title: ['وحدة القياس', 'The measurement unit'], body: ['قراءات حيّة من حساسات المحطة لحظة بلحظة', 'Live readings from the plant’s sensors, moment by moment'] },
  ],
  partner: [
    { id: 'p1', role: 'partner', href: '/market', title: ['تصفّح الفرص الموثّقة', 'Browse verified opportunities'], body: ['صفِّ الفرص وقارنها، وصدّر القائمة إلى Excel', 'Filter and compare them, and export the list to Excel'] },
    { id: 'p2', role: 'partner', href: '/market', title: ['أبدِ اهتمامك بفرصة', 'Express interest in one'], body: ['افتح فرصة وأرسل اهتمامك برسالة قصيرة؛ اسم المحطة مخفي', 'Open an opportunity and send your interest with a short note. The plant’s name is hidden'] },
    { id: 'p3', role: 'owner', href: '/offers', title: ['وافق عليه بصفتك المنشأة', 'Approve it as the facility'], body: ['انتقل إلى المنشأة لترى اهتمامك يصل، ووافق عليه', 'Switch to the facility to see your interest arrive, and approve it'] },
    { id: 'p4', role: 'partner', href: '/market', title: ['وقّع اتفاقية السرية', 'Sign the NDA'], body: ['عُد بصفتك الشركة ووقّع الاتفاقية لتظهر هوية المحطة', 'Back as the company, sign the NDA and the plant’s identity is revealed'] },
  ],
  admin: [
    { id: 'a1', role: 'admin', href: '/admin', title: ['تابع مسار الصفقات', 'Follow the deal pipeline'], body: ['كل عيّنة من الرفع حتى الصفقة، ومن ينتظر ماذا', 'Every sample from upload to deal, and who is waiting on what'] },
    { id: 'a2', role: 'admin', href: '/admin', title: ['اعتمد نتيجة المختبر', 'Approve a lab result'], body: ['افتح العيّنة التي تنتظر المختبر، وأدخل النتائج واعتمدها', 'Open the sample waiting for the lab, enter its results and approve them'] },
    { id: 'a3', role: 'admin', href: '/admin', title: ['انشر الفرصة وطابقها', 'Publish and match'], body: ['انشر الفرصة الموثّقة وأرسلها إلى الشركات المناسبة', 'Publish the verified opportunity and send it to the companies that fit'] },
    { id: 'a4', role: 'admin', href: '/admin/team', title: ['أعضاء الفريق', 'Team members'], body: ['وافق على طلبات الانضمام إلى الفريق أو ارفضها', 'Approve or decline requests to join the team'] },
  ],
};

const ROLE_NAME: Record<Role, Text> = {
  owner: ['منشأة لديها رجيع', 'A facility'],
  partner: ['شركة أو مستثمر', 'A company or investor'],
  admin: ['فريق المنصة', 'The team'],
};
const ROLE_AS: Record<Role, Text> = { owner: ['المنشأة', 'the facility'], partner: ['الشركة', 'the company'], admin: ['الفريق', 'the team'] };
const HOME: Record<Role, string> = { owner: '/owner', partner: '/market', admin: '/admin' };
const DONE_KEY = 'rv-preview-done';
const SEEN_KEY = 'rv-preview-guide';

const readRole = () => asRole(document.cookie.match(new RegExp(`(?:^|; )${PREVIEW_COOKIE}=([^;]*)`))?.[1]);
const readDone = (): string[] => { try { return JSON.parse(localStorage.getItem(DONE_KEY) || '[]'); } catch { return []; } };

const CSS = `
.rvp{position:fixed;inset-inline:0;bottom:calc(14px + env(safe-area-inset-bottom,0px) + var(--rvp-lift,0px));z-index:58;display:flex;justify-content:center;pointer-events:none;padding-inline:12px;transition:bottom .25s ease;font-family:'IBM Plex Sans Arabic','Segoe UI',Tahoma,sans-serif}
.rvp *{box-sizing:border-box}
.rvp.open{z-index:65}
.rvp[data-side=left] .rvp-panel{margin-left:12px;margin-right:auto}
.rvp[data-side=right] .rvp-panel{margin-right:12px;margin-left:auto}
.rvp-pill{pointer-events:auto;position:relative;display:flex;align-items:center;gap:6px;max-width:100%;padding:6px;border-radius:999px;background:rgba(6,16,64,.9);-webkit-backdrop-filter:blur(14px) saturate(1.4);backdrop-filter:blur(14px) saturate(1.4);border:1px solid rgba(122,219,231,.28);box-shadow:0 14px 36px rgba(2,6,26,.45),inset 0 1px 0 rgba(255,255,255,.08);color:#EAF2FF;animation:rvp-up .5s cubic-bezier(.2,.7,.2,1) both}
.rvp-tag{display:flex;align-items:center;gap:9px;padding-inline:12px 8px;min-width:0;font-size:14px;line-height:1.3;white-space:nowrap}
.rvp-tag b{font-family:'Alexandria',sans-serif;font-weight:700;letter-spacing:.02em;color:#FFFFFF}
.rvp-words{display:flex;align-items:baseline;gap:9px;min-width:0}
.rvp-words span{color:#AFC3E6;overflow:hidden;text-overflow:ellipsis}
.rvp-dot{position:relative;flex:none;width:9px;height:9px;border-radius:50%;background:#07DDB9;box-shadow:0 0 0 3px rgba(7,221,185,.18)}
.rvp-dot::after{content:"";position:absolute;inset:-5px;border-radius:50%;border:2px solid rgba(7,221,185,.55);animation:rvp-ping 2.2s ease-out infinite}
.rvp-btn{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:7px;height:38px;padding:0 16px;border-radius:999px;font:inherit;font-size:14px;font-weight:700;line-height:1;white-space:nowrap;cursor:pointer;text-decoration:none;transition:background .2s,transform .15s}
.rvp-btn:active{transform:scale(.97)}
.rvp-guide{position:relative;border:1px solid rgba(122,219,231,.35);background:rgba(122,219,231,.1);color:#DFF8FC}
.rvp-guide:hover{background:rgba(122,219,231,.2)}
.rvp-guide.new::after{content:"";position:absolute;inset:-4px;border-radius:999px;border:2px solid rgba(122,219,231,.6);animation:rvp-ping 1.8s ease-out 3}
.rvp-real{border:0;background:#E8B04B;color:#0C1975 !important}
.rvp-real:hover{background:#F2C46A}
.rvp-panel{pointer-events:auto;position:absolute;bottom:calc(100% + 10px);inset-inline:0;margin-inline:auto;width:min(430px,calc(100vw - 24px));max-height:min(72vh,640px);overflow:auto;overscroll-behavior:contain;padding:20px;border-radius:22px;background:radial-gradient(120% 80% at 15% 0%,#1C3F86 0%,#0C1975 45%,#08115A 100%);border:1px solid rgba(122,219,231,.28);box-shadow:0 24px 60px rgba(2,6,26,.6);color:#EAF2FF;display:flex;flex-direction:column;gap:18px;animation:rvp-in .28s cubic-bezier(.2,.7,.2,1) both}
.rvp-panel h2{margin:0;font-family:'Alexandria',sans-serif;font-weight:800;font-size:20px;line-height:1.4;color:#FFFFFF}
.rvp-panel p{margin:0;font-size:15px;line-height:1.8;color:#C9D8F2}
.rvp-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.rvp-x{flex:none;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:transparent;color:#D6E2F5;cursor:pointer;display:flex;align-items:center;justify-content:center}
.rvp-x:hover{background:rgba(255,255,255,.08)}
.rvp-label{font-size:13px;font-weight:700;letter-spacing:.03em;color:#7ADBE7}
.rvp-roles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.rvp-role{font:inherit;font-size:14px;font-weight:600;line-height:1.35;min-height:52px;padding:8px 10px;border-radius:14px;border:1px solid rgba(122,219,231,.22);background:rgba(255,255,255,.05);color:#DCE7F8;cursor:pointer;text-align:center;transition:background .2s,border-color .2s}
.rvp-role:hover{background:rgba(255,255,255,.1)}
.rvp-role[aria-pressed=true]{border-color:#1971E5;background:linear-gradient(180deg,rgba(25,113,229,.35),rgba(7,221,185,.14));color:#FFFFFF;box-shadow:0 8px 20px rgba(25,113,229,.25)}
.rvp-steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}
.rvp-step{width:100%;display:flex;gap:12px;align-items:flex-start;padding:12px;border-radius:16px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.04);color:inherit;font:inherit;text-align:start;cursor:pointer;transition:background .2s,border-color .2s}
.rvp-step:hover{background:rgba(255,255,255,.09);border-color:rgba(122,219,231,.3)}
.rvp-num{flex:none;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:'Alexandria',sans-serif;font-size:14px;font-weight:700;background:rgba(122,219,231,.14);color:#7ADBE7}
.rvp-step.done .rvp-num{background:#07DDB9;color:#06204A}
.rvp-step b{display:block;font-size:15px;font-weight:700;color:#FFFFFF;line-height:1.5}
.rvp-step small{display:block;font-size:14px;line-height:1.65;color:#AFC3E6}
.rvp-step em{font-style:normal;font-size:12px;font-weight:700;color:#E8B04B;margin-inline-start:6px}
.rvp-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding-top:14px;border-top:1px solid rgba(255,255,255,.1)}
.rvp-link{font:inherit;font-size:14px;font-weight:600;color:#7ADBE7;background:none;border:0;padding:6px 0;cursor:pointer;text-decoration:underline;text-underline-offset:3px}
.rvp-confirm{display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:16px;background:rgba(0,0,0,.22)}
.rvp-confirm div{display:flex;gap:8px;flex-wrap:wrap}
.rvp-ghost{border:1px solid rgba(255,255,255,.22);background:transparent;color:#D6E2F5}
.rvp-ghost:hover{background:rgba(255,255,255,.08)}
.rvp-blue{border:0;background:#1971E5;color:#FFFFFF}
.rvp-blue:hover{background:#2A80F0}
.rvp .short{display:none}
@media (max-width:620px){.rvp-words{flex-direction:column;align-items:flex-start;gap:0}.rvp-words b{font-size:14px;line-height:1.25}.rvp-words span{font-size:11.5px;line-height:1.3}.rvp .long{display:none}.rvp .short{display:inline}.rvp-btn{padding:0 13px}}
@media (max-width:360px){.rvp-tag{padding-inline:8px 4px}.rvp-btn{padding:0 10px;font-size:13px}}
@keyframes rvp-up{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@keyframes rvp-in{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:none}}
@keyframes rvp-ping{0%{transform:scale(.6);opacity:1}100%{transform:scale(1.5);opacity:0}}
@media (prefers-reduced-motion:reduce){.rvp-pill,.rvp-panel{animation:none}.rvp-dot::after,.rvp-guide.new::after{animation:none;display:none}}
@media print{.rvp{display:none}}`;

export function PreviewBar() {
  const { t, en, dir } = useLang();
  const pick = (x: Text) => (en ? x[1] : x[0]);
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [role, setRole] = useState<Role | null>(null);
  const [tab, setTab] = useState<Role>('owner');
  const [done, setDone] = useState<string[]>([]);
  const [fresh, setFresh] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [landing, setLanding] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // the visitor's role and progress live in this browser; read them after hydration and on every navigation
  useEffect(() => {
    // pages are pre-rendered under /ar and /en, so the home page is only known in the browser
    setLanding(/^\/((ar|en)\/?)?$/.test(pathname));
    const r = readRole();
    setRole(r);
    if (r) setTab(r);
    setDone(readDone());
  }, [pathname]);
  useEffect(() => {
    try { setFresh(localStorage.getItem(SEEN_KEY) !== '1'); } catch { /* storage blocked */ }
    // start fetching the database engine while the visitor looks around
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    if (idle) idle(() => preloadEngine()); else setTimeout(preloadEngine, 1500);
  }, []);

  // stay clear of the per-page "Quick tour" card when it sits at the bottom of the screen
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = root.current;
        const pill = el?.querySelector<HTMLElement>('.rvp-pill');
        if (!el || !pill) return;
        el.style.setProperty('--rvp-lift', '0px');
        pill.style.marginLeft = pill.style.marginRight = '';
        delete el.dataset.side;
        const tip = document.querySelector<HTMLElement>('[role=dialog][aria-label="جولة سريعة"], [role=dialog][aria-label="Quick tour"]');
        const r = tip?.getBoundingClientRect();
        if (!r || !r.height || r.bottom < window.innerHeight - 90) return;
        const p = pill.getBoundingClientRect();
        if (p.right <= r.left || p.left >= r.right) return;
        // beside the card when there is room, otherwise just above it
        const cardOnRight = r.left + r.width / 2 > window.innerWidth / 2;
        const room = cardOnRight ? r.left - 12 : window.innerWidth - r.right - 12;
        if (room >= p.width + 12) {
          if (cardOnRight) pill.style.marginRight = 'auto'; else pill.style.marginLeft = 'auto';
          el.dataset.side = cardOnRight ? 'left' : 'right';
        }
        else el.style.setProperty('--rvp-lift', `${Math.round(Math.max(0, window.innerHeight - r.top + 4))}px`);
      });
    };
    measure();
    const mo = new MutationObserver(measure);
    mo.observe(document.body, { childList: true, subtree: true });
    window.addEventListener('resize', measure);
    return () => { cancelAnimationFrame(raf); mo.disconnect(); window.removeEventListener('resize', measure); };
  }, []);

  // close on Escape or a click outside
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const click = (e: MouseEvent) => { if (root.current && !root.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('keydown', key);
    document.addEventListener('mousedown', click);
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('mousedown', click); };
  }, [open]);

  const toggle = () => {
    setOpen((o) => !o);
    setConfirm(false);
    if (fresh) { setFresh(false); try { localStorage.setItem(SEEN_KEY, '1'); } catch { /* storage blocked */ } }
  };

  const go = useCallback((as: Role, href: string) => {
    if (as !== readRole()) { setRoleCookie(as); setRole(as); }
    setOpen(false);
    router.push(href);
    router.refresh();
  }, [router]);

  const runStep = (s: Step) => {
    const next = Array.from(new Set([...done, s.id]));
    setDone(next);
    try { localStorage.setItem(DONE_KEY, JSON.stringify(next)); } catch { /* storage blocked */ }
    go(s.role, s.href);
  };

  const startOver = async () => {
    setBusy(true);
    await resetDatabase();
    try { localStorage.removeItem(DONE_KEY); localStorage.removeItem('rv-tour'); } catch { /* storage blocked */ }
    window.location.assign(role ? HOME[role] : '/');
  };

  const steps = STEPS[tab];
  return (
    <div className={open ? 'rvp open' : 'rvp'} ref={root} dir={dir} lang={en ? 'en' : 'ar'}>
      <style href="rv-preview-bar" precedence="default">{CSS}</style>
      <div className="rvp-pill" role="region" aria-label={t('نسخة المعاينة', 'Preview version')}>
        <span className="rvp-tag">
          <i className="rvp-dot" aria-hidden="true" />
          <span className="rvp-words">
            <b>{t('معاينة', 'Preview')}</b>
            <span className={landing ? 'long' : undefined}>{landing
              ? t('محاكاة تعمل فعليًا ببيانات تجريبية، بلا حساب', 'A working simulation with sample data, no account needed')
              : t('بيانات تجريبية', 'Sample data')}</span>
            {landing && <span className="short">{t('بيانات تجريبية', 'Sample data')}</span>}
          </span>
        </span>
        <button type="button" className={`rvp-btn rvp-guide${fresh ? ' new' : ''}`} onClick={toggle} aria-expanded={open} aria-controls="rvp-panel">
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" /><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" /><path d="M9 8h7M9 12h5" /></svg>
          {t('الدليل', 'Guide')}
        </button>
        <a className="rvp-btn rvp-real" href={`${REAL_SITE}/signup`}>
          <span className="long">{t('أنشئ حسابك الحقيقي', 'Create your real account')}</span>
          <span className="short">{t('سجّل الآن', 'Sign up')}</span>
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ transform: en ? undefined : 'scaleX(-1)' }}><path d="M7 17 17 7M9 7h8v8" /></svg>
        </a>
      </div>

        {open && (
          <div className="rvp-panel" id="rvp-panel" role="dialog" aria-label={t('دليل المعاينة', 'Preview guide')}>
            <div className="rvp-head">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <h2>{t('معاينة Reject2Value', 'Reject2Value Preview')}</h2>
                <p>{t('نسخة تعمل فعليًا من المنصة ببيانات تجريبية: بلا حساب ولا رسائل بريد، وما تغيّره يبقى في متصفحك فقط.', 'A working copy of the platform with sample data. No account and no emails, and whatever you change stays in this browser.')}</p>
              </div>
              <button type="button" className="rvp-x" onClick={() => setOpen(false)} aria-label={t('إغلاق', 'Close')}>
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <span className="rvp-label">{t('استكشف بصفتك', 'Explore as')}</span>
              <div className="rvp-roles">
                {(['owner', 'partner', 'admin'] as Role[]).map((r) => (
                  <button key={r} type="button" className="rvp-role" aria-pressed={tab === r} onClick={() => setTab(r)}>{pick(ROLE_NAME[r])}</button>
                ))}
              </div>
              {tab !== role && (
                <button type="button" className="rvp-btn rvp-blue" style={{ alignSelf: 'flex-start' }} onClick={() => go(tab, HOME[tab])}>
                  {role ? t('انتقل إلى هذا الدور', 'Switch to this role') : t('ابدأ بهذا الدور', 'Start with this role')}
                </button>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <span className="rvp-label">{t('جرّبها خطوة بخطوة', 'Try it step by step')}</span>
              <ol className="rvp-steps">
                {steps.map((s, i) => (
                  <li key={s.id}>
                    <button type="button" className={`rvp-step${done.includes(s.id) ? ' done' : ''}`} onClick={() => runStep(s)}>
                      <span className="rvp-num" aria-hidden="true">
                        {done.includes(s.id)
                          ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                          : (en ? i + 1 : '١٢٣٤٥'[i])}
                      </span>
                      <span>
                        <b>{pick(s.title)}{s.role !== tab && <em>{t('بصفتك ', 'as ')}{pick(ROLE_AS[s.role])}</em>}</b>
                        <small>{pick(s.body)}</small>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>

            {confirm ? (
              <div className="rvp-confirm" role="alert">
                <p>{t('سنعيد البيانات التجريبية كما كانت ونمسح كل ما غيّرته في هذا المتصفح.', 'This puts the sample data back as it was and clears everything you changed in this browser.')}</p>
                <div>
                  <button type="button" className="rvp-btn rvp-blue" onClick={startOver} disabled={busy}>{busy ? t('لحظة…', 'One moment…') : t('نعم، ابدأ من جديد', 'Yes, start over')}</button>
                  <button type="button" className="rvp-btn rvp-ghost" onClick={() => setConfirm(false)}>{t('إلغاء', 'Cancel')}</button>
                </div>
              </div>
            ) : (
              <div className="rvp-foot">
                <button type="button" className="rvp-link" onClick={() => setConfirm(true)}>{t('ابدأ من جديد', 'Start over')}</button>
                <a className="rvp-btn rvp-real" href={REAL_SITE}>{t('انتقل إلى المنصة الحقيقية', 'Go to the real platform')}</a>
              </div>
            )}
          </div>
        )}
    </div>
  );
}
