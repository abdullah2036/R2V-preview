/* Upload screen: markup and scoped styles; values come from the screen container. */
/* eslint-disable */
import { SignOut } from '@/components/ui/SignOut';
import { Soon } from '@/components/ui/Soon';
import Link from 'next/link';
import { Fragment } from 'react';
import { LangToggle, useLang } from '@/components/ui/lang';

export const uploadCss = ".pg-upload{margin:0}\n.pg-upload a{color:#1971E5}.pg-upload a:hover{color:#0C1975}\n@media (max-width: 760px){.pg-upload .rv-nav{flex-direction:row !important;flex-wrap:nowrap !important;overflow-x:auto;align-items:center !important;padding:10px 12px !important;gap:6px !important}.pg-upload .rv-nav>a{flex:0 0 auto;height:42px !important;white-space:nowrap}.pg-upload .rv-logo{padding:0 6px !important;flex:0 0 auto}.pg-upload .rv-logo>span{display:none}.pg-upload .rv-user{display:none !important}}\n/* SWA style motion */\n@keyframes rvIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}\n.pg-upload main>*{animation:rvIn .55s cubic-bezier(.2,.7,.2,1) both}\n.pg-upload main>*:nth-child(2){animation-delay:.07s}.pg-upload main>*:nth-child(3){animation-delay:.14s}.pg-upload main>*:nth-child(4){animation-delay:.21s}.pg-upload main>*:nth-child(5){animation-delay:.28s}.pg-upload main>*:nth-child(n+6){animation-delay:.34s}\n.pg-upload article,.pg-upload .rv-step{transition:transform .2s ease,box-shadow .2s ease}\n.pg-upload article:hover{transform:translateY(-3px);box-shadow:0 18px 36px rgba(12,25,117,.12) !important}\n.pg-upload button{transition:filter .15s ease,transform .15s ease}.pg-upload button:hover{filter:brightness(1.06)}.pg-upload button:active{transform:scale(.98)}\n@media (prefers-reduced-motion:reduce){.pg-upload main>*{animation:none}.pg-upload article,.pg-upload .rv-step,.pg-upload button{transition:none}}\n/* fill motion */\n.pg-upload .fx{background:#fff;border:1px solid #D2DDF3;border-radius:16px;padding:24px;display:flex;flex-direction:column;gap:18px}\n.pg-upload .fx-h{margin:0;display:flex;align-items:center;gap:10px;font-size:20px;font-weight:700;color:#0A1640}\n.pg-upload .fx-h::before{content:\"\";width:5px;height:24px;border-radius:3px;background:linear-gradient(180deg,#1971E5,#07DDB9)}\n.pg-upload .fx-sub{margin:0;font-size:16px;color:#4A5B78;line-height:1.8}\n.pg-upload .fx-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px}\n.pg-upload .fx-tile{border-radius:14px;background:#F3F7FD;padding:16px;display:flex;flex-direction:column;gap:8px}\n.pg-upload .fx-tile span{font-size:15px;color:#4A5B78}\n.pg-upload .fx-tile b{font-family:'Alexandria',sans-serif;font-size:30px;color:#0C1975}\n.pg-upload .fx-bar{height:6px;border-radius:999px;background:#DCE6F7;overflow:hidden}\n.pg-upload .fx-bar i{display:block;height:100%;border-radius:999px;background:linear-gradient(270deg,#3FBFFF,#07DDB9);transform-origin:right;animation:fxGrow 1.4s cubic-bezier(.2,.7,.2,1) both .3s}\n@keyframes fxGrow{from{transform:scaleX(0)}}\n@property --n{syntax:'<integer>';inherits:false;initial-value:0}\n.pg-upload .fx-cnt{animation:fxCount 1.6s cubic-bezier(.2,.7,.2,1) both .2s;counter-reset:n var(--n)}\n.pg-upload .fx-cnt::after{content:counter(n)}\n@keyframes fxCount{from{--n:0}}\n.pg-upload .fx-track{position:relative;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding-top:6px}\n.pg-upload .fx-track::before{content:\"\";position:absolute;top:27px;right:28px;left:28px;height:3px;border-radius:3px;background:#DCE6F7}\n.pg-upload .fx-track .run{position:absolute;top:27px;right:28px;left:28px;height:3px;border-radius:3px;background:linear-gradient(270deg,#3FBFFF,#07DDB9);transform-origin:right;animation:fxRun 5s ease-in-out infinite}\n@keyframes fxRun{0%{transform:scaleX(0)}55%,85%{transform:scaleX(1)}100%{transform:scaleX(1);opacity:0}}\n.pg-upload .fx-node{position:relative;z-index:1;flex:1 1 0;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;font-size:15px;color:#4A5B78}\n.pg-upload .fx-node b{font-size:16px;color:#0A1640}\n.pg-upload .fx-dot{width:44px;height:44px;border-radius:50%;background:#fff;border:2px solid #D2DDF3;display:grid;place-items:center;color:#1971E5;animation:fxLit 5s ease-in-out infinite}\n.pg-upload .fx-node:nth-child(3) .fx-dot{animation-delay:.7s}.pg-upload .fx-node:nth-child(4) .fx-dot{animation-delay:1.4s}.pg-upload .fx-node:nth-child(5) .fx-dot{animation-delay:2.1s}.pg-upload .fx-node:nth-child(6) .fx-dot{animation-delay:2.8s}\n@keyframes fxLit{0%,8%{background:#fff;border-color:#D2DDF3;color:#1971E5;box-shadow:none}18%,85%{background:#1971E5;border-color:#1971E5;color:#fff;box-shadow:0 0 0 6px rgba(25,113,229,.15)}100%{background:#fff;border-color:#D2DDF3;color:#1971E5}}\n.pg-upload .fx-drop{position:absolute;top:14px;right:22px;width:22px;height:28px;animation:fxDrop 6s cubic-bezier(.45,0,.55,1) infinite;z-index:2;filter:drop-shadow(0 4px 6px rgba(12,25,117,.3))}\n@keyframes fxDrop{0%{right:22px;opacity:0}6%{opacity:1}88%{right:calc(100% - 44px);opacity:1}100%{right:calc(100% - 44px);opacity:0}}\n.pg-upload .fx-wave{position:relative;height:120px;overflow:hidden;border-radius:12px;background:linear-gradient(180deg,#F3F7FD,#fff)}\n.pg-upload .fx-wave svg{position:absolute;top:0;right:0;width:200%;height:100%;animation:fxWave 9s linear infinite}\n.pg-upload .fx-wave svg.b{animation-duration:13s;opacity:.7}\n@keyframes fxWave{to{transform:translateX(50%)}}\n.pg-upload .fx-live{display:flex;align-items:center;gap:8px;font-size:15px;color:#0B8F6E}\n.pg-upload .fx-live::before{content:\"\";width:8px;height:8px;border-radius:50%;background:#07DDB9;animation:fxPulse 1.6s infinite}\n@keyframes fxPulse{0%{box-shadow:0 0 0 0 rgba(7,221,185,.6)}100%{box-shadow:0 0 0 10px rgba(7,221,185,0)}}\n.pg-upload .fx-scan{position:relative;height:96px;border-radius:12px;background:#F3F7FD;overflow:hidden;display:flex;flex-direction:column;gap:9px;padding:14px}\n.pg-upload .fx-scan i{display:block;height:9px;border-radius:5px;background:#DCE6F7}\n.pg-upload .fx-scan::after{content:\"\";position:absolute;right:0;left:0;top:0;height:26px;background:linear-gradient(180deg,rgba(63,191,255,0),rgba(63,191,255,.35),rgba(63,191,255,0));animation:fxScan 2.6s ease-in-out infinite}\n@keyframes fxScan{0%{transform:translateY(-26px)}100%{transform:translateY(96px)}}\n.pg-upload .fx-chips{height:96px;border-radius:12px;background:#F3F7FD;display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:14px;align-content:center}\n.pg-upload .fx-chips span{height:24px;border-radius:999px;background:#fff;border:1px solid #D2DDF3;font-size:14px;display:grid;place-items:center;color:#1766CE;animation:fxSwap 3.2s ease-in-out infinite}\n.pg-upload .fx-chips span:nth-child(even){animation-delay:.4s}\n@keyframes fxSwap{0%,30%{transform:none;background:#fff}45%,80%{transform:translateY(-3px);background:#DFF9F3;border-color:#07DDB9;color:#0B8F6E}100%{transform:none}}\n.pg-upload .fx-ring{height:96px;display:grid;place-items:center}\n.pg-upload .fx-ring div{width:84px;height:84px;border-radius:50%;background:conic-gradient(#3FBFFF calc(var(--p)*1%),#DCE6F7 0);display:grid;place-items:center;animation:fxRing 3s cubic-bezier(.2,.7,.2,1) infinite}\n.pg-upload .fx-ring div::after{content:\"82\";width:64px;height:64px;border-radius:50%;background:#fff;display:grid;place-items:center;font-family:'Alexandria',sans-serif;font-weight:800;font-size:22px;color:#0C1975}\n@property --p{syntax:'<number>';inherits:false;initial-value:0}\n@keyframes fxRing{0%{--p:0}60%,100%{--p:82}}\n.pg-upload .fx-orb{position:absolute;border-radius:50%;pointer-events:none}\n@keyframes fxSpin{to{transform:rotate(360deg)}}\n@keyframes fxFloat{50%{transform:translateY(-14px)}}\n@media (prefers-reduced-motion:reduce){.pg-upload .fx *,.pg-upload .fx-orb,.pg-upload .fx-cnt,.pg-upload .fx-bar i{animation:none !important}}\n/* ltr */\n@keyframes fxDrop-ltr{0%{left:22px;right:auto;opacity:0}6%{opacity:1}88%{left:calc(100% - 44px);right:auto;opacity:1}100%{left:calc(100% - 44px);right:auto;opacity:0}}\n@keyframes fxWave-ltr{to{transform:translateX(-50%)}}\nhtml[dir=ltr] .pg-upload main>*{animation:rvIn .55s cubic-bezier(.2,.7,.2,1) both}\n@media (prefers-reduced-motion:reduce){html[dir=ltr] .pg-upload main>*{animation:none}}\nhtml[dir=ltr] .pg-upload .fx{background:#fff}\nhtml[dir=ltr] .pg-upload .fx-h::before{background:linear-gradient(180deg,#1971E5,#07DDB9)}\nhtml[dir=ltr] .pg-upload .fx-tile{background:#F3F7FD}\nhtml[dir=ltr] .pg-upload .fx-bar{background:#DCE6F7}\nhtml[dir=ltr] .pg-upload .fx-bar i{background:linear-gradient(90deg,#3FBFFF,#07DDB9);transform-origin:left;animation:fxGrow 1.4s cubic-bezier(.2,.7,.2,1) both .3s}\nhtml[dir=ltr] .pg-upload .fx-cnt{animation:fxCount 1.6s cubic-bezier(.2,.7,.2,1) both .2s}\nhtml[dir=ltr] .pg-upload .fx-track::before{left:28px;right:28px;background:#DCE6F7}\nhtml[dir=ltr] .pg-upload .fx-track .run{left:28px;right:28px;background:linear-gradient(90deg,#3FBFFF,#07DDB9);transform-origin:left;animation:fxRun 5s ease-in-out infinite}\nhtml[dir=ltr] .pg-upload .fx-dot{background:#fff;animation:fxLit 5s ease-in-out infinite}\nhtml[dir=ltr] .pg-upload .fx-drop{left:22px;right:auto;animation:fxDrop-ltr 6s cubic-bezier(.45,0,.55,1) infinite}\nhtml[dir=ltr] .pg-upload .fx-wave{background:linear-gradient(180deg,#F3F7FD,#fff)}\nhtml[dir=ltr] .pg-upload .fx-wave svg{left:0;right:auto;animation:fxWave-ltr 9s linear infinite}\nhtml[dir=ltr] .pg-upload .fx-live::before{background:#07DDB9;animation:fxPulse 1.6s infinite}\nhtml[dir=ltr] .pg-upload .fx-scan{background:#F3F7FD}\nhtml[dir=ltr] .pg-upload .fx-scan i{background:#DCE6F7}\nhtml[dir=ltr] .pg-upload .fx-scan::after{left:0;right:0;background:linear-gradient(180deg,rgba(63,191,255,0),rgba(63,191,255,.35),rgba(63,191,255,0));animation:fxScan 2.6s ease-in-out infinite}\nhtml[dir=ltr] .pg-upload .fx-chips{background:#F3F7FD}\nhtml[dir=ltr] .pg-upload .fx-chips span{background:#fff;animation:fxSwap 3.2s ease-in-out infinite}\nhtml[dir=ltr] .pg-upload .fx-ring div{background:conic-gradient(#3FBFFF calc(var(--p)*1%),#DCE6F7 0);animation:fxRing 3s cubic-bezier(.2,.7,.2,1) infinite}\nhtml[dir=ltr] .pg-upload .fx-ring div::after{background:#fff}\n@media (prefers-reduced-motion:reduce){html[dir=ltr] .pg-upload .fx *,html[dir=ltr] .pg-upload .fx-orb,html[dir=ltr] .pg-upload .fx-cnt,html[dir=ltr] .pg-upload .fx-bar i{animation:none !important}}";

