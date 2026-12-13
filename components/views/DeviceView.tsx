/* Device screen: markup and scoped styles; values come from the screen container. */
/* eslint-disable */
import { SignOut } from '@/components/ui/SignOut';
import Link from 'next/link';
import { Fragment } from 'react';
import { LangToggle, useLang } from '@/components/ui/lang';

export const deviceCss = ".pg-device{margin:0}\n.pg-device a{color:#1971E5}.pg-device a:hover{color:#0C1975}\n@media (max-width: 760px){.pg-device .rv-nav{flex-direction:row !important;flex-wrap:nowrap !important;overflow-x:auto;align-items:center !important;padding:10px 12px !important;gap:6px !important}.pg-device .rv-nav>a{flex:0 0 auto;height:42px !important;white-space:nowrap}.pg-device .rv-logo{padding:0 6px !important;flex:0 0 auto}.pg-device .rv-logo>span{display:none}.pg-device .rv-user{display:none !important}}\n@keyframes rvPulse{0%{box-shadow:0 0 0 0 rgba(7,221,185,0.6)}100%{box-shadow:0 0 0 10px rgba(7,221,185,0)}}\n.pg-device .rv-live{animation:rvPulse 1.6s ease-out infinite}\n@media (prefers-reduced-motion: reduce){.pg-device .rv-live{animation:none}}\n/* SWA style motion */\n@keyframes rvIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}\n.pg-device main>*{animation:rvIn .55s cubic-bezier(.2,.7,.2,1) both}\n.pg-device main>*:nth-child(2){animation-delay:.07s}.pg-device main>*:nth-child(3){animation-delay:.14s}.pg-device main>*:nth-child(4){animation-delay:.21s}.pg-device main>*:nth-child(5){animation-delay:.28s}.pg-device main>*:nth-child(n+6){animation-delay:.34s}\n.pg-device article,.pg-device .rv-step{transition:transform .2s ease,box-shadow .2s ease}\n.pg-device article:hover{transform:translateY(-3px);box-shadow:0 18px 36px rgba(12,25,117,.12) !important}\n.pg-device button{transition:filter .15s ease,transform .15s ease}.pg-device button:hover{filter:brightness(1.06)}.pg-device button:active{transform:scale(.98)}\n@media (prefers-reduced-motion:reduce){.pg-device main>*{animation:none}.pg-device article,.pg-device .rv-step,.pg-device button{transition:none}}\n/* fill motion */\n.pg-device .fx{background:#fff;border:1px solid #D2DDF3;border-radius:16px;padding:24px;display:flex;flex-direction:column;gap:18px}\n.pg-device .fx-h{margin:0;display:flex;align-items:center;gap:10px;font-size:20px;font-weight:700;color:#0A1640}\n.pg-device .fx-h::before{content:\"\";width:5px;height:24px;border-radius:3px;background:linear-gradient(180deg,#1971E5,#07DDB9)}\n.pg-device .fx-sub{margin:0;font-size:16px;color:#4A5B78;line-height:1.8}\n.pg-device .fx-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px}\n.pg-device .fx-tile{border-radius:14px;background:#F3F7FD;padding:16px;display:flex;flex-direction:column;gap:8px}\n.pg-device .fx-tile span{font-size:15px;color:#4A5B78}\n.pg-device .fx-tile b{font-family:'Alexandria',sans-serif;font-size:30px;color:#0C1975}\n.pg-device .fx-bar{height:6px;border-radius:999px;background:#DCE6F7;overflow:hidden}\n.pg-device .fx-bar i{display:block;height:100%;border-radius:999px;background:linear-gradient(270deg,#3FBFFF,#07DDB9);transform-origin:right;animation:fxGrow 1.4s cubic-bezier(.2,.7,.2,1) both .3s}\n@keyframes fxGrow{from{transform:scaleX(0)}}\n@property --n{syntax:'<integer>';inherits:false;initial-value:0}\n.pg-device .fx-cnt{animation:fxCount 1.6s cubic-bezier(.2,.7,.2,1) both .2s;counter-reset:n var(--n)}\n.pg-device .fx-cnt::after{content:counter(n)}\n@keyframes fxCount{from{--n:0}}\n.pg-device .fx-track{position:relative;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding-top:6px}\n.pg-device .fx-track::before{content:\"\";position:absolute;top:27px;right:28px;left:28px;height:3px;border-radius:3px;background:#DCE6F7}\n.pg-device .fx-track .run{position:absolute;top:27px;right:28px;left:28px;height:3px;border-radius:3px;background:linear-gradient(270deg,#3FBFFF,#07DDB9);transform-origin:right;animation:fxRun 5s ease-in-out infinite}\n@keyframes fxRun{0%{transform:scaleX(0)}55%,85%{transform:scaleX(1)}100%{transform:scaleX(1);opacity:0}}\n.pg-device .fx-node{position:relative;z-index:1;flex:1 1 0;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;font-size:15px;color:#4A5B78}\n.pg-device .fx-node b{font-size:16px;color:#0A1640}\n.pg-device .fx-dot{width:44px;height:44px;border-radius:50%;background:#fff;border:2px solid #D2DDF3;display:grid;place-items:center;color:#1971E5;animation:fxLit 5s ease-in-out infinite}\n.pg-device .fx-node:nth-child(3) .fx-dot{animation-delay:.7s}.pg-device .fx-node:nth-child(4) .fx-dot{animation-delay:1.4s}.pg-device .fx-node:nth-child(5) .fx-dot{animation-delay:2.1s}.pg-device .fx-node:nth-child(6) .fx-dot{animation-delay:2.8s}\n@keyframes fxLit{0%,8%{background:#fff;border-color:#D2DDF3;color:#1971E5;box-shadow:none}18%,85%{background:#1971E5;border-color:#1971E5;color:#fff;box-shadow:0 0 0 6px rgba(25,113,229,.15)}100%{background:#fff;border-color:#D2DDF3;color:#1971E5}}\n.pg-device .fx-drop{position:absolute;top:14px;right:22px;width:22px;height:28px;animation:fxDrop 6s cubic-bezier(.45,0,.55,1) infinite;z-index:2;filter:drop-shadow(0 4px 6px rgba(12,25,117,.3))}\n@keyframes fxDrop{0%{right:22px;opacity:0}6%{opacity:1}88%{right:calc(100% - 44px);opacity:1}100%{right:calc(100% - 44px);opacity:0}}\n.pg-device .fx-wave{position:relative;height:120px;overflow:hidden;border-radius:12px;background:linear-gradient(180deg,#F3F7FD,#fff)}\n.pg-device .fx-wave svg{position:absolute;top:0;right:0;width:200%;height:100%;animation:fxWave 9s linear infinite}\n.pg-device .fx-wave svg.b{animation-duration:13s;opacity:.7}\n@keyframes fxWave{to{transform:translateX(50%)}}\n.pg-device .fx-live{display:flex;align-items:center;gap:8px;font-size:15px;color:#0B8F6E}\n.pg-device .fx-live::before{content:\"\";width:8px;height:8px;border-radius:50%;background:#07DDB9;animation:fxPulse 1.6s infinite}\n@keyframes fxPulse{0%{box-shadow:0 0 0 0 rgba(7,221,185,.6)}100%{box-shadow:0 0 0 10px rgba(7,221,185,0)}}\n.pg-device .fx-scan{position:relative;height:96px;border-radius:12px;background:#F3F7FD;overflow:hidden;display:flex;flex-direction:column;gap:9px;padding:14px}\n.pg-device .fx-scan i{display:block;height:9px;border-radius:5px;background:#DCE6F7}\n.pg-device .fx-scan::after{content:\"\";position:absolute;right:0;left:0;top:0;height:26px;background:linear-gradient(180deg,rgba(63,191,255,0),rgba(63,191,255,.35),rgba(63,191,255,0));animation:fxScan 2.6s ease-in-out infinite}\n@keyframes fxScan{0%{transform:translateY(-26px)}100%{transform:translateY(96px)}}\n.pg-device .fx-chips{height:96px;border-radius:12px;background:#F3F7FD;display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:14px;align-content:center}\n.pg-device .fx-chips span{height:24px;border-radius:999px;background:#fff;border:1px solid #D2DDF3;font-size:14px;display:grid;place-items:center;color:#1766CE;animation:fxSwap 3.2s ease-in-out infinite}\n.pg-device .fx-chips span:nth-child(even){animation-delay:.4s}\n@keyframes fxSwap{0%,30%{transform:none;background:#fff}45%,80%{transform:translateY(-3px);background:#DFF9F3;border-color:#07DDB9;color:#0B8F6E}100%{transform:none}}\n.pg-device .fx-ring{height:96px;display:grid;place-items:center}\n.pg-device .fx-ring div{width:84px;height:84px;border-radius:50%;background:conic-gradient(#3FBFFF calc(var(--p)*1%),#DCE6F7 0);display:grid;place-items:center;animation:fxRing 3s cubic-bezier(.2,.7,.2,1) infinite}\n.pg-device .fx-ring div::after{content:\"82\";width:64px;height:64px;border-radius:50%;background:#fff;display:grid;place-items:center;font-family:'Alexandria',sans-serif;font-weight:800;font-size:22px;color:#0C1975}\n@property --p{syntax:'<number>';inherits:false;initial-value:0}\n@keyframes fxRing{0%{--p:0}60%,100%{--p:82}}\n.pg-device .fx-orb{position:absolute;border-radius:50%;pointer-events:none}\n@keyframes fxSpin{to{transform:rotate(360deg)}}\n@keyframes fxFloat{50%{transform:translateY(-14px)}}\n@media (prefers-reduced-motion:reduce){.pg-device .fx *,.pg-device .fx-orb,.pg-device .fx-cnt,.pg-device .fx-bar i{animation:none !important}}\n/* ltr */\n@keyframes fxDrop-ltr{0%{left:22px;right:auto;opacity:0}6%{opacity:1}88%{left:calc(100% - 44px);right:auto;opacity:1}100%{left:calc(100% - 44px);right:auto;opacity:0}}\n@keyframes fxWave-ltr{to{transform:translateX(-50%)}}\nhtml[dir=ltr] .pg-device .rv-live{animation:rvPulse 1.6s ease-out infinite}\n@media (prefers-reduced-motion: reduce){html[dir=ltr] .pg-device .rv-live{animation:none}}\nhtml[dir=ltr] .pg-device main>*{animation:rvIn .55s cubic-bezier(.2,.7,.2,1) both}\n@media (prefers-reduced-motion:reduce){html[dir=ltr] .pg-device main>*{animation:none}}\nhtml[dir=ltr] .pg-device .fx{background:#fff}\nhtml[dir=ltr] .pg-device .fx-h::before{background:linear-gradient(180deg,#1971E5,#07DDB9)}\nhtml[dir=ltr] .pg-device .fx-tile{background:#F3F7FD}\nhtml[dir=ltr] .pg-device .fx-bar{background:#DCE6F7}\nhtml[dir=ltr] .pg-device .fx-bar i{background:linear-gradient(90deg,#3FBFFF,#07DDB9);transform-origin:left;animation:fxGrow 1.4s cubic-bezier(.2,.7,.2,1) both .3s}\nhtml[dir=ltr] .pg-device .fx-cnt{animation:fxCount 1.6s cubic-bezier(.2,.7,.2,1) both .2s}\nhtml[dir=ltr] .pg-device .fx-track::before{left:28px;right:28px;background:#DCE6F7}\nhtml[dir=ltr] .pg-device .fx-track .run{left:28px;right:28px;background:linear-gradient(90deg,#3FBFFF,#07DDB9);transform-origin:left;animation:fxRun 5s ease-in-out infinite}\nhtml[dir=ltr] .pg-device .fx-dot{background:#fff;animation:fxLit 5s ease-in-out infinite}\nhtml[dir=ltr] .pg-device .fx-drop{left:22px;right:auto;animation:fxDrop-ltr 6s cubic-bezier(.45,0,.55,1) infinite}\nhtml[dir=ltr] .pg-device .fx-wave{background:linear-gradient(180deg,#F3F7FD,#fff)}\nhtml[dir=ltr] .pg-device .fx-wave svg{left:0;right:auto;animation:fxWave-ltr 9s linear infinite}\nhtml[dir=ltr] .pg-device .fx-live::before{background:#07DDB9;animation:fxPulse 1.6s infinite}\nhtml[dir=ltr] .pg-device .fx-scan{background:#F3F7FD}\nhtml[dir=ltr] .pg-device .fx-scan i{background:#DCE6F7}\nhtml[dir=ltr] .pg-device .fx-scan::after{left:0;right:0;background:linear-gradient(180deg,rgba(63,191,255,0),rgba(63,191,255,.35),rgba(63,191,255,0));animation:fxScan 2.6s ease-in-out infinite}\nhtml[dir=ltr] .pg-device .fx-chips{background:#F3F7FD}\nhtml[dir=ltr] .pg-device .fx-chips span{background:#fff;animation:fxSwap 3.2s ease-in-out infinite}\nhtml[dir=ltr] .pg-device .fx-ring div{background:conic-gradient(#3FBFFF calc(var(--p)*1%),#DCE6F7 0);animation:fxRing 3s cubic-bezier(.2,.7,.2,1) infinite}\nhtml[dir=ltr] .pg-device .fx-ring div::after{background:#fff}\n@media (prefers-reduced-motion:reduce){html[dir=ltr] .pg-device .fx *,html[dir=ltr] .pg-device .fx-orb,html[dir=ltr] .pg-device .fx-cnt,html[dir=ltr] .pg-device .fx-bar i{animation:none !important}}";

