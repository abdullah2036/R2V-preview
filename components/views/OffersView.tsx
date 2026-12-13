/* Offers screen: markup and scoped styles; values come from the screen container. */
/* eslint-disable */
import { SignOut } from '@/components/ui/SignOut';
import Link from 'next/link';
import { Fragment } from 'react';
import { LangToggle, useLang } from '@/components/ui/lang';

export const offersCss = ".pg-offers{margin:0}\n.pg-offers a{color:#1971E5}.pg-offers a:hover{color:#0C1975}\n@media (max-width: 760px){.pg-offers .rv-nav{flex-direction:row !important;flex-wrap:nowrap !important;overflow-x:auto;align-items:center !important;padding:10px 12px !important;gap:6px !important}.pg-offers .rv-nav>a{flex:0 0 auto;height:42px !important;white-space:nowrap}.pg-offers .rv-logo{padding:0 6px !important;flex:0 0 auto}.pg-offers .rv-logo>span{display:none}.pg-offers .rv-user{display:none !important}}\n/* SWA style motion */\n@keyframes rvIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}\n.pg-offers main>*{animation:rvIn .55s cubic-bezier(.2,.7,.2,1) both}\n.pg-offers main>*:nth-child(2){animation-delay:.07s}.pg-offers main>*:nth-child(3){animation-delay:.14s}.pg-offers main>*:nth-child(4){animation-delay:.21s}.pg-offers main>*:nth-child(5){animation-delay:.28s}.pg-offers main>*:nth-child(n+6){animation-delay:.34s}\n.pg-offers article,.pg-offers .rv-step{transition:transform .2s ease,box-shadow .2s ease}\n.pg-offers article:hover{transform:translateY(-3px);box-shadow:0 18px 36px rgba(12,25,117,.12) !important}\n.pg-offers button{transition:filter .15s ease,transform .15s ease}.pg-offers button:hover{filter:brightness(1.06)}.pg-offers button:active{transform:scale(.98)}\n@media (prefers-reduced-motion:reduce){.pg-offers main>*{animation:none}.pg-offers article,.pg-offers .rv-step,.pg-offers button{transition:none}}\n/* fill motion */\n.pg-offers .fx{background:#fff;border:1px solid #D2DDF3;border-radius:16px;padding:24px;display:flex;flex-direction:column;gap:18px}\n.pg-offers .fx-h{margin:0;display:flex;align-items:center;gap:10px;font-size:20px;font-weight:700;color:#0A1640}\n.pg-offers .fx-h::before{content:\"\";width:5px;height:24px;border-radius:3px;background:linear-gradient(180deg,#1971E5,#07DDB9)}\n.pg-offers .fx-sub{margin:0;font-size:16px;color:#4A5B78;line-height:1.8}\n.pg-offers .fx-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px}\n.pg-offers .fx-tile{border-radius:14px;background:#F3F7FD;padding:16px;display:flex;flex-direction:column;gap:8px}\n.pg-offers .fx-tile span{font-size:15px;color:#4A5B78}\n.pg-offers .fx-tile b{font-family:'Alexandria',sans-serif;font-size:30px;color:#0C1975}\n.pg-offers .fx-bar{height:6px;border-radius:999px;background:#DCE6F7;overflow:hidden}\n.pg-offers .fx-bar i{display:block;height:100%;border-radius:999px;background:linear-gradient(270deg,#3FBFFF,#07DDB9);transform-origin:right;animation:fxGrow 1.4s cubic-bezier(.2,.7,.2,1) both .3s}\n@keyframes fxGrow{from{transform:scaleX(0)}}\n@property --n{syntax:'<integer>';inherits:false;initial-value:0}\n.pg-offers .fx-cnt{animation:fxCount 1.6s cubic-bezier(.2,.7,.2,1) both .2s;counter-reset:n var(--n)}\n.pg-offers .fx-cnt::after{content:counter(n)}\n@keyframes fxCount{from{--n:0}}\n.pg-offers .fx-track{position:relative;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding-top:6px}\n.pg-offers .fx-track::before{content:\"\";position:absolute;top:27px;right:28px;left:28px;height:3px;border-radius:3px;background:#DCE6F7}\n.pg-offers .fx-track .run{position:absolute;top:27px;right:28px;left:28px;height:3px;border-radius:3px;background:linear-gradient(270deg,#3FBFFF,#07DDB9);transform-origin:right;animation:fxRun 5s ease-in-out infinite}\n@keyframes fxRun{0%{transform:scaleX(0)}55%,85%{transform:scaleX(1)}100%{transform:scaleX(1);opacity:0}}\n.pg-offers .fx-node{position:relative;z-index:1;flex:1 1 0;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;font-size:15px;color:#4A5B78}\n.pg-offers .fx-node b{font-size:16px;color:#0A1640}\n.pg-offers .fx-dot{width:44px;height:44px;border-radius:50%;background:#fff;border:2px solid #D2DDF3;display:grid;place-items:center;color:#1971E5;animation:fxLit 5s ease-in-out infinite}\n.pg-offers .fx-node:nth-child(3) .fx-dot{animation-delay:.7s}.pg-offers .fx-node:nth-child(4) .fx-dot{animation-delay:1.4s}.pg-offers .fx-node:nth-child(5) .fx-dot{animation-delay:2.1s}.pg-offers .fx-node:nth-child(6) .fx-dot{animation-delay:2.8s}\n@keyframes fxLit{0%,8%{background:#fff;border-color:#D2DDF3;color:#1971E5;box-shadow:none}18%,85%{background:#1971E5;border-color:#1971E5;color:#fff;box-shadow:0 0 0 6px rgba(25,113,229,.15)}100%{background:#fff;border-color:#D2DDF3;color:#1971E5}}\n.pg-offers .fx-drop{position:absolute;top:14px;right:22px;width:22px;height:28px;animation:fxDrop 6s cubic-bezier(.45,0,.55,1) infinite;z-index:2;filter:drop-shadow(0 4px 6px rgba(12,25,117,.3))}\n@keyframes fxDrop{0%{right:22px;opacity:0}6%{opacity:1}88%{right:calc(100% - 44px);opacity:1}100%{right:calc(100% - 44px);opacity:0}}\n.pg-offers .fx-wave{position:relative;height:120px;overflow:hidden;border-radius:12px;background:linear-gradient(180deg,#F3F7FD,#fff)}\n.pg-offers .fx-wave svg{position:absolute;top:0;right:0;width:200%;height:100%;animation:fxWave 9s linear infinite}\n.pg-offers .fx-wave svg.b{animation-duration:13s;opacity:.7}\n@keyframes fxWave{to{transform:translateX(50%)}}\n.pg-offers .fx-live{display:flex;align-items:center;gap:8px;font-size:15px;color:#0B8F6E}\n.pg-offers .fx-live::before{content:\"\";width:8px;height:8px;border-radius:50%;background:#07DDB9;animation:fxPulse 1.6s infinite}\n@keyframes fxPulse{0%{box-shadow:0 0 0 0 rgba(7,221,185,.6)}100%{box-shadow:0 0 0 10px rgba(7,221,185,0)}}\n.pg-offers .fx-scan{position:relative;height:96px;border-radius:12px;background:#F3F7FD;overflow:hidden;display:flex;flex-direction:column;gap:9px;padding:14px}\n.pg-offers .fx-scan i{display:block;height:9px;border-radius:5px;background:#DCE6F7}\n.pg-offers .fx-scan::after{content:\"\";position:absolute;right:0;left:0;top:0;height:26px;background:linear-gradient(180deg,rgba(63,191,255,0),rgba(63,191,255,.35),rgba(63,191,255,0));animation:fxScan 2.6s ease-in-out infinite}\n@keyframes fxScan{0%{transform:translateY(-26px)}100%{transform:translateY(96px)}}\n.pg-offers .fx-chips{height:96px;border-radius:12px;background:#F3F7FD;display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:14px;align-content:center}\n.pg-offers .fx-chips span{height:24px;border-radius:999px;background:#fff;border:1px solid #D2DDF3;font-size:14px;display:grid;place-items:center;color:#1766CE;animation:fxSwap 3.2s ease-in-out infinite}\n.pg-offers .fx-chips span:nth-child(even){animation-delay:.4s}\n@keyframes fxSwap{0%,30%{transform:none;background:#fff}45%,80%{transform:translateY(-3px);background:#DFF9F3;border-color:#07DDB9;color:#0B8F6E}100%{transform:none}}\n.pg-offers .fx-ring{height:96px;display:grid;place-items:center}\n.pg-offers .fx-ring div{width:84px;height:84px;border-radius:50%;background:conic-gradient(#3FBFFF calc(var(--p)*1%),#DCE6F7 0);display:grid;place-items:center;animation:fxRing 3s cubic-bezier(.2,.7,.2,1) infinite}\n.pg-offers .fx-ring div::after{content:\"82\";width:64px;height:64px;border-radius:50%;background:#fff;display:grid;place-items:center;font-family:'Alexandria',sans-serif;font-weight:800;font-size:22px;color:#0C1975}\n@property --p{syntax:'<number>';inherits:false;initial-value:0}\n@keyframes fxRing{0%{--p:0}60%,100%{--p:82}}\n.pg-offers .fx-orb{position:absolute;border-radius:50%;pointer-events:none}\n@keyframes fxSpin{to{transform:rotate(360deg)}}\n@keyframes fxFloat{50%{transform:translateY(-14px)}}\n@media (prefers-reduced-motion:reduce){.pg-offers .fx *,.pg-offers .fx-orb,.pg-offers .fx-cnt,.pg-offers .fx-bar i{animation:none !important}}\n/* ltr */\n@keyframes fxDrop-ltr{0%{left:22px;right:auto;opacity:0}6%{opacity:1}88%{left:calc(100% - 44px);right:auto;opacity:1}100%{left:calc(100% - 44px);right:auto;opacity:0}}\n@keyframes fxWave-ltr{to{transform:translateX(-50%)}}\nhtml[dir=ltr] .pg-offers main>*{animation:rvIn .55s cubic-bezier(.2,.7,.2,1) both}\n@media (prefers-reduced-motion:reduce){html[dir=ltr] .pg-offers main>*{animation:none}}\nhtml[dir=ltr] .pg-offers .fx{background:#fff}\nhtml[dir=ltr] .pg-offers .fx-h::before{background:linear-gradient(180deg,#1971E5,#07DDB9)}\nhtml[dir=ltr] .pg-offers .fx-tile{background:#F3F7FD}\nhtml[dir=ltr] .pg-offers .fx-bar{background:#DCE6F7}\nhtml[dir=ltr] .pg-offers .fx-bar i{background:linear-gradient(90deg,#3FBFFF,#07DDB9);transform-origin:left;animation:fxGrow 1.4s cubic-bezier(.2,.7,.2,1) both .3s}\nhtml[dir=ltr] .pg-offers .fx-cnt{animation:fxCount 1.6s cubic-bezier(.2,.7,.2,1) both .2s}\nhtml[dir=ltr] .pg-offers .fx-track::before{left:28px;right:28px;background:#DCE6F7}\nhtml[dir=ltr] .pg-offers .fx-track .run{left:28px;right:28px;background:linear-gradient(90deg,#3FBFFF,#07DDB9);transform-origin:left;animation:fxRun 5s ease-in-out infinite}\nhtml[dir=ltr] .pg-offers .fx-dot{background:#fff;animation:fxLit 5s ease-in-out infinite}\nhtml[dir=ltr] .pg-offers .fx-drop{left:22px;right:auto;animation:fxDrop-ltr 6s cubic-bezier(.45,0,.55,1) infinite}\nhtml[dir=ltr] .pg-offers .fx-wave{background:linear-gradient(180deg,#F3F7FD,#fff)}\nhtml[dir=ltr] .pg-offers .fx-wave svg{left:0;right:auto;animation:fxWave-ltr 9s linear infinite}\nhtml[dir=ltr] .pg-offers .fx-live::before{background:#07DDB9;animation:fxPulse 1.6s infinite}\nhtml[dir=ltr] .pg-offers .fx-scan{background:#F3F7FD}\nhtml[dir=ltr] .pg-offers .fx-scan i{background:#DCE6F7}\nhtml[dir=ltr] .pg-offers .fx-scan::after{left:0;right:0;background:linear-gradient(180deg,rgba(63,191,255,0),rgba(63,191,255,.35),rgba(63,191,255,0));animation:fxScan 2.6s ease-in-out infinite}\nhtml[dir=ltr] .pg-offers .fx-chips{background:#F3F7FD}\nhtml[dir=ltr] .pg-offers .fx-chips span{background:#fff;animation:fxSwap 3.2s ease-in-out infinite}\nhtml[dir=ltr] .pg-offers .fx-ring div{background:conic-gradient(#3FBFFF calc(var(--p)*1%),#DCE6F7 0);animation:fxRing 3s cubic-bezier(.2,.7,.2,1) infinite}\nhtml[dir=ltr] .pg-offers .fx-ring div::after{background:#fff}\n@media (prefers-reduced-motion:reduce){html[dir=ltr] .pg-offers .fx *,html[dir=ltr] .pg-offers .fx-orb,html[dir=ltr] .pg-offers .fx-cnt,html[dir=ltr] .pg-offers .fx-bar i{animation:none !important}}";

