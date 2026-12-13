/* Opp screen: markup and scoped styles; values come from the screen container. */
/* eslint-disable */
import { SignOut } from '@/components/ui/SignOut';
import Link from 'next/link';
import { Fragment } from 'react';
import { LangToggle, useLang } from '@/components/ui/lang';

export const oppCss = ".pg-opp{margin:0}\n.pg-opp a{color:#1971E5}.pg-opp a:hover{color:#0C1975}\n.pg-opp textarea:focus{outline:2px solid #1971E5;outline-offset:1px}\n@media (max-width: 760px){.pg-opp .rv-nav{flex-direction:row !important;flex-wrap:nowrap !important;overflow-x:auto;align-items:center !important;padding:10px 12px !important;gap:6px !important}.pg-opp .rv-nav>a{flex:0 0 auto;height:42px !important;white-space:nowrap}.pg-opp .rv-logo{padding:0 6px !important;flex:0 0 auto}.pg-opp .rv-logo>span{display:none}.pg-opp .rv-user{display:none !important}}\n/* SWA style motion */\n@keyframes rvIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}\n.pg-opp main>*{animation:rvIn .55s cubic-bezier(.2,.7,.2,1) both}\n.pg-opp main>*:nth-child(2){animation-delay:.07s}.pg-opp main>*:nth-child(3){animation-delay:.14s}.pg-opp main>*:nth-child(4){animation-delay:.21s}.pg-opp main>*:nth-child(5){animation-delay:.28s}.pg-opp main>*:nth-child(n+6){animation-delay:.34s}\n.pg-opp article,.pg-opp .rv-step{transition:transform .2s ease,box-shadow .2s ease}\n.pg-opp article:hover{transform:translateY(-3px);box-shadow:0 18px 36px rgba(12,25,117,.12) !important}\n.pg-opp button{transition:filter .15s ease,transform .15s ease}.pg-opp button:hover{filter:brightness(1.06)}.pg-opp button:active{transform:scale(.98)}\n@media (prefers-reduced-motion:reduce){.pg-opp main>*{animation:none}.pg-opp article,.pg-opp .rv-step,.pg-opp button{transition:none}}\n/* fill motion */\n.pg-opp .fx{background:#fff;border:1px solid #D2DDF3;border-radius:16px;padding:24px;display:flex;flex-direction:column;gap:18px}\n.pg-opp .fx-h{margin:0;display:flex;align-items:center;gap:10px;font-size:20px;font-weight:700;color:#0A1640}\n.pg-opp .fx-h::before{content:\"\";width:5px;height:24px;border-radius:3px;background:linear-gradient(180deg,#1971E5,#07DDB9)}\n.pg-opp .fx-sub{margin:0;font-size:16px;color:#4A5B78;line-height:1.8}\n.pg-opp .fx-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px}\n.pg-opp .fx-tile{border-radius:14px;background:#F3F7FD;padding:16px;display:flex;flex-direction:column;gap:8px}\n.pg-opp .fx-tile span{font-size:15px;color:#4A5B78}\n.pg-opp .fx-tile b{font-family:'Alexandria',sans-serif;font-size:30px;color:#0C1975}\n.pg-opp .fx-bar{height:6px;border-radius:999px;background:#DCE6F7;overflow:hidden}\n.pg-opp .fx-bar i{display:block;height:100%;border-radius:999px;background:linear-gradient(270deg,#3FBFFF,#07DDB9);transform-origin:right;animation:fxGrow 1.4s cubic-bezier(.2,.7,.2,1) both .3s}\n@keyframes fxGrow{from{transform:scaleX(0)}}\n@property --n{syntax:'<integer>';inherits:false;initial-value:0}\n.pg-opp .fx-cnt{animation:fxCount 1.6s cubic-bezier(.2,.7,.2,1) both .2s;counter-reset:n var(--n)}\n.pg-opp .fx-cnt::after{content:counter(n)}\n@keyframes fxCount{from{--n:0}}\n.pg-opp .fx-track{position:relative;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding-top:6px}\n.pg-opp .fx-track::before{content:\"\";position:absolute;top:27px;right:28px;left:28px;height:3px;border-radius:3px;background:#DCE6F7}\n.pg-opp .fx-track .run{position:absolute;top:27px;right:28px;left:28px;height:3px;border-radius:3px;background:linear-gradient(270deg,#3FBFFF,#07DDB9);transform-origin:right;animation:fxRun 5s ease-in-out infinite}\n@keyframes fxRun{0%{transform:scaleX(0)}55%,85%{transform:scaleX(1)}100%{transform:scaleX(1);opacity:0}}\n.pg-opp .fx-node{position:relative;z-index:1;flex:1 1 0;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;font-size:15px;color:#4A5B78}\n.pg-opp .fx-node b{font-size:16px;color:#0A1640}\n.pg-opp .fx-dot{width:44px;height:44px;border-radius:50%;background:#fff;border:2px solid #D2DDF3;display:grid;place-items:center;color:#1971E5;animation:fxLit 5s ease-in-out infinite}\n.pg-opp .fx-node:nth-child(3) .fx-dot{animation-delay:.7s}.pg-opp .fx-node:nth-child(4) .fx-dot{animation-delay:1.4s}.pg-opp .fx-node:nth-child(5) .fx-dot{animation-delay:2.1s}.pg-opp .fx-node:nth-child(6) .fx-dot{animation-delay:2.8s}\n@keyframes fxLit{0%,8%{background:#fff;border-color:#D2DDF3;color:#1971E5;box-shadow:none}18%,85%{background:#1971E5;border-color:#1971E5;color:#fff;box-shadow:0 0 0 6px rgba(25,113,229,.15)}100%{background:#fff;border-color:#D2DDF3;color:#1971E5}}\n.pg-opp .fx-drop{position:absolute;top:14px;right:22px;width:22px;height:28px;animation:fxDrop 6s cubic-bezier(.45,0,.55,1) infinite;z-index:2;filter:drop-shadow(0 4px 6px rgba(12,25,117,.3))}\n@keyframes fxDrop{0%{right:22px;opacity:0}6%{opacity:1}88%{right:calc(100% - 44px);opacity:1}100%{right:calc(100% - 44px);opacity:0}}\n.pg-opp .fx-wave{position:relative;height:120px;overflow:hidden;border-radius:12px;background:linear-gradient(180deg,#F3F7FD,#fff)}\n.pg-opp .fx-wave svg{position:absolute;top:0;right:0;width:200%;height:100%;animation:fxWave 9s linear infinite}\n.pg-opp .fx-wave svg.b{animation-duration:13s;opacity:.7}\n@keyframes fxWave{to{transform:translateX(50%)}}\n.pg-opp .fx-live{display:flex;align-items:center;gap:8px;font-size:15px;color:#0B8F6E}\n.pg-opp .fx-live::before{content:\"\";width:8px;height:8px;border-radius:50%;background:#07DDB9;animation:fxPulse 1.6s infinite}\n@keyframes fxPulse{0%{box-shadow:0 0 0 0 rgba(7,221,185,.6)}100%{box-shadow:0 0 0 10px rgba(7,221,185,0)}}\n.pg-opp .fx-scan{position:relative;height:96px;border-radius:12px;background:#F3F7FD;overflow:hidden;display:flex;flex-direction:column;gap:9px;padding:14px}\n.pg-opp .fx-scan i{display:block;height:9px;border-radius:5px;background:#DCE6F7}\n.pg-opp .fx-scan::after{content:\"\";position:absolute;right:0;left:0;top:0;height:26px;background:linear-gradient(180deg,rgba(63,191,255,0),rgba(63,191,255,.35),rgba(63,191,255,0));animation:fxScan 2.6s ease-in-out infinite}\n@keyframes fxScan{0%{transform:translateY(-26px)}100%{transform:translateY(96px)}}\n.pg-opp .fx-chips{height:96px;border-radius:12px;background:#F3F7FD;display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:14px;align-content:center}\n.pg-opp .fx-chips span{height:24px;border-radius:999px;background:#fff;border:1px solid #D2DDF3;font-size:14px;display:grid;place-items:center;color:#1766CE;animation:fxSwap 3.2s ease-in-out infinite}\n.pg-opp .fx-chips span:nth-child(even){animation-delay:.4s}\n@keyframes fxSwap{0%,30%{transform:none;background:#fff}45%,80%{transform:translateY(-3px);background:#DFF9F3;border-color:#07DDB9;color:#0B8F6E}100%{transform:none}}\n.pg-opp .fx-ring{height:96px;display:grid;place-items:center}\n.pg-opp .fx-ring div{width:84px;height:84px;border-radius:50%;background:conic-gradient(#3FBFFF calc(var(--p)*1%),#DCE6F7 0);display:grid;place-items:center;animation:fxRing 3s cubic-bezier(.2,.7,.2,1) infinite}\n.pg-opp .fx-ring div::after{content:\"82\";width:64px;height:64px;border-radius:50%;background:#fff;display:grid;place-items:center;font-family:'Alexandria',sans-serif;font-weight:800;font-size:22px;color:#0C1975}\n@property --p{syntax:'<number>';inherits:false;initial-value:0}\n@keyframes fxRing{0%{--p:0}60%,100%{--p:82}}\n.pg-opp .fx-orb{position:absolute;border-radius:50%;pointer-events:none}\n@keyframes fxSpin{to{transform:rotate(360deg)}}\n@keyframes fxFloat{50%{transform:translateY(-14px)}}\n@media (prefers-reduced-motion:reduce){.pg-opp .fx *,.pg-opp .fx-orb,.pg-opp .fx-cnt,.pg-opp .fx-bar i{animation:none !important}}\n/* ltr */\n@keyframes fxDrop-ltr{0%{left:22px;right:auto;opacity:0}6%{opacity:1}88%{left:calc(100% - 44px);right:auto;opacity:1}100%{left:calc(100% - 44px);right:auto;opacity:0}}\n@keyframes fxWave-ltr{to{transform:translateX(-50%)}}\nhtml[dir=ltr] .pg-opp main>*{animation:rvIn .55s cubic-bezier(.2,.7,.2,1) both}\n@media (prefers-reduced-motion:reduce){html[dir=ltr] .pg-opp main>*{animation:none}}\nhtml[dir=ltr] .pg-opp .fx{background:#fff}\nhtml[dir=ltr] .pg-opp .fx-h::before{background:linear-gradient(180deg,#1971E5,#07DDB9)}\nhtml[dir=ltr] .pg-opp .fx-tile{background:#F3F7FD}\nhtml[dir=ltr] .pg-opp .fx-bar{background:#DCE6F7}\nhtml[dir=ltr] .pg-opp .fx-bar i{background:linear-gradient(90deg,#3FBFFF,#07DDB9);transform-origin:left;animation:fxGrow 1.4s cubic-bezier(.2,.7,.2,1) both .3s}\nhtml[dir=ltr] .pg-opp .fx-cnt{animation:fxCount 1.6s cubic-bezier(.2,.7,.2,1) both .2s}\nhtml[dir=ltr] .pg-opp .fx-track::before{left:28px;right:28px;background:#DCE6F7}\nhtml[dir=ltr] .pg-opp .fx-track .run{left:28px;right:28px;background:linear-gradient(90deg,#3FBFFF,#07DDB9);transform-origin:left;animation:fxRun 5s ease-in-out infinite}\nhtml[dir=ltr] .pg-opp .fx-dot{background:#fff;animation:fxLit 5s ease-in-out infinite}\nhtml[dir=ltr] .pg-opp .fx-drop{left:22px;right:auto;animation:fxDrop-ltr 6s cubic-bezier(.45,0,.55,1) infinite}\nhtml[dir=ltr] .pg-opp .fx-wave{background:linear-gradient(180deg,#F3F7FD,#fff)}\nhtml[dir=ltr] .pg-opp .fx-wave svg{left:0;right:auto;animation:fxWave-ltr 9s linear infinite}\nhtml[dir=ltr] .pg-opp .fx-live::before{background:#07DDB9;animation:fxPulse 1.6s infinite}\nhtml[dir=ltr] .pg-opp .fx-scan{background:#F3F7FD}\nhtml[dir=ltr] .pg-opp .fx-scan i{background:#DCE6F7}\nhtml[dir=ltr] .pg-opp .fx-scan::after{left:0;right:0;background:linear-gradient(180deg,rgba(63,191,255,0),rgba(63,191,255,.35),rgba(63,191,255,0));animation:fxScan 2.6s ease-in-out infinite}\nhtml[dir=ltr] .pg-opp .fx-chips{background:#F3F7FD}\nhtml[dir=ltr] .pg-opp .fx-chips span{background:#fff;animation:fxSwap 3.2s ease-in-out infinite}\nhtml[dir=ltr] .pg-opp .fx-ring div{background:conic-gradient(#3FBFFF calc(var(--p)*1%),#DCE6F7 0);animation:fxRing 3s cubic-bezier(.2,.7,.2,1) infinite}\nhtml[dir=ltr] .pg-opp .fx-ring div::after{background:#fff}\n@media (prefers-reduced-motion:reduce){html[dir=ltr] .pg-opp .fx *,html[dir=ltr] .pg-opp .fx-orb,html[dir=ltr] .pg-opp .fx-cnt,html[dir=ltr] .pg-opp .fx-bar i{animation:none !important}}";

