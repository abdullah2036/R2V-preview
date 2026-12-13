'use client';
import { useLang } from '@/components/ui/lang';
/**
 * Branded screen shown while a page's data loads. It fades in after a short delay, so quick navigations never flash it.
 * `dark` matches the dark entry pages (sign-in, team) so moving between them never flashes a light screen.
 */
const CSS = `
.r2v-load{position:fixed;inset:0;z-index:50;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;
  background:radial-gradient(60% 50% at 50% 42%,#E6F1FC 0%,#F3F7FD 70%);opacity:0;animation:r2v-in .3s ease-out .15s forwards}
.r2v-load svg{width:58px;height:72px;filter:drop-shadow(0 10px 18px rgba(25,113,229,.22));animation:r2v-drop 1.6s ease-in-out infinite}
.r2v-load .wm{font-family:'Alexandria',sans-serif;font-weight:700;font-size:22px;letter-spacing:.04em;color:#0C1975;line-height:1.5}
.r2v-load .wm b{color:#E8B04B;font-weight:700}
.r2v-load .tg{font-family:'IBM Plex Sans Arabic',sans-serif;font-size:14px;color:#5B6B8C;line-height:1.6;margin-top:-10px}
.r2v-load .bar{width:132px;height:3px;border-radius:3px;background:#DCE7F5;overflow:hidden;margin-top:6px}
.r2v-load .bar i{display:block;width:40%;height:100%;border-radius:3px;background:linear-gradient(90deg,#1971E5,#07DDB9);animation:r2v-bar 1.1s ease-in-out infinite}
.r2v-load.dk{background:radial-gradient(60% 50% at 50% 42%,#0b2275 0%,#061451 45%,#040b30 100%)}
.r2v-load.dk svg{filter:drop-shadow(0 10px 22px rgba(7,221,185,.25))}
.r2v-load.dk .wm{color:#FFFFFF}
.r2v-load.dk .tg{color:#AFC3E6}
.r2v-load.dk .bar{background:rgba(255,255,255,.12)}
@keyframes r2v-in{to{opacity:1}}
@keyframes r2v-drop{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes r2v-bar{0%{transform:translateX(260%)}100%{transform:translateX(-110%)}}
@media (prefers-reduced-motion:reduce){.r2v-load,.r2v-load svg,.r2v-load .bar i{animation:none}.r2v-load{opacity:1}}

/* ltr */
@keyframes r2v-bar-ltr{0%{transform:translateX(-260%)}100%{transform:translateX(110%)}}
html[dir=ltr] .r2v-load{background:radial-gradient(60% 50% at 50% 42%,#E6F1FC 0%,#F3F7FD 70%);animation:r2v-in .3s ease-out .15s forwards}
html[dir=ltr] .r2v-load svg{animation:r2v-drop 1.6s ease-in-out infinite}
html[dir=ltr] .r2v-load .bar{background:#DCE7F5}
html[dir=ltr] .r2v-load .bar i{background:linear-gradient(270deg,#1971E5,#07DDB9);animation:r2v-bar-ltr 1.1s ease-in-out infinite}
html[dir=ltr] .r2v-load.dk{background:radial-gradient(60% 50% at 50% 42%,#0b2275 0%,#061451 45%,#040b30 100%)}
html[dir=ltr] .r2v-load.dk .bar{background:rgba(255,255,255,.12)}
@media (prefers-reduced-motion:reduce){html[dir=ltr] .r2v-load,html[dir=ltr] .r2v-load svg,html[dir=ltr] .r2v-load .bar i{animation:none}}`;

export function Loader({ dark = false }: { dark?: boolean }) {
  const { t } = useLang();
  return (
    <div className={dark ? 'r2v-load dk' : 'r2v-load'} role="status" aria-live="polite" aria-label={t("جارٍ التحميل", "Loading")}>
      <style href="r2v-loading" precedence="default">{CSS}</style>
      <svg viewBox="0 0 64 80" aria-hidden="true">
        <defs>
          <linearGradient id="r2vl-b" x1="0.2" y1="0" x2="0.6" y2="1">
            <stop offset="0" stopColor="#7ADBE7" /><stop offset="0.3" stopColor="#3FBFFF" />
            <stop offset="0.68" stopColor="#1971E5" /><stop offset="1" stopColor="#07DDB9" />
          </linearGradient>
          <radialGradient id="r2vl-g" cx="0.32" cy="0.42" r="0.45">
            <stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#r2vl-b)" />
        <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#r2vl-g)" />
        <path d="M42 27 L43.3 32.7 L49 34 L43.3 35.3 L42 41 L40.7 35.3 L35 34 L40.7 32.7 Z" fill="#FFF3D1" />
      </svg>
      <span className="wm" dir="ltr">REJECT<b>2</b>VALUE</span>
      <span className="tg">{t("لرجيعك قيمة", "Your brine has value")}</span>
      <span className="bar" aria-hidden="true"><i /></span>
    </div>
  );
}
