/* Partner screen: markup and scoped styles; values come from the screen container. */
/* eslint-disable */
import { SignOut } from '@/components/ui/SignOut';
import { Soon } from '@/components/ui/Soon';
import Link from 'next/link';
import { Fragment } from 'react';
import { LangToggle, useLang } from '@/components/ui/lang';

export const marketCss = ".pg-market{margin:0}\n.pg-market a{color:#1971E5}.pg-market a:hover{color:#0C1975}\n@media (max-width: 760px){.pg-market .rv-nav{flex-direction:row !important;flex-wrap:nowrap !important;overflow-x:auto;align-items:center !important;padding:10px 12px !important;gap:6px !important}.pg-market .rv-nav>a{flex:0 0 auto;height:42px !important;white-space:nowrap}.pg-market .rv-logo{padding:0 6px !important;flex:0 0 auto}.pg-market .rv-logo>span{display:none}.pg-market .rv-user{display:none !important}}\n/* SWA style motion */\n@keyframes rvIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}\n.pg-market main>*{animation:rvIn .55s cubic-bezier(.2,.7,.2,1) both}\n.pg-market main>*:nth-child(2){animation-delay:.07s}.pg-market main>*:nth-child(3){animation-delay:.14s}.pg-market main>*:nth-child(4){animation-delay:.21s}.pg-market main>*:nth-child(5){animation-delay:.28s}.pg-market main>*:nth-child(n+6){animation-delay:.34s}\n.pg-market article,.pg-market .rv-step{transition:transform .2s ease,box-shadow .2s ease}\n.pg-market article:hover{transform:translateY(-3px);box-shadow:0 18px 36px rgba(12,25,117,.12) !important}\n.pg-market button{transition:filter .15s ease,transform .15s ease}.pg-market button:hover{filter:brightness(1.06)}.pg-market button:active{transform:scale(.98)}\n@media (prefers-reduced-motion:reduce){.pg-market main>*{animation:none}.pg-market article,.pg-market .rv-step,.pg-market button{transition:none}}";