export function OppView({ v }: { v: any }) {
  const { t, dir } = useLang();
  return (
    <>
      {oppCss && <style href="pg-opp" precedence="medium">{oppCss}</style>}
      <div className="pg-opp" dir={dir} style={{ display: "flex", flexWrap: "wrap", minHeight: "1150px", background: "#F3F7FD", color: "#0A1640", fontFamily: "'IBM Plex Sans Arabic', 'Segoe UI', Tahoma, sans-serif", fontVariantNumeric: "tabular-nums" }}>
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
        <Link href="/market" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px" }}><span style={{ width: "8px" }} />{t("سوق الفرص", "Marketplace")}</Link>
        <Link href="/market#interests" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.18)", color: "#FFFFFF", textDecoration: "none", fontSize: "17px", fontWeight: "600" }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#07DDB9", boxShadow: "0 0 8px #07DDB9" }} />
          {t("اهتماماتي", "My interests")}
        </Link>
        <div className="rv-user" style={{ marginTop: "auto", padding: "14px", borderRadius: "16px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ width: "42px", height: "42px", borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #FFF3D1, #E8B04B 60%, #B57F1E)", color: "#3D2A05", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "800" }}>{v.user?.initial}</span>
          <span style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "17px", color: "#FFFFFF", fontWeight: "600" }}>{v.user?.name}</span>
            <span style={{ fontSize: "15px", color: "#8FA6D0" }}>{v.user?.org}</span>
            {v.signedIn ? <SignOut /> : <Link href="/signup?role=partner&mode=login" style={{ fontSize: "14px", color: "#7ADBE7" }}>{t("سجّل الدخول أو أنشئ حسابًا", "Sign in or create an account")}</Link>}
          </span>
        </div>
      </nav>
      <main style={{ flex: "999 1 560px", minWidth: "0", boxSizing: "border-box", paddingBlock: "32px 48px", paddingLeft: "max(20px, 3vw)", paddingRight: "max(20px, 3vw)", display: "flex", flexDirection: "column", gap: "22px" }}>
        <Link href="/market" style={{ alignSelf: "flex-start", fontSize: "16px" }}>{t("← العودة إلى سوق الفرص", "← Back to the marketplace")}</Link>
        <section style={{ position: "relative", overflow: "hidden", borderRadius: "18px", background: "radial-gradient(circle at 15% 50%, #1C3F86 0%, #15307E 32%, #0C1975 60%, #08115A 100%)", color: "#FFFFFF", boxShadow: "0 30px 60px rgba(12,25,117,0.3)", padding: "30px", display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center" }}>
          <div style={{ flex: "1 1 360px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
            <span style={{ fontSize: "16px", color: "#8FA6D0" }}><span dir="ltr">{v.code}</span>{v.verifiedText}</span>
            <h1 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "32px", lineHeight: "1.3" }}>{v.title}</h1>
            <span style={{ fontSize: "17px", color: "#B8CBEB" }}>{v.who}</span>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <span style={{ padding: "12px 16px", borderRadius: "16px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.16)", display: "flex", flexDirection: "column" }}>
                <span style={{ fontSize: "14px", color: "#8FA6D0" }}>{v.t1.label}</span>
                <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px" }}>{v.t1.value + " "}<span dir="ltr" style={{ fontSize: "14px" }}>{v.t1.unit}</span></span>
              </span>
              <span style={{ padding: "12px 16px", borderRadius: "16px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.16)", display: "flex", flexDirection: "column" }}>
                <span style={{ fontSize: "14px", color: "#8FA6D0" }}>{v.t2.label}</span>
                <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px" }}>{v.t2.value + " "}<span dir="ltr" style={{ fontSize: "14px" }}>{v.t2.unit}</span></span>
              </span>
              <span style={{ padding: "12px 16px", borderRadius: "16px", background: "linear-gradient(160deg, rgba(232,176,75,0.12), rgba(232,176,75,0.25))", border: "1px solid rgba(232,176,75,0.4)", display: "flex", flexDirection: "column" }}>
                <span style={{ fontSize: "14px", color: "#F5D9A0" }}>{v.t3.label}</span>
                <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px", color: "#FFD27A" }}>{v.t3.value}</span>
              </span>
            </div>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", fontSize: "15px" }}>
              <span style={{ padding: "6px 12px", borderRadius: "999px", background: "rgba(7,221,185,0.16)", border: "1px solid rgba(7,221,185,0.4)", color: "#7FF0DC" }}>{v.chips.rec}</span>
              <span style={{ padding: "6px 12px", borderRadius: "999px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.16)" }}>{v.chips.cost}</span>
              <span style={{ padding: "6px 12px", borderRadius: "999px", background: "rgba(232,176,75,0.18)", border: "1px solid rgba(232,176,75,0.4)", color: "#FFD27A" }}>{v.chips.ret}</span>
              <span style={{ padding: "6px 12px", borderRadius: "999px", background: "rgba(240,154,110,0.15)", border: "1px solid rgba(240,154,110,0.4)", color: "#F7C3A6" }}>{v.chips.risk}</span>
              <span style={{ padding: "6px 12px", borderRadius: "999px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.16)" }}>{v.chips.alt}</span>
            </div>
          </div>
          <div role="img" aria-label={"RVI " + v.rvi} style={{ flex: "0 0 auto", position: "relative", width: "150px", height: "150px", marginInline: "auto", borderRadius: "50%", background: "conic-gradient(#7ADBE7, #3FBFFF 25%, #1971E5 55%, #07DDB9 82%, rgba(255,255,255,0.08) 82% 100%)", boxShadow: "0 0 40px rgba(25,113,229,0.45)" }}>
            <div style={{ position: "absolute", inset: "13px", borderRadius: "50%", background: "radial-gradient(circle at 50% 35%, #1C3F86, #08115A 80%)", boxShadow: "inset 0 10px 24px rgba(0,0,0,0.6)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "42px", lineHeight: "1" }}>{v.rvi}</span>
              <span dir="ltr" style={{ fontSize: "14px", color: "#8FA6D0" }}>RVI</span>
            </div>
          </div>
        </section>
        <ol aria-label={t("مراحل الصفقة", "Deal stages")} style={{ listStyle: "none", margin: "0", padding: "16px 20px", borderRadius: "20px", background: "#FFFFFF", boxShadow: "0 10px 24px rgba(12,25,117,0.06)", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "10px" }}>
          {(v.steps || []).map((s: any, $index: number) => (<Fragment key={$index}>
            <li style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <span style={{ height: "8px", borderRadius: "999px", background: s.bar }} />
              <span style={{ fontSize: "16px", fontWeight: s.weight, color: s.color }}>{s.label}</span>
            </li>
          </Fragment>))}
        </ol>
        {v.error && <div role="alert" style={{ padding: "12px 16px", borderRadius: "14px", background: "#FDE8E4", color: "#A33A22", fontSize: "16px", fontWeight: "600" }}>{v.error}</div>}
        {v.note && <div style={{ padding: "14px 18px", borderRadius: "16px", background: "#FFFFFF", boxShadow: "0 10px 24px rgba(12,25,117,0.06)", fontSize: "17px", color: "#3D4F70" }}>{v.note}</div>}
        {v.at0 && (<>
          <section style={{ borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 22px 46px rgba(12,25,117,0.1)", padding: "26px", display: "flex", flexDirection: "column", gap: "14px" }}>
            <h2 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "21px", color: "#0C1975" }}>{t("أبدِ اهتمامك بهذه الفرصة", "Express interest in this opportunity")}</h2>
            <label htmlFor="op-msg" style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "16px", fontWeight: "600" }}>
              {t("رسالة قصيرة إلى المحطة (تصلها دون الكشف عن اسم شركتك)", "A short note to the plant (they receive it without your company name)")}
              <textarea id="op-msg" rows={3} style={{ fontFamily: "inherit", fontSize: "17px", lineHeight: "1.7", padding: "12px 14px", borderRadius: "14px", border: "1px solid #D2DDF3", background: "#FFFFFF", color: "#0A1640", resize: "vertical" }} value={v.msg} onChange={v.setMsg} placeholder={t("مثال: نحتاج مصدرًا ثابتًا، ونرغب في تجربة أولية لمدة ٣ أشهر", "For example: we need a steady source and would like a 3-month initial trial")} />
            </label>
            <button type="button" onClick={v.interest} disabled={v.busy} style={{ alignSelf: "flex-start", fontFamily: "inherit", fontSize: "18px", fontWeight: "700", height: "52px", padding: "0 30px", border: "0", borderRadius: "14px", background: "radial-gradient(circle at 30% 20%, #FFF3D1 0%, #E8B04B 45%, #C98F22 100%)", color: "#3D2A05", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.7), 0 12px 26px rgba(201,143,34,0.45)", cursor: "pointer" , opacity: v.busy ? 0.7 : 1 }}>{v.interestLabel}</button>
          </section>
        </>)}
        {v.at1 && (<>
          <section style={{ borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 22px 46px rgba(12,25,117,0.1)", padding: "28px", display: "flex", flexWrap: "wrap", gap: "22px", alignItems: "center" }}>
            <span style={{ flex: "0 0 auto", width: "80px", height: "80px", borderRadius: "50%", background: "conic-gradient(#3FBFFF 0 30%, #DCE6F7 30% 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ width: "64px", height: "64px", borderRadius: "50%", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1971E5" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
              </span>
            </span>
            <div style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <h2 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "22px", color: "#0C1975" }}>{t("وصل اهتمامك إلى المحطة", "Your interest reached the plant")}</h2>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.8", color: "#3D4F70" }}>{t("سنبلغك فور موافقة المحطة، ثم نرسل إليك اتفاقية السرية", "We will tell you as soon as the plant approves, then send you the NDA")}</p>
              <span style={{ fontSize: "15px", color: "#4A5B78" }}>{t("تتحدّث هذه الصفحة تلقائيًا، وسنرسل إليك بريدًا أيضًا", "This page updates on its own, and we will email you too")}</span>
            </div>
          </section>
        </>)}
        {v.at2 && (<>
          <section style={{ borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 22px 46px rgba(12,25,117,0.1)", padding: "26px", display: "flex", flexDirection: "column", gap: "14px" }}>
            <h2 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "21px", color: "#0C1975" }}>{t("اتفاقية السرية", "Non-disclosure agreement")}</h2>
            <div style={{ maxHeight: "150px", overflowY: "auto", padding: "16px", borderRadius: "16px", background: "#F3F7FD", fontSize: "16px", lineHeight: "1.9", color: "#3D4F70" }}>
              {t("يلتزم الطرفان بعدم الإفصاح عن هوية المحطة أو بيانات الرجيع لأي طرف ثالث، وعدم استخدامها إلا لغرض تقييم الشراكة، وتسري الاتفاقية لمدة سنتين من تاريخ التوقيع، وتكون Reject2Value وسيطًا وشاهدًا عليها [نص الاتفاقية النهائي يُراجع قانونيًا]", "Both parties agree not to disclose the plant's identity or brine data to any third party, and to use them only to evaluate the partnership. The agreement runs for two years from signing, with Reject2Value as intermediary and witness [final wording subject to legal review]")}
            </div>
            <label htmlFor="op-agree" style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "17px", cursor: "pointer" }}>
              <input id="op-agree" type="checkbox" checked={v.agree} onChange={v.toggle} style={{ width: "22px", height: "22px", accentColor: "#1971E5" }} />
              {t("قرأت الاتفاقية وأوافق عليها", "I have read and agree to the NDA")}
            </label>
            {v.agree && (<>
              <button type="button" onClick={v.sign} disabled={v.busy} style={{ alignSelf: "flex-start", fontFamily: "inherit", fontSize: "18px", fontWeight: "700", height: "52px", padding: "0 30px", border: "0", borderRadius: "14px", background: "#1971E5", color: "#FFFFFF", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.5), 0 12px 26px rgba(25,113,229,0.4)", cursor: "pointer" , opacity: v.busy ? 0.7 : 1 }}>{v.signLabel}</button>
            </>)}
            {v.notAgree && (<>
              <span style={{ fontSize: "16px", color: "#4A5B78" }}>{t("وافق على الاتفاقية لتفعيل زر التوقيع", "Agree to the NDA to enable signing")}</span>
            </>)}
          </section>
        </>)}
        {v.at3 && (<>
          <section style={{ borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 22px 46px rgba(12,25,117,0.1)", padding: "26px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "16px", color: "#0B8F6E" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#07DDB9", boxShadow: "0 0 8px #07DDB9" }} />
              {t("تم كشف الهوية", "Identities shared")}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "14px" }}>
              <div style={{ padding: "18px", borderRadius: "18px", background: "#F3F7FD", display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "15px", color: "#4A5B78" }}>{t("المحطة", "Plant")}</span>
                <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "19px", color: "#0C1975" }}>{v.cp.org}</span>
                <span style={{ fontSize: "16px", color: "#3D4F70" }}>{v.cp.person}</span>
                <span dir="ltr" style={{ fontSize: "15px", color: "#3D4F70", textAlign: t("right", "left") }}>{v.cp.contact}</span>
              </div>
              <div style={{ padding: "18px", borderRadius: "18px", background: "linear-gradient(160deg, #FFF8E6, #FDEBC2)", display: "flex", flexDirection: "column", gap: "4px", color: "#3D2A05" }}>
                <span style={{ fontSize: "15px", color: "#8A6316" }}>{t("شروط مبدئية", "Initial terms")}</span>
                <span style={{ fontSize: "17px" }}>{v.terms}</span>
                <span style={{ fontSize: "17px" }}>{t("السعر: [يُتفق عليه]", "Price: [to be agreed]")}</span>
                <span style={{ fontSize: "15px", color: "#8A6316" }}>{t("عمولة Reject2Value: من 1 إلى 5٪ حسب قيمة الصفقة · تُدفع عند توقيع العقد", "Reject2Value fee: 1–5% depending on deal value · paid when the contract is signed")}</span>
              </div>
            </div>
            <button type="button" onClick={v.deal} disabled={v.busy || v.confirmed} style={{ alignSelf: "flex-start", fontFamily: "inherit", fontSize: "18px", fontWeight: "700", height: "54px", padding: "0 30px", border: "0", borderRadius: "14px", background: "radial-gradient(circle at 30% 20%, #FFF3D1 0%, #E8B04B 45%, #C98F22 100%)", color: "#3D2A05", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.7), 0 12px 26px rgba(201,143,34,0.45)", cursor: "pointer" , opacity: v.busy || v.confirmed ? 0.7 : 1 }}>{v.dealLabel}</button>
          </section>
        </>)}
        {v.at4 && (<>
          <section style={{ borderRadius: "18px", background: "linear-gradient(160deg, #FFF8E6 0%, #FDEBC2 100%)", boxShadow: "inset 0 1px 0 #FFFFFF, 0 26px 54px rgba(201,143,34,0.25)", padding: "36px", display: "flex", flexDirection: "column", alignItems: "center", gap: "14px", textAlign: "center", color: "#3D2A05" }}>
            <span style={{ width: "96px", height: "96px", borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #FFF3D1, #E8B04B 60%, #B57F1E)", boxShadow: "0 0 40px rgba(232,176,75,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg aria-hidden="true" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#3D2A05" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
            </span>
            <h2 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "32px" }}>{t("تم اعتماد الصفقة", "Deal confirmed")}</h2>
            <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.8", maxWidth: "520px", color: "#6E4E0E" }}>{t("يتابع فريق Reject2Value معكم العقد وأول عملية تسليم", "The Reject2Value team will follow up with you on the contract and first delivery")}</p>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>
              <Link href="/market" style={{ display: "inline-flex", alignItems: "center", height: "50px", padding: "0 24px", borderRadius: "14px", background: "radial-gradient(circle at 30% 20%, #1C3F86, #0C1975)", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", fontSize: "17px" }}>{t("فرص أخرى", "Other opportunities")}</Link>
              
            </div>
          </section>
        </>)}
        <section className="fx" aria-label={t("لماذا هذه الفرصة موثوقة", "Why you can trust this opportunity")}>
          <h2 className="fx-h">{t("لماذا هذه الفرصة موثوقة", "Why you can trust this opportunity")}</h2>
          <p className="fx-sub">
            {t("مرّت الفرصة بأربع مراحل تحقق قبل وصولها إليك", "This opportunity passed four verification stages before reaching you")}
          </p>
          <div className="fx-track">
            <div className="run" />
            <div className="fx-node">
              <span className="fx-dot">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20v-8M8 8a6 6 0 0 1 8 0M5 5a10 10 0 0 1 14 0" />
                  <circle cx="12" cy="12" r="1.5" />
                </svg>
              </span>
              <b>{t("قراءات الحساس", "Sensor readings")}</b>
              <span>{v.fx.days}</span>
            </div>
            <div className="fx-node">
              <span className="fx-dot">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" /></svg>
              </span>
              <b>{t("تحليل مخبري", "Lab analysis")}</b>
              <span>{v.fx.diff}</span>
            </div>
            <div className="fx-node">
              <span className="fx-dot">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>
              </span>
              <b>{t("مؤشر RVI", "RVI score")}</b>
              <span>{v.fx.rvi}</span>
            </div>
            <div className="fx-node">
              <span className="fx-dot">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
              </span>
              <b>{t("اعتماد الفريق", "Team approval")}</b>
              <span>{t("نشر دون الاسم", "Published without the name")}</span>
            </div>
          </div>
          <div className="fx-grid">
            <div className="fx-tile">
              <span>{t("نسبة الاسترداد المثبتة", "Proven recovery rate")}</span>
              <b>
                <span className="fx-cnt" style={{ "--n": String(v.fx.rec), font: "inherit", color: "inherit" } as React.CSSProperties} />
                {t("٪", "%")}
              </b>
              <div className="fx-bar"><i style={{ width: v.fx.rec + "%" }} /></div>
            </div>
            <div className="fx-tile">
              <span>{t("ثبات التدفق", "Flow stability")}</span>
              <b>
                <span className="fx-cnt" style={{ "--n": String(v.fx.flow), font: "inherit", color: "inherit" } as React.CSSProperties} />
                {t("٪", "%")}
              </b>
              <div className="fx-bar"><i style={{ width: v.fx.flow + "%" }} /></div>
            </div>
            <div className="fx-tile">
              <span>{t("موثوقية البيانات", "Data reliability")}</span>
              <b>
                <span className="fx-cnt" style={{ "--n": String(v.fx.rel), font: "inherit", color: "inherit" } as React.CSSProperties} />
                /100
              </b>
              <div className="fx-bar"><i style={{ width: v.fx.rel + "%" }} /></div>
            </div>
          </div>
        </section>
      </main>
      {v.tip && (<>
        <div role="dialog" aria-label={t("جولة سريعة", "Quick tour")} style={{ position: "fixed", right: "max(20px, env(safe-area-inset-right, 0px))", bottom: "calc(20px + env(safe-area-inset-bottom, 0px))", zIndex: "60", width: "min(360px, calc(100vw - 40px))", boxSizing: "border-box", padding: "18px", borderRadius: "18px", background: "radial-gradient(circle at 20% 20%, #1C3F86, #0C1975 75%)", color: "#FFFFFF", boxShadow: "0 0 0 3px rgba(63,191,255,0.35), 0 24px 50px rgba(12,25,117,0.45)", display: "flex", flexDirection: "column", gap: "10px" }}>
          <span style={{ fontSize: "14px", color: "#7ADBE7", fontWeight: "700" }}>{t("جولة سريعة", "Quick tour")}</span>
          <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px" }}>{t("من الاهتمام إلى الصفقة", "From interest to deal")}</span>
          <span style={{ fontSize: "16px", lineHeight: "1.75", color: "#D6E2F5" }}>
            {t("أرسل اهتمامك، وتظهر هوية المحطة بعد موافقتها وتوقيع اتفاقية السرية", "Send your interest. The plant's identity is revealed once it approves and the NDA is signed")}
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