const TAB_ON: React.CSSProperties = { fontFamily: "inherit", fontSize: "16px", fontWeight: "700", height: "42px", padding: "0 16px", border: "0", borderRadius: "12px", background: "radial-gradient(circle at 30% 20%, #1C3F86, #0C1975)", color: "#FFFFFF", boxShadow: "0 6px 14px rgba(12,25,117,0.3)" };
const TAB_OFF: React.CSSProperties = { fontFamily: "inherit", fontSize: "16px", height: "42px", padding: "0 16px", border: "0", borderRadius: "12px", background: "transparent", color: "#3D4F70" };

export function UploadView({ v }: { v: any }) {
  const { t, dir } = useLang();
  return (
    <>
      {uploadCss && <style href="pg-upload" precedence="medium">{uploadCss}</style>}
      <div className="pg-upload" dir={dir} style={{ display: "flex", flexWrap: "wrap", minHeight: "1250px", background: "#F3F7FD", color: "#0A1640", fontFamily: "'IBM Plex Sans Arabic', 'Segoe UI', Tahoma, sans-serif", fontVariantNumeric: "tabular-nums" }}>
      <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="rvBase" x1="0.2" y1="0" x2="0.6" y2="1">
            <stop offset="0" stopColor="#7ADBE7" />
            <stop offset="0.3" stopColor="#3FBFFF" />
            <stop offset="0.68" stopColor="#1971E5" />
            <stop offset="1" stopColor="#07DDB9" />
          </linearGradient>
          <radialGradient id="rvShade" cx="0.75" cy="0.85" r="0.75">
            <stop offset="0.45" stopColor="#0C1975" stopOpacity="0" />
            <stop offset="1" stopColor="#0C1975" stopOpacity="0.55" />
          </radialGradient>
          <radialGradient id="rvGloss" cx="0.32" cy="0.42" r="0.45">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
      <nav aria-label={t("القائمة", "Menu")} className="rv-nav" style={{ flex: "1 1 250px", boxSizing: "border-box", padding: "28px 18px", background: "linear-gradient(180deg,#040b30 0%,#061451 30%,#08185c 60%,#061048 85%,#040b33 100%)", color: "#D6E2F5", display: "flex", flexDirection: "column", gap: "6px" }}>
        <div className="rv-logo" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "0 10px 28px" }}>
          <svg aria-hidden="true" width="30" height="38" viewBox="0 0 64 80" style={{ overflow: "visible", filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.4))" }}>
            <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvBase)" />
            <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvShade)" />
            <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvGloss)" />
            <path d="M15 50 C15 38 22 25 29 15 C25.5 26 20.5 37 20 50 Z" fill="#FFFFFF" fillOpacity="0.85" />
            <path d="M42 27 L43.3 32.7 L49 34 L43.3 35.3 L42 41 L40.7 35.3 L35 34 L40.7 32.7 Z" fill="#FFF3D1" />
          </svg>
          <span dir="ltr" style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px", color: "#FFFFFF", letterSpacing: "0.03em" }}>REJECT<span style={{ color: "#E8B04B" }}>2</span>VALUE</span>
        </div>
        <LangToggle className="rv-lang-m" style={{ height: "32px", padding: "0 12px", fontSize: "14px" }} />
        <Link href="/owner" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px" }}><span style={{ width: "8px" }} />{t("نتائج التحليل", "Analysis results")}</Link>
        <a href="#" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.18)", color: "#FFFFFF", textDecoration: "none", fontSize: "17px", fontWeight: "600" }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#07DDB9", boxShadow: "0 0 8px #07DDB9" }} />
          {t("عيّنة جديدة", "New sample")}
        </a>
        <Link href="/offers" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px" }}><span style={{ width: "8px" }} />{t("العروض", "Offers")}</Link>
        <span aria-disabled="true" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px", cursor: "default", opacity: 0.8 }}><span style={{ width: "8px" }} />{t("سجل العيّنات", "Sample history")}<Soon /></span>
        <span aria-disabled="true" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px", cursor: "default", opacity: 0.8 }}><span style={{ width: "8px" }} />{t("التقارير", "Reports")}<Soon /></span>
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
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span style={{ fontSize: "16px", color: "#4A5B78" }}>{t("أضف عيّنة واحدة أو مئات العيّنات دفعة واحدة", "Add one sample or hundreds at once")}</span>
            <h1 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "30px", color: "#0C1975" }}>{t("إضافة عيّنات", "Add samples")}</h1>
          </div>
          <div role="tablist" aria-label={t("طريقة الإضافة", "How to add")} style={{ display: "flex", padding: "5px", borderRadius: "16px", background: "#FFFFFF", boxShadow: "0 8px 20px rgba(12,25,117,0.06)", flexWrap: "wrap" }}>
            <button type="button" role="tab" aria-selected={v.tab === "excel"} onClick={v.tabExcel} style={v.tab === "excel" ? TAB_ON : TAB_OFF}>{t("رفع ملف Excel", "Upload an Excel file")}</button>
            <button type="button" role="tab" aria-selected={v.tab === "manual"} onClick={v.tabManual} style={v.tab === "manual" ? TAB_ON : TAB_OFF}>{t("إدخال يدوي", "Enter manually")}</button>
            <button type="button" role="tab" aria-selected={false} onClick={v.tabSensors} style={TAB_OFF}>{t("من الحساسات", "From sensors")}</button>
          </div>
        </div>
        {v.isExcel && <ol aria-label={t("مراحل الرفع", "Upload steps")} style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", gap: "10px 26px", flexWrap: "wrap" }}>
          {(v.steps || []).map((st: any) => (
            <li key={st.n} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "17px", fontWeight: st.state === "current" ? "700" : undefined, color: st.state === "todo" ? "#4A5B78" : undefined }}>
              {st.state === "done" && <span style={{ width: "30px", height: "30px", borderRadius: "50%", background: "linear-gradient(160deg, #4FE3C8, #07DDB9)", color: "#0C1975", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 14px rgba(7,221,185,0.35)" }}>
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
              </span>}
              {st.state === "current" && <span style={{ width: "30px", height: "30px", borderRadius: "50%", background: "linear-gradient(160deg, #7ADBE7, #3FBFFF)", color: "#0C1975", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 14px rgba(63,191,255,0.35)" }}>{st.n}</span>}
              {st.state === "todo" && <span style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #C9D6EE", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>{st.n}</span>}
              {st.label}
            </li>
          ))}
        </ol>}
        {v.isManual && v.manual}
        {v.error && <div role="alert" style={{ padding: "12px 16px", borderRadius: "14px", background: "#FDE8E4", color: "#A33A22", fontSize: "16px", fontWeight: "600" }}>{v.error}</div>}
        {v.isExcel && <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "stretch" }}>
          <section style={{ flex: "1 1 340px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
            <label htmlFor="up-file" onDragOver={v.dragOver} onDrop={v.drop} style={{ position: "relative", borderRadius: "18px", border: "2px dashed #7FD3E9", background: "linear-gradient(180deg, #F3FBFE, #E6F5FA)", boxShadow: "inset 0 1px 0 #FFFFFF", minHeight: "230px", padding: "24px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "10px", textAlign: "center", cursor: "pointer" }}>
              <span style={{ width: "70px", height: "70px", borderRadius: "18px", background: "linear-gradient(160deg, #4FE3C8, #1E9E5E)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.5), 0 14px 28px rgba(30,158,94,0.35)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="18" rx="2" />
                  <path d="M8 8l4 5M12 8l-4 5M14 8h3M14 12h3M8 17h9" />
                </svg>
              </span>
              <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "19px", color: "#0C1975" }}>{t("اسحب ملف Excel هنا", "Drag an Excel file here")}</span>
              <span style={{ fontSize: "16px", color: "#4A5B78" }}><span dir="ltr">.xlsx · .xls · .csv</span>{t(" · حتى ١٠ ميجا", " · up to 10 MB")}</span>
              <span style={{ marginTop: "6px", display: "inline-flex", alignItems: "center", height: "44px", padding: "0 20px", borderRadius: "12px", background: "#FFFFFF", color: "#0C1975", fontWeight: "600", fontSize: "17px", boxShadow: "0 6px 14px rgba(12,25,117,0.08)" }}>{t("اختر ملفًا", "Choose a file")}</span>
              <input id="up-file" type="file" accept=".xlsx,.xls,.csv" onChange={v.pick} style={{ position: "absolute", width: "1px", height: "1px", opacity: "0" }} />
            </label>
            {v.isEmpty && (<>
              <button type="button" onClick={v.sample} style={{ fontFamily: "inherit", fontSize: "17px", fontWeight: "700", height: "50px", border: "0", borderRadius: "14px", background: "#FFFFFF", color: "#1971E5", boxShadow: "0 10px 24px rgba(12,25,117,0.07)", cursor: "pointer" }}>{t("لا يتوفر لديك ملف؟ جرّب الملف التجريبي", "No file handy? Try the sample file")}</button>
            </>)}
            {v.hasFile && (<>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "14px 16px", borderRadius: "18px", background: "#FFFFFF", boxShadow: "0 10px 24px rgba(12,25,117,0.07)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#DFF9F3", display: "flex", alignItems: "center", justifyContent: "center", flex: "0 0 auto" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0B8F6E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8l4 5M12 8l-4 5" /></svg>
                  </span>
                  <span style={{ flex: "1 1 auto", minWidth: "0", display: "flex", flexDirection: "column" }}>
                    <span dir="ltr" style={{ fontWeight: "600", fontSize: "17px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", textAlign: t("right", "left") }}>{v.fileName}</span>
                    <span style={{ fontSize: "15px", color: "#4A5B78" }}>{v.fileStatus}</span>
                  </span>
                  <button type="button" onClick={v.clear} aria-label={t("حذف الملف", "Remove file")} style={{ width: "44px", height: "44px", border: "0", borderRadius: "12px", background: "#F3F7FD", color: "#4A5B78", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flex: "0 0 auto" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
                  </button>
                </div>
                <div style={{ height: "8px", borderRadius: "999px", background: "#DCE6F7" }}>
                  <div style={{ width: `${v.pct}%`, height: "8px", borderRadius: "999px", background: "#1971E5", transition: "width .15s linear" }} />
                </div>
              </div>
            </>)}
            <a href="#" onClick={v.downloadTemplate} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "17px", fontWeight: "600" }}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
              {t("نزّل القالب الجاهز للأعمدة", "Download the column template")}
            </a>
          </section>
          {v.notReady && (<>
            <section style={{ flex: "1.4 1 460px", minWidth: "0", borderRadius: "18px", border: "2px dashed #C9D6EE", padding: "24px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "8px", textAlign: "center", color: "#4A5B78", minHeight: "230px" }}>
              <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "19px", color: "#0C1975" }}>{t("مطابقة الأعمدة", "Column matching")}</span>
              <span style={{ fontSize: "17px", lineHeight: "1.7", maxWidth: "360px" }}>{v.mapHint}</span>
            </section>
          </>)}
          {v.isReady && (<>
            <section style={{ flex: "1.4 1 460px", minWidth: "0", borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 1px 2px rgba(12,25,117,0.06), 0 22px 46px rgba(12,25,117,0.1)", padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                <h2 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px", color: "#0C1975" }}>{t("مطابقة الأعمدة", "Column matching")}</h2>
                <span style={{ fontSize: "15px", color: "#0B8F6E" }}>{v.matchedText}</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 24px minmax(0, 1fr)", gap: "10px", alignItems: "center", fontSize: "15px", color: "#4A5B78", padding: "0 4px" }}><span>{t("العمود في ملفك", "Column in your file")}</span><span /><span>{t("الحقل في المنصة", "Platform field")}</span></div>
              {(v.maps || []).map((m: any, $index: number) => (<Fragment key={$index}>
                <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 24px minmax(0, 1fr)", gap: "10px", alignItems: "center" }}>
                  <span dir="ltr" style={{ padding: "11px 14px", borderRadius: "12px", background: "#F3F7FD", fontSize: "16px", textAlign: t("right", "left"), overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.col}</span>
                  <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8FA6D0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: t("none", "scaleX(-1)") }}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
                  <span style={{ display: "flex", alignItems: "center", gap: "8px", padding: "10px 12px", borderRadius: "12px", background: m.bg, border: `1px solid ${m.bd}`, fontSize: "16px", color: m.fg }}>
                    <span style={{ flex: "1 1 auto", minWidth: "0" }}>{m.field}</span>
                    <span style={{ fontSize: "14px", fontWeight: "700" }}>{m.mark}</span>
                  </span>
                </div>
              </Fragment>))}
              {(v.unknown || []).map((u: any) => (
                <label key={u.index} htmlFor={"up-map-" + u.index} style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "12px 14px", borderRadius: "14px", background: "#FFF8E6", border: "1px solid #F3DDA8", fontSize: "16px", color: "#6E4E0E" }}>
                  <span>{t("العمود ", "We couldn't match column ")}<span dir="ltr" style={{ display: "inline" }}>{u.header}</span>{t(" لم نتعرّف على الحقل المقابل، اختر له حقلًا: ", " to a field. Choose one: ")}</span>
                  <select id={"up-map-" + u.index} value={u.value} onChange={u.onChange} style={{ fontFamily: "inherit", fontSize: "17px", height: "44px", padding: "0 12px", borderRadius: "10px", border: "1px solid #E7C980", background: "#FFFFFF", color: "#0A1640" }}>
                    {u.options.map((o: any) => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </label>
              ))}
            </section>
          </>)}
        </div>}
        {v.isExcel && v.isReady && (<>
          <section style={{ borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 1px 2px rgba(12,25,117,0.06), 0 22px 46px rgba(12,25,117,0.1)", padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
              <h2 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px", color: "#0C1975" }}>{t("معاينة قبل الاستيراد", "Preview before import")}</h2>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <span style={{ fontSize: "15px", padding: "5px 12px", borderRadius: "999px", background: "#DFF9F3", color: "#0B8F6E" }}>{v.counts.valid} {t("صالحة", "Valid")}</span>
                <span style={{ fontSize: "15px", padding: "5px 12px", borderRadius: "999px", background: "#FFF4DB", color: "#8A6316" }}>{v.counts.warning} {t("تحذير", "Warning")}</span>
                <span style={{ fontSize: "15px", padding: "5px 12px", borderRadius: "999px", background: "#FDE8E4", color: "#A33A22" }}>{v.counts.error} {t("خطأ", "Error")}</span>
              </div>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", minWidth: "680px", borderCollapse: "separate", borderSpacing: "0 6px", fontSize: "16px", textAlign: t("right", "left") }}>
                <thead>
                  <tr style={{ color: "#4A5B78", fontSize: "15px" }}>
                    <th scope="col" style={{ fontWeight: "500", padding: "6px 12px" }}>{t("العيّنة", "Sample")}</th>
                    <th scope="col" style={{ fontWeight: "500", padding: "6px 12px" }}>{t("مغنيسيوم", "Magnesium")}</th>
                    <th scope="col" style={{ fontWeight: "500", padding: "6px 12px" }}>{t("كالسيوم", "Calcium")}</th>
                    <th scope="col" style={{ fontWeight: "500", padding: "6px 12px" }}>{t("الموصلية", "Conductivity")}</th>
                    <th scope="col" style={{ fontWeight: "500", padding: "6px 12px" }}>{t("التدفق اليومي", "Daily flow")}</th>
                    <th scope="col" style={{ fontWeight: "500", padding: "6px 12px" }}>{t("الحالة", "Status")}</th>
                  </tr>
                </thead>
                <tbody>
                  {(v.preview || []).map((r: any, i: number) => (
                    <tr key={i} style={{ background: r.bg }}>
                      <td dir="ltr" style={{ padding: "12px", borderRadius: t("0 12px 12px 0", "12px 0 0 12px"), textAlign: t("right", "left") }}>{r.id}</td>
                      <td style={r.mgMissing ? { padding: "12px", color: "#A33A22", fontWeight: "700" } : { padding: "12px" }}>{r.mg}</td>
                      <td style={{ padding: "12px" }}>{r.ca}</td>
                      <td style={{ padding: "12px" }}>{r.ec}</td>
                      <td style={{ padding: "12px" }}>{r.flow}</td>
                      <td style={{ padding: "12px", borderRadius: t("12px 0 0 12px", "0 12px 12px 0"), color: r.color }}>{r.message}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
              <a href="#" role="button" onClick={v.importRows} aria-disabled={v.busy} style={{ display: "inline-flex", alignItems: "center", fontSize: "18px", fontWeight: "700", height: "52px", padding: "0 28px", borderRadius: "14px", background: "#1971E5", color: "#FFFFFF", textDecoration: "none", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.5), 0 12px 26px rgba(25,113,229,0.4)" , opacity: v.busy || !v.counts.valid ? 0.6 : 1, cursor: v.busy ? "progress" : "pointer" }}>{v.importLabel}</a>
              {v.needsFix && <button type="button" onClick={v.applyFixes} style={{ fontFamily: "inherit", fontSize: "17px", fontWeight: "600", height: "52px", padding: "0 22px", border: "0", borderRadius: "14px", background: "#F3F7FD", color: "#0C1975", cursor: "pointer" }}>{v.fixLabel}</button>}
            </div>
          </section>
        </>)}
        <section className="fx" aria-label={t("ماذا يحدث بعد الاستيراد", "What happens after import")}>
          <h2 className="fx-h">{t("ماذا يحدث بعد الاستيراد", "What happens after import")}</h2>
          <div className="fx-grid">
            <div className="fx-tile" style={{ gap: "12px" }}>
              <div className="fx-scan" aria-hidden="true">
                <i style={{ width: "90%" }} />
                <i style={{ width: "70%" }} />
                <i style={{ width: "84%" }} />
                <i style={{ width: "60%" }} />
              </div>
              <b style={{ fontFamily: "inherit", fontSize: "18px" }}>{t("١ · قراءة الملف", "1 · Reading the file")}</b>
              <span>{t("نقرأ كل صف ونتحقق من الوحدات والقيم الناقصة", "We read every row and check units and missing values")}</span>
            </div>
            <div className="fx-tile" style={{ gap: "12px" }}>
              <div className="fx-chips" aria-hidden="true">
                <span>Mg</span>
                <span>{t("مغنيسيوم", "Magnesium")}</span>
                <span>EC</span>
                <span>{t("الموصلية", "Conductivity")}</span>
                <span>Flow</span>
                <span>{t("التدفق", "Flow")}</span>
              </div>
              <b style={{ fontFamily: "inherit", fontSize: "18px" }}>{t("٢ · مطابقة الأعمدة", "2 · Matching columns")}</b>
              <span>{t("نربط أعمدة ملفك بحقول المنصة تلقائيًا", "We map your file's columns to platform fields automatically")}</span>
            </div>
            <div className="fx-tile" style={{ gap: "12px" }}>
              <div className="fx-ring" aria-hidden="true"><div /></div>
              <b style={{ fontFamily: "inherit", fontSize: "18px" }}>{t("٣ · حساب مؤشر RVI", "3 · Calculating RVI")}</b>
              <span>{t("نحسب قيمة كل عيّنة ونقترح المسار الأجدى", "We score every sample and suggest the most viable path")}</span>
            </div>
          </div>
        </section>
      </main>
      {v.tip && (<>
        <div role="dialog" aria-label={t("جولة سريعة", "Quick tour")} style={{ position: "fixed", right: "max(20px, env(safe-area-inset-right, 0px))", bottom: "calc(20px + env(safe-area-inset-bottom, 0px))", zIndex: "60", width: "min(360px, calc(100vw - 40px))", boxSizing: "border-box", padding: "18px", borderRadius: "18px", background: "radial-gradient(circle at 20% 20%, #1C3F86, #0C1975 75%)", color: "#FFFFFF", boxShadow: "0 0 0 3px rgba(63,191,255,0.35), 0 24px 50px rgba(12,25,117,0.45)", display: "flex", flexDirection: "column", gap: "10px" }}>
          <span style={{ fontSize: "14px", color: "#7ADBE7", fontWeight: "700" }}>{t("جولة سريعة", "Quick tour")}</span>
          <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px" }}>{t("ارفع بيانات العيّنات", "Upload your sample data")}</span>
          <span style={{ fontSize: "16px", lineHeight: "1.75", color: "#D6E2F5" }}>{t("اسحب ملف Excel من جهازك، أو اضغط «جرّب الملف التجريبي»، ثم راجع المطابقة واضغط «استورد»", "Drag in an Excel file from your device or press “Try the sample file”, then review the matching and press “Import”")}</span>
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