export function DeviceView({ v }: { v: any }) {
  const { t, dir } = useLang();
  return (
    <>
      {deviceCss && <style href="pg-device" precedence="medium">{deviceCss}</style>}
      <div className="pg-device" dir={dir} style={{ display: "flex", flexWrap: "wrap", minHeight: "1100px", background: "#F3F7FD", color: "#0A1640", fontFamily: "'IBM Plex Sans Arabic', 'Segoe UI', Tahoma, sans-serif", fontVariantNumeric: "tabular-nums" }}>
      <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="rvBase" x1="0.2" y1="0" x2="0.6" y2="1">
            <stop offset="0" stopColor="#7ADBE7" />
            <stop offset="0.3" stopColor="#3FBFFF" />
            <stop offset="0.68" stopColor="#1971E5" />
            <stop offset="1" stopColor="#07DDB9" />
          </linearGradient>
          <radialGradient id="rvGloss" cx="0.32" cy="0.42" r="0.45">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="dvFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1971E5" stopOpacity="0.32" />
            <stop offset="1" stopColor="#1971E5" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      <nav aria-label={t("القائمة", "Menu")} className="rv-nav" style={{ flex: "1 1 250px", boxSizing: "border-box", padding: "28px 18px", background: "linear-gradient(180deg,#040b30 0%,#061451 30%,#08185c 60%,#061048 85%,#040b33 100%)", color: "#D6E2F5", display: "flex", flexDirection: "column", gap: "6px" }}>
        <Link href="/" className="rv-logo" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "0 10px 28px", textDecoration: "none" }}>
          <svg aria-hidden="true" width="30" height="38" viewBox="0 0 64 80" style={{ overflow: "visible" }}>
            <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvBase)" />
            <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvGloss)" />
            <path d="M42 27 L43.3 32.7 L49 34 L43.3 35.3 L42 41 L40.7 35.3 L35 34 L40.7 32.7 Z" fill="#FFF3D1" />
          </svg>
          <span dir="ltr" style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px", color: "#FFFFFF", letterSpacing: "0.03em" }}>REJECT<span style={{ color: "#E8B04B" }}>2</span>VALUE</span>
        </Link>
        <LangToggle className="rv-lang-m" style={{ height: "32px", padding: "0 12px", fontSize: "14px" }} />
        <Link href="/owner" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px" }}><span style={{ width: "8px" }} />{t("نتائج التحليل", "Analysis results")}</Link>
        <Link href="/upload" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px" }}><span style={{ width: "8px" }} />{t("عيّنة جديدة", "New sample")}</Link>
        <Link href="/offers" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px" }}><span style={{ width: "8px" }} />{t("العروض", "Offers")}</Link>
        <Link href="/device" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.18)", color: "#FFFFFF", textDecoration: "none", fontSize: "17px", fontWeight: "600" }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#07DDB9", boxShadow: "0 0 8px #07DDB9" }} />
          {t("وحدة القياس", "Measurement unit")}
        </Link>
        <div className="rv-user" style={{ marginTop: "auto", padding: "14px", borderRadius: "16px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ width: "42px", height: "42px", borderRadius: "50%", background: "linear-gradient(160deg, #3FBFFF, #07DDB9)", color: "#0C1975", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "800" }}>{v.user?.initial}</span>
          <span style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "17px", color: "#FFFFFF", fontWeight: "600" }}>{v.user?.name}</span>
            <span style={{ fontSize: "15px", color: "#8FA6D0" }}>{v.user?.org}</span>
            <SignOut />
          </span>
        </div>
      </nav>
      <main style={{ flex: "999 1 560px", minWidth: "0", boxSizing: "border-box", paddingBlock: "32px 48px", paddingLeft: "max(20px, 3vw)", paddingRight: "max(20px, 3vw)", display: "flex", flexDirection: "column", gap: "22px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", flexWrap: "wrap" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <h1 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "30px", color: "#0C1975" }}>{t("وحدة القياس", "Measurement unit")}</h1>
            <span style={{ fontSize: "16px", color: "#4A5B78" }}>{t("جهاز ", "Device ")}<span dir="ltr">ESP32 · RV-UNIT-01</span>{t(" متصل بخط الرجيع في المحطة", " connected to the plant's brine line")}</span>
          </div>
          <span style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 16px", borderRadius: "999px", background: "#FFFFFF", boxShadow: "0 8px 18px rgba(12,25,117,0.07)", fontSize: "16px", fontWeight: "600", color: "#0B8F6E" }}>
            <span className="rv-live" style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#07DDB9" }} />
            {t("متصل · آخر قراءة قبل ", "Connected · last reading ")}{v.ago}{t(" ث", "s ago")}
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "18px" }}>
          {(v.tiles || []).map((s: any, $index: number) => (<Fragment key={$index}>
            <section style={{ borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 1px 2px rgba(12,25,117,0.06), 0 22px 46px rgba(12,25,117,0.1)", padding: "22px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "17px", color: "#4A5B78" }}>{s.name}</span>
                <span style={{ fontSize: "14px", padding: "3px 10px", borderRadius: "999px", background: "#E3F4F5", color: "#0A6A73" }}>{t("حساس", "Sensor")}</span>
              </div>
              <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "38px", color: "#0C1975", lineHeight: "1.1" }}>
                {s.val}{" "}
                <span dir="ltr" style={{ fontSize: "17px", fontWeight: "500", color: "#4A5B78" }}>{s.unit}</span>
              </span>
              <svg role="img" aria-label={t(`${s.name} خلال آخر ٣٠ قراءة`, `${s.name} over the last 30 readings`)} width="100%" height="70" viewBox="0 0 300 70" preserveAspectRatio="none">
                <path d={s.area} fill="url(#dvFill)" />
                <path d={s.line} fill="none" stroke="#1971E5" strokeWidth="2.5" strokeLinejoin="round" />
              </svg>
              <span style={{ fontSize: "15px", color: "#4A5B78" }}>{s.note}</span>
            </section>
          </Fragment>))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "18px" }}>
          <section style={{ borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 22px 46px rgba(12,25,117,0.1)", padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <h2 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px", color: "#0C1975" }}>{t("المعايرة", "Calibration")}</h2>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px", borderRadius: "14px", background: "#F3F7FD", fontSize: "17px" }}><span>{t("آخر معايرة", "Last calibration")}</span><b>{v.lastCal}</b></div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px", borderRadius: "14px", background: "#F3F7FD", fontSize: "17px" }}><span>{t("محلول المعايرة", "Calibration solution")}</span><b>{t("ملوحة قريبة من الرجيع", "Salinity close to the brine")}</b></div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px", borderRadius: "14px", background: "#DFF9F3", fontSize: "17px", color: "#0B8F6E" }}><span>{t("الحالة", "Status")}</span><b>{v.calState}</b></div>
            {v.notCal && (<>
              <button type="button" onClick={v.calibrate} style={{ fontFamily: "inherit", fontSize: "17px", fontWeight: "700", height: "50px", border: "0", borderRadius: "14px", background: "#1971E5", color: "#FFFFFF", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.5), 0 10px 22px rgba(25,113,229,0.35)", cursor: "pointer" }}>{t("سجّل معايرة جديدة", "Log a new calibration")}</button>
            </>)}
            {v.didCal && (<>
              <span style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px 14px", borderRadius: "14px", background: "#DFF9F3", color: "#0B8F6E", fontWeight: "600" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#07DDB9" }} />
                {t("تم تسجيل المعايرة اليوم", "Calibration logged today")}
              </span>
            </>)}
          </section>
          <section style={{ borderRadius: "18px", background: "radial-gradient(circle at 20% 20%, #1C3F86, #0C1975 75%)", color: "#FFFFFF", boxShadow: "0 22px 46px rgba(12,25,117,0.3)", padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <h2 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px" }}>{t("دقة الحساس مقارنة بالمختبر", "Sensor accuracy against the lab")}</h2>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px", borderRadius: "14px", background: "rgba(255,255,255,0.08)", fontSize: "17px" }}><span>{t("مغنيسيوم (ISE)", "Magnesium (ISE)")}</span><b style={{ color: "#7FF0DC" }}>{v.accMg}</b></div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px", borderRadius: "14px", background: "rgba(255,255,255,0.08)", fontSize: "17px" }}><span>{t("الموصلية", "Conductivity")}</span><b style={{ color: "#7FF0DC" }}>{v.accEc}</b></div>
            <span style={{ fontSize: "15px", lineHeight: "1.7", color: "#B8CBEB" }}>{t("إذا تجاوز الفرق ±15٪ تطلب المنصة معايرة جديدة قبل اعتماد أي قراءة", "If the difference goes beyond ±15%, the platform asks for a new calibration before accepting any reading")}</span>
          </section>
        </div>
        <span style={{ fontSize: "15px", color: "#4A5B78" }}>{t("قراءات تجريبية لأغراض العرض", "Sample readings for demonstration")}</span>
        <section className="fx" aria-label={t("نبض القراءات", "Reading pulse")}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
            <h2 className="fx-h">{t("نبض القراءات خلال الساعة الأخيرة", "Reading pulse over the last hour")}</h2>
            <span className="fx-live">{t("بث مباشر من الجهاز", "Live from the device")}</span>
          </div>
          <div className="fx-wave" aria-hidden="true">
            <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
              <path d="M0 60 C60 30 120 90 180 60 S300 30 360 60 S480 90 540 60 S660 30 720 60 S840 90 900 60 S1020 30 1080 60 S1200 90 1260 60 S1380 30 1440 60" fill="none" stroke="#1971E5" strokeWidth="3" />
            </svg>
            <svg className="b" viewBox="0 0 1440 120" preserveAspectRatio="none">
              <path d="M0 75 C90 55 180 95 270 75 S450 55 540 75 S720 95 810 75 S990 55 1080 75 S1260 95 1350 75 S1440 70 1440 75" fill="none" stroke="#07DDB9" strokeWidth="3" />
            </svg>
          </div>
          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", fontSize: "15px", color: "#4A5B78" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ width: "14px", height: "3px", borderRadius: "2px", background: "#1971E5" }} />
              {t("الموصلية", "Conductivity")}
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ width: "14px", height: "3px", borderRadius: "2px", background: "#07DDB9" }} />
              {t("التدفق", "Flow")}
            </span>
            <span>{t("القراءات ضمن النطاق الطبيعي طوال الساعة", "Readings stayed within the normal range all hour")}</span>
          </div>
        </section>
      </main>
      {v.tip && (<>
        <div role="dialog" aria-label={t("جولة سريعة", "Quick tour")} style={{ position: "fixed", right: "max(20px, env(safe-area-inset-right, 0px))", bottom: "calc(20px + env(safe-area-inset-bottom, 0px))", zIndex: "60", width: "min(360px, calc(100vw - 40px))", boxSizing: "border-box", padding: "18px", borderRadius: "18px", background: "radial-gradient(circle at 20% 20%, #1C3F86, #0C1975 75%)", color: "#FFFFFF", boxShadow: "0 0 0 3px rgba(63,191,255,0.35), 0 24px 50px rgba(12,25,117,0.45)", display: "flex", flexDirection: "column", gap: "10px" }}>
          <span style={{ fontSize: "14px", color: "#7ADBE7", fontWeight: "700" }}>{t("جولة سريعة", "Quick tour")}</span>
          <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px" }}>{t("قراءات حيّة من المحطة", "Live readings from the plant")}</span>
          <span style={{ fontSize: "16px", lineHeight: "1.75", color: "#D6E2F5" }}>
            {t("قراءات الموصلية والمغنيسيوم والتدفق لحظة بلحظة", "Conductivity, magnesium and flow, moment by moment")}
          </span>
          <div style={{ display: "flex", gap: "8px" }}>
            <button type="button" onClick={v.okTip} style={{ flex: "1 1 auto", fontFamily: "inherit", fontSize: "16px", fontWeight: "700", height: "44px", border: "0", borderRadius: "12px", background: "#1971E5", color: "#FFFFFF", cursor: "pointer" }}>{t("فهمت", "Got it")}</button>
            <button type="button" onClick={v.skipTour} style={{ fontFamily: "inherit", fontSize: "16px", height: "44px", padding: "0 14px", border: "1px solid rgba(255,255,255,0.22)", borderRadius: "12px", background: "transparent", color: "#D6E2F5", cursor: "pointer" }}>{t("تخطّ الجولة", "Skip the tour")}</button>
          </div>
        </div>
      </>)}
    </div>
    </>
  );
}