export function OffersView({ v }: { v: any }) {
  const { t, dir } = useLang();
  return (
    <>
      {offersCss && <style href="pg-offers" precedence="medium">{offersCss}</style>}
      <div className="pg-offers" dir={dir} style={{ display: "flex", flexWrap: "wrap", minHeight: "1150px", background: "#F3F7FD", color: "#0A1640", fontFamily: "'IBM Plex Sans Arabic', 'Segoe UI', Tahoma, sans-serif", fontVariantNumeric: "tabular-nums" }}>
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
        <Link href="/owner" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px" }}><span style={{ width: "8px" }} />{t("نتائج التحليل", "Analysis results")}</Link>
        <Link href="/upload" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px" }}><span style={{ width: "8px" }} />{t("عيّنة جديدة", "New sample")}</Link>
        <Link href="/offers" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.18)", color: "#FFFFFF", textDecoration: "none", fontSize: "17px", fontWeight: "600" }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#07DDB9", boxShadow: "0 0 8px #07DDB9" }} />
          {t("العروض", "Offers")}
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
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <span style={{ fontSize: "16px", color: "#4A5B78" }}>{v.oppLine}{v.oppCode && <span dir="ltr">{" " + v.oppCode}</span>}{v.oppCode ? t(" · منشورة بدون اسم محطتك", " · published without your plant name") : ""}</span>
          {(v.others || []).length > 0 && <span style={{ display: "flex", gap: "8px", flexWrap: "wrap", fontSize: "15px" }}>{v.others.map((x: any) => <Link key={x.code} href={x.href} style={{ padding: "3px 10px", borderRadius: "999px", background: x.active ? "#0C1975" : "#FFFFFF", color: x.active ? "#FFFFFF" : "#0C1975", textDecoration: "none", boxShadow: "0 4px 10px rgba(12,25,117,0.06)" }}><span dir="ltr">{x.code}</span></Link>)}</span>}
          <h1 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "30px", color: "#0C1975" }}>{t("العروض على فرصك", "Offers on your opportunities")}</h1>
        </div>
        <ol aria-label={t("مراحل الصفقة", "Deal stages")} style={{ listStyle: "none", margin: "0", padding: "16px 20px", borderRadius: "20px", background: "#FFFFFF", boxShadow: "0 10px 24px rgba(12,25,117,0.06)", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "10px" }}>
          {(v.steps || []).map((s: any, $index: number) => (<Fragment key={$index}>
            <li style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <span style={{ height: "8px", borderRadius: "999px", background: s.bar }} />
              <span style={{ fontSize: "16px", fontWeight: s.weight, color: s.color }}>{s.label}</span>
            </li>
          </Fragment>))}
        </ol>
        {v.pending.length > 0 && (<>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "20px" }}>
            {v.pending.map((x: any, i: number) => (
              <article key={x.id} style={{ borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 1px 2px rgba(12,25,117,0.06), 0 22px 46px rgba(12,25,117,0.1)", padding: "26px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span style={{ width: "48px", height: "48px", borderRadius: "14px", background: i % 2 ? "linear-gradient(160deg, #4FE3C8, #07DDB9)" : "linear-gradient(160deg, #7ADBE7, #3FBFFF)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "800", color: "#0C1975" }}>{t("ش", "C")}</span>
                    <span style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontWeight: "700", fontSize: "19px" }}>{x.kind}</span>
                      <span style={{ fontSize: "15px", color: "#4A5B78" }}>{t("موثّقة لدى Reject2Value", "Verified by Reject2Value")}</span>
                    </span>
                  </span>
                  {x.score > 0 && <span style={x.score >= 90 ? { fontSize: "14px", fontWeight: "700", padding: "4px 10px", borderRadius: "999px", background: "linear-gradient(180deg, #FFE7A8, #E8B04B)", color: "#3D2A05" } : { fontSize: "14px", fontWeight: "700", padding: "4px 10px", borderRadius: "999px", background: "#DFF9F3", color: "#0B8F6E" }}>{t("تطابق ", "Match ") + x.score + t("٪", "%")}</span>}
                </div>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.8", color: "#3D4F70" }}>{x.message}</p>
                <div style={{ display: "flex", gap: "10px", marginTop: "auto" }}>
                  <button type="button" onClick={x.approve} disabled={v.busy} style={{ flex: "1 1 auto", fontFamily: "inherit", fontSize: "17px", fontWeight: "700", height: "50px", border: "0", borderRadius: "14px", background: "#1971E5", color: "#FFFFFF", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.5), 0 10px 22px rgba(25,113,229,0.35)", cursor: "pointer" }}>{t("وافق وأرسل اتفاقية السرية", "Approve and send the NDA")}</button>
                  <button type="button" onClick={x.decline} disabled={v.busy} style={{ fontFamily: "inherit", fontSize: "17px", height: "50px", padding: "0 18px", border: "0", borderRadius: "14px", background: "#F3F7FD", color: "#0C1975", cursor: "pointer" }}>{t("اعتذر", "Decline")}</button>
                </div>
              </article>
            ))}
          </div>
        </>)}
        {v.approved.map((x: any) => (<Fragment key={x.id}>
          <section style={{ borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 22px 46px rgba(12,25,117,0.1)", padding: "32px", display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center" }}>
            <span style={{ flex: "0 0 auto", width: "96px", height: "96px", borderRadius: "18px", background: "radial-gradient(circle at 30% 25%, #1C3F86, #0C1975)", boxShadow: "0 16px 30px rgba(12,25,117,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg aria-hidden="true" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#FFD27A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
            </span>
            <div style={{ flex: "1 1 360px", minWidth: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
              <h2 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "26px", color: "#0C1975" }}>{t("أرسلنا اتفاقية السرية للشركة", "We sent the NDA to the company")}</h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.8", color: "#3D4F70" }}>{t("هويتك لا تزال مخفية، وفور توقيع الشركة نكشف بيانات الطرفين لبعضهما ويبدأ التفاوض", "Your identity is still hidden. Once the company signs, we share each side's details with the other and negotiation begins")}</p>
              <span style={{ fontSize: "15px", color: "#4A5B78" }}>{x.when}</span>
            </div>
          </section>
        </Fragment>))}
        {v.revealed.map((x: any) => (<Fragment key={x.id}>
          <section style={{ borderRadius: "18px", background: "radial-gradient(circle at 15% 30%, #1C3F86 0%, #15307E 35%, #0C1975 65%, #08115A 100%)", color: "#FFFFFF", boxShadow: "0 26px 54px rgba(12,25,117,0.3)", padding: "30px", display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "16px", color: "#7FF0DC" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#07DDB9", boxShadow: "0 0 8px #07DDB9" }} />
              {t("تم توقيع اتفاقية السرية · تم كشف الهوية", "NDA signed · identities shared")}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
              <div style={{ padding: "18px", borderRadius: "20px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.16)", display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "15px", color: "#8FA6D0" }}>{t("الشريك", "Partner")}</span>
                <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px" }}>{x.org}</span>
                <span style={{ fontSize: "16px", color: "#B8CBEB" }}>{x.person}</span>
                <span dir="ltr" style={{ fontSize: "15px", color: "#B8CBEB", textAlign: t("right", "left") }}>{x.contact}</span>
              </div>
              <div style={{ padding: "18px", borderRadius: "20px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.16)", display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "15px", color: "#8FA6D0" }}>{t("شروط مقترحة", "Proposed terms")}</span>
                <span style={{ fontSize: "17px" }}>{x.terms}</span>
                <span style={{ fontSize: "17px", color: "#FFD27A" }}>{t("السعر: [يُتفق عليه بين الطرفين]", "Price: [agreed between both parties]")}</span>
                <span style={{ fontSize: "16px", color: "#D6E2F5" }}>{t("عمولة Reject2Value: من 1 إلى 5٪ حسب قيمة الصفقة · يدفعها الشريك عند توقيع العقد", "Reject2Value fee: 1–5% depending on deal value · paid by the partner when the contract is signed")}</span>
              </div>
            </div>
            <button type="button" onClick={x.confirm} disabled={v.busy || x.confirmed} style={{ alignSelf: "flex-start", fontFamily: "inherit", fontSize: "18px", fontWeight: "700", height: "54px", padding: "0 30px", border: "0", borderRadius: "14px", background: "radial-gradient(circle at 30% 20%, #FFF3D1 0%, #E8B04B 45%, #C98F22 100%)", color: "#3D2A05", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.7), 0 12px 26px rgba(201,143,34,0.45)", cursor: "pointer" , opacity: x.confirmed ? 0.7 : 1 }}>{x.dealLabel}</button>
          </section>
        </Fragment>))}
        {v.deals.map((x: any) => (<Fragment key={x.id}>
          <section style={{ borderRadius: "18px", background: "linear-gradient(160deg, #FFF8E6 0%, #FDEBC2 100%)", boxShadow: "inset 0 1px 0 #FFFFFF, 0 26px 54px rgba(201,143,34,0.25)", padding: "36px", display: "flex", flexDirection: "column", alignItems: "center", gap: "14px", textAlign: "center", color: "#3D2A05" }}>
            <span style={{ width: "96px", height: "96px", borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #FFF3D1, #E8B04B 60%, #B57F1E)", boxShadow: "0 0 40px rgba(232,176,75,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg aria-hidden="true" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#3D2A05" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
            </span>
            <h2 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "32px" }}>{t("تمت الصفقة", "Deal closed")}</h2>
            <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.8", maxWidth: "520px", color: "#6E4E0E" }}>{x.doneText}</p>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>
              <Link href="/owner" style={{ display: "inline-flex", alignItems: "center", height: "50px", padding: "0 24px", borderRadius: "14px", background: "radial-gradient(circle at 30% 20%, #1C3F86, #0C1975)", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", fontSize: "17px" }}>{t("العودة إلى النتائج", "Back to results")}</Link>
              
            </div>
          </section>
        </Fragment>))}
        {v.empty && <div style={{ borderRadius: "18px", background: "#FFFFFF", boxShadow: "0 10px 24px rgba(12,25,117,0.06)", padding: "28px", fontSize: "17px", lineHeight: "1.8", color: "#3D4F70" }}>{v.empty}</div>}
        {v.error && <div role="alert" style={{ padding: "12px 16px", borderRadius: "14px", background: "#FDE8E4", color: "#A33A22", fontSize: "16px", fontWeight: "600" }}>{v.error}</div>}
        <section className="fx" aria-label={t("أداء فرصتك", "Your opportunity's performance")}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
            <h2 className="fx-h">{t("أداء فرصتك منذ النشر", "How your opportunity has done since publishing")}</h2>
            <span className="fx-live">{t("تُحدَّث لحظيًا", "Live")}</span>
          </div>
          <div className="fx-grid">
            <div className="fx-tile">
              <span>{t("مشاهدات الشركات", "Company views")}</span>
              <b>
                <span className="fx-cnt" style={{ "--n": String(v.perf.views), font: "inherit", color: "inherit" } as React.CSSProperties} />
              </b>
              <div className="fx-bar"><i style={{ width: v.perf.wViews }} /></div>
            </div>
            <div className="fx-tile">
              <span>{t("جهات مهتمة", "Interested parties")}</span>
              <b>
                <span className="fx-cnt" style={{ "--n": String(v.perf.interested), font: "inherit", color: "inherit" } as React.CSSProperties} />
              </b>
              <div className="fx-bar"><i style={{ width: v.perf.wInterested }} /></div>
            </div>
            <div className="fx-tile">
              <span>{t("أعلى نسبة تطابق", "Best match")}</span>
              <b>
                <span className="fx-cnt" style={{ "--n": String(v.perf.best), font: "inherit", color: "inherit" } as React.CSSProperties} />
                {t("٪", "%")}
              </b>
              <div className="fx-bar"><i style={{ width: v.perf.wBest }} /></div>
            </div>
            <div className="fx-tile">
              <span>{t("أيام منذ النشر", "Days since publishing")}</span>
              <b>
                <span className="fx-cnt" style={{ "--n": String(v.perf.days), font: "inherit", color: "inherit" } as React.CSSProperties} />
              </b>
              <div className="fx-bar"><i style={{ width: v.perf.wDays }} /></div>
            </div>
          </div>
          <div className="fx-track">
            <div className="run" />
            <svg className="fx-drop" aria-hidden="true" viewBox="0 0 64 80">
              <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvBase)" />
              <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvGloss)" />
            </svg>
            <div className="fx-node">
              <span className="fx-dot">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11z" /></svg>
              </span>
              <b>{t("محطتك", "Your plant")}</b>
              <span>{t("الاسم مخفي", "Name hidden")}</span>
            </div>
            <div className="fx-node">
              <span className="fx-dot">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" /></svg>
              </span>
              <b>{t("التحقق", "Verification")}</b>
              <span>{t("نتائج المختبر", "Lab results")}</span>
            </div>
            <div className="fx-node">
              <span className="fx-dot">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>
              </span>
              <b>{t("النشر", "Publishing")}</b>
              <span>{t("بطاقة فرصة", "Opportunity card")}</span>
            </div>
            <div className="fx-node">
              <span className="fx-dot">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="8" r="3" />
                  <path d="M3 20c0-3 3-5 6-5s6 2 6 5M16 11a3 3 0 1 0 0-6M21 20c0-2-1.5-4-4-4.6" />
                </svg>
              </span>
              <b>{t("الشركات", "Companies")}</b>
              <span>{t("مطابقة ذكية", "Smart matching")}</span>
            </div>
            <div className="fx-node">
              <span className="fx-dot">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
              </span>
              <b>{t("السرية", "Confidentiality")}</b>
              <span>{t("بموافقتك فقط", "Only with your approval")}</span>
            </div>
          </div>
        </section>
      </main>
    </div>
    </>
  );
}