export function PartnerView({ v }: { v: any }) {
  const { t, dir } = useLang();
  return (
    <>
      {marketCss && <style href="pg-market" precedence="medium">{marketCss}</style>}
      <div className="pg-market" dir={dir} style={{ display: "flex", flexWrap: "wrap", minHeight: "1400px", background: "#F3F7FD", color: "#0A1640", fontFamily: "'IBM Plex Sans Arabic', 'Segoe UI', Tahoma, sans-serif", fontVariantNumeric: "tabular-nums" }}>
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
        <a href="#" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.18)", color: "#FFFFFF", textDecoration: "none", fontSize: "17px", fontWeight: "600" }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#07DDB9", boxShadow: "0 0 8px #07DDB9" }} />
          {t("سوق الفرص", "Marketplace")}
        </a>
        <Link href="/market#interests" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px" }}>
          <span style={{ width: "8px" }} />
          <span style={{ flex: "1 1 auto" }}>{t("اهتماماتي", "My interests")}</span>
          {v.myCount > 0 && <span style={{ fontSize: "14px", fontWeight: "700", padding: "2px 9px", borderRadius: "999px", background: "linear-gradient(180deg, #FFE7A8, #E8B04B)", color: "#3D2A05" }}>{v.myCount}</span>}</Link>
        <span aria-disabled="true" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px", cursor: "default", opacity: 0.8 }}><span style={{ width: "8px" }} />{t("اتفاقيات السرية", "NDAs")}<Soon /></span>
        <span aria-disabled="true" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px", cursor: "default", opacity: 0.8 }}><span style={{ width: "8px" }} />{t("صفقاتي", "My deals")}<Soon /></span>
        <span aria-disabled="true" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px", cursor: "default", opacity: 0.8 }}><span style={{ width: "8px" }} />{t("تقارير السوق", "Market reports")}<Soon /></span>
        <div className="rv-user" style={{ marginTop: "auto", padding: "14px", borderRadius: "16px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ width: "42px", height: "42px", borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #FFF3D1, #E8B04B 60%, #B57F1E)", color: "#3D2A05", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "800" }}>{v.user?.initial}</span>
          <span style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "17px", color: "#FFFFFF", fontWeight: "600" }}>{v.user?.name}</span>
            <span style={{ fontSize: "15px", color: "#8FA6D0" }}>{v.user?.org}</span>
            {v.signedIn ? <SignOut /> : <><Link href="/signup?role=partner&mode=login" style={{ fontSize: "14px", color: "#7ADBE7" }}>{t("سجّل الدخول أو أنشئ حسابًا", "Sign in or create an account")}</Link><LangToggle style={{ height: "28px", padding: "0 10px", fontSize: "13px", gap: "5px", marginTop: "6px", alignSelf: "flex-start" }} /></>}
          </span>
        </div>
      </nav>
      <main style={{ flex: "999 1 560px", minWidth: "0", boxSizing: "border-box", paddingBlock: "32px 48px", paddingLeft: "max(20px, 3vw)", paddingRight: "max(20px, 3vw)", display: "flex", flexDirection: "column", gap: "22px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", flexWrap: "wrap" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <h1 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "30px", color: "#0C1975" }}>{t("سوق الفرص", "Marketplace")}</h1>
            <span style={{ fontSize: "17px", color: "#4A5B78" }}>{v.subtitle}</span>
          </div>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", flex: "0 1 480px", minWidth: "0" }}>
            <button type="button" onClick={v.exportXlsx} style={{ fontFamily: "inherit", fontSize: "17px", fontWeight: "600", height: "50px", padding: "0 18px", border: "0", borderRadius: "14px", background: "#FFFFFF", color: "#0B8F6E", boxShadow: "0 8px 20px rgba(12,25,117,0.06)", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="3" width="16" height="18" rx="2" />
                <path d="M8 8l4 5M12 8l-4 5M14 8h3M14 12h3M8 17h9" />
              </svg>
              {t("تصدير Excel", "Export to Excel")}
            </button>
            <label htmlFor="pp-search" style={{ display: "flex", alignItems: "center", gap: "10px", height: "50px", padding: "0 16px", borderRadius: "14px", background: "#FFFFFF", boxShadow: "0 8px 20px rgba(12,25,117,0.06)", flex: "1 1 240px", minWidth: "0" }}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4A5B78" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
              <input id="pp-search" type="search" placeholder={t("ابحث بالمادة أو المنطقة", "Search by material or region")} aria-label={t("بحث", "Search")} value={v.q} onChange={v.setQ} style={{ fontFamily: "inherit", fontSize: "17px", border: "0", outline: "none", background: "transparent", flex: "1 1 auto", minWidth: "0", color: "#0A1640" }} />
            </label>
          </div>
        </div>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button type="button" aria-pressed={v.product === "all"} onClick={v.pick("all")} style={v.product === "all" ? { fontFamily: "inherit", fontSize: "16px", fontWeight: "600", height: "42px", padding: "0 18px", borderRadius: "999px", border: "0", background: "radial-gradient(circle at 30% 20%, #1C3F86, #0C1975)", color: "#FFFFFF", boxShadow: "0 8px 18px rgba(12,25,117,0.3)" } : { fontFamily: "inherit", fontSize: "16px", height: "42px", padding: "0 18px", borderRadius: "999px", border: "0", background: "#FFFFFF", color: "#0A1640", boxShadow: "0 4px 12px rgba(12,25,117,0.06)" }}>{t("الكل", "All")}</button>
          <button type="button" aria-pressed={v.product === "mg"} onClick={v.pick("mg")} style={v.product === "mg" ? { fontFamily: "inherit", fontSize: "16px", fontWeight: "600", height: "42px", padding: "0 18px", borderRadius: "999px", border: "0", background: "radial-gradient(circle at 30% 20%, #1C3F86, #0C1975)", color: "#FFFFFF", boxShadow: "0 8px 18px rgba(12,25,117,0.3)" } : { fontFamily: "inherit", fontSize: "16px", height: "42px", padding: "0 18px", borderRadius: "999px", border: "0", background: "#FFFFFF", color: "#0A1640", boxShadow: "0 4px 12px rgba(12,25,117,0.06)" }}>{t("مغنيسيوم", "Magnesium")}</button>
          <button type="button" aria-pressed={v.product === "ca"} onClick={v.pick("ca")} style={v.product === "ca" ? { fontFamily: "inherit", fontSize: "16px", fontWeight: "600", height: "42px", padding: "0 18px", borderRadius: "999px", border: "0", background: "radial-gradient(circle at 30% 20%, #1C3F86, #0C1975)", color: "#FFFFFF", boxShadow: "0 8px 18px rgba(12,25,117,0.3)" } : { fontFamily: "inherit", fontSize: "16px", height: "42px", padding: "0 18px", borderRadius: "999px", border: "0", background: "#FFFFFF", color: "#0A1640", boxShadow: "0 4px 12px rgba(12,25,117,0.06)" }}>{t("كالسيوم", "Calcium")}</button>
          <button type="button" aria-pressed={v.product === "nacl"} onClick={v.pick("nacl")} style={v.product === "nacl" ? { fontFamily: "inherit", fontSize: "16px", fontWeight: "600", height: "42px", padding: "0 18px", borderRadius: "999px", border: "0", background: "radial-gradient(circle at 30% 20%, #1C3F86, #0C1975)", color: "#FFFFFF", boxShadow: "0 8px 18px rgba(12,25,117,0.3)" } : { fontFamily: "inherit", fontSize: "16px", height: "42px", padding: "0 18px", borderRadius: "999px", border: "0", background: "#FFFFFF", color: "#0A1640", boxShadow: "0 4px 12px rgba(12,25,117,0.06)" }}>{t("كلوريد الصوديوم", "Sodium chloride")}</button>
          <button type="button" aria-pressed={v.product === "irrigation"} onClick={v.pick("irrigation")} style={v.product === "irrigation" ? { fontFamily: "inherit", fontSize: "16px", fontWeight: "600", height: "42px", padding: "0 18px", borderRadius: "999px", border: "0", background: "radial-gradient(circle at 30% 20%, #1C3F86, #0C1975)", color: "#FFFFFF", boxShadow: "0 8px 18px rgba(12,25,117,0.3)" } : { fontFamily: "inherit", fontSize: "16px", height: "42px", padding: "0 18px", borderRadius: "999px", border: "0", background: "#FFFFFF", color: "#0A1640", boxShadow: "0 4px 12px rgba(12,25,117,0.06)" }}>{t("مياه ري", "Irrigation water")}</button>
          <button type="button" aria-pressed={v.verifiedOnly} onClick={v.toggleVerified} style={v.verifiedOnly ? { fontFamily: "inherit", fontSize: "16px", height: "42px", padding: "0 18px", borderRadius: "999px", border: "1px solid #1971E5", background: "#DFF9F3", color: "#0A6A63" } : { fontFamily: "inherit", fontSize: "16px", height: "42px", padding: "0 18px", borderRadius: "999px", border: "0", background: "#FFFFFF", color: "#0A1640", boxShadow: "0 4px 12px rgba(12,25,117,0.06)" }}>{t("الموثّقة فقط", "Verified only")}</button>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "22px", alignItems: "flex-start" }}>
          <div style={{ flex: "999 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px" }}>
            {v.featured && <article style={{ position: "relative", overflow: "hidden", borderRadius: "18px", background: "radial-gradient(circle at 15% 50%, #1C3F86 0%, #15307E 32%, #0C1975 60%, #08115A 100%)", color: "#FFFFFF", boxShadow: "0 30px 60px rgba(12,25,117,0.3)", padding: "32px", display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center" }}>
              <div style={{ flex: "1 1 340px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "15px", fontWeight: "700", padding: "6px 12px", borderRadius: "999px", background: "linear-gradient(180deg, #FFE7A8, #E8B04B)", color: "#3D2A05", boxShadow: "0 0 14px rgba(232,176,75,0.45)" }}>{v.featured.badge}</span>
                  <span style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "15px", padding: "6px 12px", borderRadius: "999px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.18)" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#07DDB9", boxShadow: "0 0 8px #07DDB9" }} />
                    {t("موثّقة مخبريًا", "Lab-verified")}
                  </span>
                </div>
                <h2 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "32px", lineHeight: "1.3" }}>{v.featured.title}</h2>
                <span style={{ fontSize: "17px", color: "#8FA6D0" }}>{t("محطة تحلية · " + v.featured.region, v.featured.region + " Desalination Plant") + " · "}<span dir="ltr">{v.featured.code}</span></span>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", paddingTop: "6px" }}>
                  <span style={{ padding: "12px 16px", borderRadius: "16px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.16)", display: "flex", flexDirection: "column" }}>
                    <span style={{ fontSize: "14px", color: "#8FA6D0" }}>{v.featured.t1.label}</span>
                    <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px" }}>{v.featured.t1.value + " "}<span dir="ltr" style={{ fontSize: "14px" }}>{v.featured.t1.unit}</span></span>
                  </span>
                  <span style={{ padding: "12px 16px", borderRadius: "16px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.16)", display: "flex", flexDirection: "column" }}>
                    <span style={{ fontSize: "14px", color: "#8FA6D0" }}>{v.featured.t2.label}</span>
                    <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px" }}>{v.featured.t2.value + " "}<span dir="ltr" style={{ fontSize: "14px" }}>{v.featured.t2.unit}</span></span>
                  </span>
                  <span style={{ padding: "12px 16px", borderRadius: "16px", background: "linear-gradient(160deg, rgba(232,176,75,0.12), rgba(232,176,75,0.25))", border: "1px solid rgba(232,176,75,0.4)", display: "flex", flexDirection: "column" }}>
                    <span style={{ fontSize: "14px", color: "#F5D9A0" }}>{v.featured.t3.label}</span>
                    <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px", color: "#FFD27A" }}>{v.featured.t3.value}</span>
                  </span>
                  <span style={{ padding: "12px 16px", borderRadius: "16px", background: "rgba(7,221,185,0.14)", border: "1px solid rgba(7,221,185,0.4)", display: "flex", flexDirection: "column" }}>
                    <span style={{ fontSize: "14px", color: "#7FF0DC" }}>{v.featured.t4.label}</span>
                    <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px", color: "#7FF0DC" }}>{v.featured.t4.value}</span>
                  </span>
                </div>
              </div>
              <div style={{ flex: "0 0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: "18px", marginInline: "auto" }}>
                <div role="img" aria-label={"RVI " + v.featured.rvi} style={{ position: "relative", width: "150px", height: "150px", borderRadius: "50%", background: "conic-gradient(#7ADBE7, #3FBFFF 25%, #1971E5 55%, #07DDB9 82%, rgba(255,255,255,0.08) 82% 100%)", boxShadow: "0 0 40px rgba(25,113,229,0.45)" }}>
                  <div style={{ position: "absolute", inset: "13px", borderRadius: "50%", background: "radial-gradient(circle at 50% 35%, #1C3F86, #08115A 80%)", boxShadow: "inset 0 10px 24px rgba(0,0,0,0.6)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "42px", lineHeight: "1" }}>{v.featured.rvi}</span>
                    <span dir="ltr" style={{ fontSize: "14px", color: "#8FA6D0" }}>RVI</span>
                  </div>
                </div>
                <Link href={v.featured.href} style={{ display: "inline-flex", alignItems: "center", fontSize: "18px", fontWeight: "700", height: "52px", padding: "0 30px", borderRadius: "14px", background: "radial-gradient(circle at 30% 20%, #FFF3D1 0%, #E8B04B 45%, #C98F22 100%)", color: "#3D2A05", textDecoration: "none", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.7), 0 12px 26px rgba(201,143,34,0.45)" }}>{t("أبدِ اهتمامك", "Express interest")}</Link>
              </div>
            </article>}
            {!v.featured && <div style={{ borderRadius: "18px", background: "#FFFFFF", boxShadow: "0 10px 24px rgba(12,25,117,0.06)", padding: "28px", fontSize: "17px", color: "#4A5B78", lineHeight: "1.8" }}>{v.emptyText}</div>}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
              {(v.opps || []).map((o: any, $index: number) => (<Fragment key={$index}>
                <article style={{ borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 1px 2px rgba(12,25,117,0.06), 0 18px 40px rgba(12,25,117,0.09)", padding: "22px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
                    <span dir="ltr" style={{ fontSize: "15px", color: "#4A5B78" }}>{o.code}</span>
                    <span style={{ fontSize: "14px", padding: "4px 10px", borderRadius: "999px", background: o.stBg, color: o.stFg }}>{o.status}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "14px", alignItems: "center" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0" }}>
                      <h3 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "19px", lineHeight: "1.4", color: "#0C1975" }}>{o.title}</h3>
                      <span style={{ fontSize: "16px", color: "#4A5B78" }}>{o.region}</span>
                    </div>
                    <div role="img" aria-label={`RVI ${o.rvi}`} style={{ flex: "0 0 auto", width: "70px", height: "70px", borderRadius: "50%", background: o.ring, boxShadow: "0 8px 18px rgba(25,113,229,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <div style={{ width: "54px", height: "54px", borderRadius: "50%", background: "linear-gradient(180deg, #FFFFFF, #F3F7FD)", boxShadow: "inset 0 3px 8px rgba(12,25,117,0.14)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "20px", color: "#0C1975" }}>{o.rvi}</div>
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px" }}>
                    <div style={{ padding: "10px 12px", borderRadius: "14px", background: "#F3F7FD", display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "14px", color: "#4A5B78" }}>{o.k1}</span>
                      <span style={{ fontWeight: "700", fontSize: "18px" }}>{o.v1}</span>
                    </div>
                    <div style={{ padding: "10px 12px", borderRadius: "14px", background: "#F3F7FD", display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "14px", color: "#4A5B78" }}>{t("الثقة", "Confidence")}</span>
                      <span style={{ fontWeight: "700", fontSize: "18px" }}>{o.conf}</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <Link href={o.href} style={{ flex: "1 1 auto", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "17px", fontWeight: "700", height: "46px", borderRadius: "14px", background: "#1971E5", color: "#FFFFFF", textDecoration: "none", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.5), 0 8px 18px rgba(25,113,229,0.3)" }}>{t("أبدِ اهتمامك", "Express interest")}</Link>
                    <Link href={o.href} style={{ display: "flex", alignItems: "center", fontSize: "17px", height: "46px", padding: "0 16px", borderRadius: "14px", background: "#F3F7FD", color: "#0C1975", textDecoration: "none" }}>{t("التفاصيل", "Details")}</Link>
                  </div>
                </article>
              </Fragment>))}
            </div>
          </div>
          <aside style={{ flex: "1 1 300px", minWidth: "0", borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 1px 2px rgba(12,25,117,0.06), 0 22px 46px rgba(12,25,117,0.1)", padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ padding: "16px", borderRadius: "18px", background: "radial-gradient(circle at 20% 20%, #1C3F86, #0C1975 75%)", color: "#FFFFFF", display: "flex", flexDirection: "column", gap: "8px" }}>
              <span style={{ fontSize: "14px", color: "#FFD27A" }}>{t("حسابك", "Your account")}</span>
              <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "19px" }}>{t("التسجيل والتصفّح مجانًا", "Free to join and browse")}</span>
              <span style={{ fontSize: "15px", lineHeight: "1.7", color: "#B8CBEB" }}>
                {t("تصفّح الفرص الموثّقة وأبدِ اهتمامك دون رسوم، ولا تُدفع عمولة النجاح (1 إلى 5٪) إلا عند إتمام الصفقة", "Browse verified opportunities and express interest at no cost. The success fee (1–5%) is only paid when a deal closes")}
              </span>
              <Link href="/pricing" style={{ fontSize: "15px", color: "#7ADBE7" }}>{t("تفاصيل العمولة", "Fee details")}</Link>
            </div>
            <h3 id="interests" style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "19px", color: "#0C1975" }}>{t("مسار اهتماماتك", "Your interest pipeline")}</h3>
            {(v.myInterests || []).map((m: any) => (
              <div key={m.id} style={m.action ? { padding: "16px", borderRadius: "18px", background: "linear-gradient(160deg, #FFF8E6, #FDEBC2)", boxShadow: "inset 0 1px 0 #FFFFFF, 0 10px 22px rgba(201,143,34,0.18)", display: "flex", flexDirection: "column", gap: "10px", color: "#3D2A05" } : { padding: "16px", borderRadius: "18px", background: "#F3F7FD", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "15px", color: m.action ? undefined : "#4A5B78" }}>
                  <span dir="ltr">{m.code}</span>
                  <span style={{ fontWeight: m.action || m.revealed ? "700" : undefined, color: m.action ? "#8A6316" : m.revealed ? "#0B8F6E" : undefined }}>{m.tag}</span>
                </div>
                <span style={{ fontWeight: m.action ? "700" : "600", fontSize: "18px" }}>{m.text}</span>
                <div style={{ display: "flex", gap: "4px" }}>
                  {[0, 1, 2, 3].map((i) => <span key={i} style={{ flex: "1 1 0", height: "6px", borderRadius: "999px", background: i < m.filled ? (m.action ? "linear-gradient(90deg, #C98F22, #FFD27A)" : m.revealed ? "linear-gradient(90deg, #1971E5, #07DDB9)" : "linear-gradient(90deg, #3FBFFF, #1971E5)") : m.action ? "rgba(201,143,34,0.2)" : "#DCE6F7" }} />)}
                </div>
                {m.action && <Link href={m.href} style={{ display: "flex", alignItems: "center", justifyContent: "center", fontSize: "17px", fontWeight: "700", height: "46px", borderRadius: "12px", background: "radial-gradient(circle at 30% 20%, #1C3F86, #0C1975)", color: "#FFFFFF", textDecoration: "none", boxShadow: "0 8px 18px rgba(12,25,117,0.3)" }}>{m.action}</Link>}
                {!m.action && <Link href={m.href} style={{ fontSize: "15px", fontWeight: "600" }}>{t("افتح الفرصة", "Open opportunity")}</Link>}
              </div>
            ))}
            {!(v.myInterests || []).length && <div style={{ padding: "16px", borderRadius: "18px", background: "#F3F7FD", fontSize: "16px", lineHeight: "1.7", color: "#4A5B78" }}>{v.panelNote}</div>}
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#4A5B78" }}><span>{t("اهتمام", "Interest")}</span><span>{t("موافقة", "Approval")}</span><span>{t("سرية", "NDA")}</span><span>{t("صفقة", "Deal")}</span></div>
          </aside>
        </div>
      </main>
      {v.tip && (<>
        <div role="dialog" aria-label={t("جولة سريعة", "Quick tour")} style={{ position: "fixed", right: "max(20px, env(safe-area-inset-right, 0px))", bottom: "calc(20px + env(safe-area-inset-bottom, 0px))", zIndex: "60", width: "min(360px, calc(100vw - 40px))", boxSizing: "border-box", padding: "18px", borderRadius: "18px", background: "radial-gradient(circle at 20% 20%, #1C3F86, #0C1975 75%)", color: "#FFFFFF", boxShadow: "0 0 0 3px rgba(63,191,255,0.35), 0 24px 50px rgba(12,25,117,0.45)", display: "flex", flexDirection: "column", gap: "10px" }}>
          <span style={{ fontSize: "14px", color: "#7ADBE7", fontWeight: "700" }}>{t("جولة سريعة", "Quick tour")}</span>
          <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px" }}>{t("فرص موثّقة وأسماؤها مخفية", "Verified opportunities, names hidden")}</span>
          <span style={{ fontSize: "16px", lineHeight: "1.75", color: "#D6E2F5" }}>
            {t("تحقق فريقنا مخبريًا من كل فرصة هنا، واسم المحطة مخفي؛ اضغط «أبدِ اهتمامك» على الفرصة المميزة وتابع حتى الصفقة", "Our team lab-verified every opportunity here, and plant names stay hidden. Press “Express interest” on the featured opportunity and follow it through to a deal")}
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
