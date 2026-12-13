/* Admin screen: markup and scoped styles; values come from the screen container. */
/* eslint-disable */
import { SignOut } from '@/components/ui/SignOut';
import { Soon } from '@/components/ui/Soon';
import Link from 'next/link';
import { LangToggle, useLang } from '@/components/ui/lang';

export const adminCss = ".pg-admin{margin:0}\n.pg-admin a{color:#1971E5}.pg-admin a:hover{color:#0C1975}\n@media (max-width: 760px){.pg-admin .rv-nav{flex-direction:row !important;flex-wrap:nowrap !important;overflow-x:auto;align-items:center !important;padding:10px 12px !important;gap:6px !important}.pg-admin .rv-nav>a{flex:0 0 auto;height:42px !important;white-space:nowrap}.pg-admin .rv-logo{padding:0 6px !important;flex:0 0 auto}.pg-admin .rv-logo>span{display:none}.pg-admin .rv-user,.pg-admin .rv-tag{display:none !important}}\n/* SWA style motion */\n@keyframes rvIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}\n.pg-admin main>*{animation:rvIn .55s cubic-bezier(.2,.7,.2,1) both}\n.pg-admin main>*:nth-child(2){animation-delay:.07s}.pg-admin main>*:nth-child(3){animation-delay:.14s}.pg-admin main>*:nth-child(4){animation-delay:.21s}.pg-admin main>*:nth-child(5){animation-delay:.28s}.pg-admin main>*:nth-child(n+6){animation-delay:.34s}\n.pg-admin article,.pg-admin .rv-step{transition:transform .2s ease,box-shadow .2s ease}\n.pg-admin article:hover{transform:translateY(-3px);box-shadow:0 18px 36px rgba(12,25,117,.12) !important}\n.pg-admin button{transition:filter .15s ease,transform .15s ease}.pg-admin button:hover{filter:brightness(1.06)}.pg-admin button:active{transform:scale(.98)}\n@media (prefers-reduced-motion:reduce){.pg-admin main>*{animation:none}.pg-admin article,.pg-admin .rv-step,.pg-admin button{transition:none}}";

export function AdminView({ v }: { v: any }) {
  const { t, dir } = useLang();
  return (
    <>
      {adminCss && <style href="pg-admin" precedence="medium">{adminCss}</style>}
      <div className="pg-admin" dir={dir} style={{ display: "flex", flexWrap: "wrap", minHeight: "1650px", background: "#F3F7FD", color: "#0A1640", fontFamily: "'IBM Plex Sans Arabic', 'Segoe UI', Tahoma, sans-serif", fontVariantNumeric: "tabular-nums" }}>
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
        <div className="rv-logo" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "0 10px 8px" }}>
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
        <span className="rv-tag" style={{ alignSelf: "flex-start", margin: "0 10px 20px", fontSize: "14px", padding: "4px 10px", borderRadius: "999px", background: "rgba(232,176,75,0.15)", border: "1px solid rgba(232,176,75,0.4)", color: "#FFD27A" }}>{t("لوحة الوسيط", "Broker console")}</span>
        <a href="#" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.18)", color: "#FFFFFF", textDecoration: "none", fontSize: "17px", fontWeight: "600" }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#07DDB9", boxShadow: "0 0 8px #07DDB9" }} />
          {t("مسار الصفقات", "Deal pipeline")}
        </a>
        <Link href={v.queueHref} style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px" }}>
          <span style={{ width: "8px" }} />
          <span style={{ flex: "1 1 auto" }}>{t("التحقق المخبري", "Lab verification")}</span>
          {v.kpis.awaiting > 0 && <span style={{ fontSize: "14px", fontWeight: "700", padding: "2px 9px", borderRadius: "999px", background: "#3FBFFF", color: "#0C1975" }}>{v.kpis.awaiting}</span>}</Link>
        <Link href="/admin#match" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px" }}><span style={{ width: "8px" }} />{t("المطابقة الذكية", "Smart matching")}</Link>
        <Link href="/admin/team" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px" }}><span style={{ width: "8px" }} />{t("أعضاء الفريق", "Team members")}</Link>
        <span aria-disabled="true" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px", cursor: "default", opacity: 0.8 }}><span style={{ width: "8px" }} />{t("المحطات", "Plants")}<Soon /></span>
        <span aria-disabled="true" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px", cursor: "default", opacity: 0.8 }}><span style={{ width: "8px" }} />{t("الشركات", "Companies")}<Soon /></span>
        <Link href="/pricing" style={{ display: "flex", alignItems: "center", gap: "12px", height: "48px", padding: "0 14px", borderRadius: "14px", color: "#D6E2F5", textDecoration: "none", fontSize: "17px" }}><span style={{ width: "8px" }} />{t("الأسعار والعمولات", "Prices and fees")}</Link>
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
            <span style={{ fontSize: "16px", color: "#4A5B78" }}>{v.quarter}</span>
            <h1 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "30px", color: "#0C1975" }}>{t("مسار الصفقات", "Deal pipeline")}</h1>
          </div>
          <span style={{ fontSize: "15px", color: "#4A5B78" }}>{v.dataNote}</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
          <div style={{ borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 1px 2px rgba(12,25,117,0.06), 0 16px 34px rgba(12,25,117,0.08)", padding: "20px", display: "flex", flexDirection: "column", gap: "4px" }}>
            <span style={{ fontSize: "16px", color: "#4A5B78" }}>{t("عيّنات بانتظار التحقق", "Samples awaiting verification")}</span>
            <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "34px", color: "#0C1975" }}>{v.kpis.awaiting}</span>
          </div>
          <div style={{ borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 1px 2px rgba(12,25,117,0.06), 0 16px 34px rgba(12,25,117,0.08)", padding: "20px", display: "flex", flexDirection: "column", gap: "4px" }}>
            <span style={{ fontSize: "16px", color: "#4A5B78" }}>{t("فرص منشورة", "Published opportunities")}</span>
            <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "34px", color: "#0C1975" }}>{v.kpis.published}</span>
          </div>
          <div style={{ borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 1px 2px rgba(12,25,117,0.06), 0 16px 34px rgba(12,25,117,0.08)", padding: "20px", display: "flex", flexDirection: "column", gap: "4px" }}>
            <span style={{ fontSize: "16px", color: "#4A5B78" }}>{t("اتفاقيات سرية نشطة", "Active NDAs")}</span>
            <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "34px", color: "#0C1975" }}>{v.kpis.ndas}</span>
          </div>
          <div style={{ borderRadius: "18px", background: "linear-gradient(160deg, #FFF8E6, #FDEBC2)", boxShadow: "inset 0 1px 0 #FFFFFF, 0 16px 34px rgba(201,143,34,0.2)", padding: "20px", display: "flex", flexDirection: "column", gap: "4px" }}>
            <span style={{ fontSize: "16px", color: "#8A6316" }}>{t("صفقات مغلقة · عمولة مستحقة", "Closed deals · fees due")}</span>
            <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "34px", color: "#3D2A05" }}>{v.kpis.deals}</span>
          </div>
        </div>
        <section style={{ borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 1px 2px rgba(12,25,117,0.06), 0 22px 46px rgba(12,25,117,0.1)", padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "12px", flexWrap: "wrap" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              <h2 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "20px", color: "#0C1975" }}>{t("إيرادات الربع", "Quarter revenue")}</h2>
              <span style={{ fontSize: "15px", color: "#4A5B78" }}>{t("محسوبة من بيانات المنصة بالأسعار المبدئية", "Calculated from platform data at launch pricing")}</span>
            </div>
            <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "32px", paddingBlock: "0.12em", background: "linear-gradient(180deg, #E8B04B, #B57F1E)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>{v.rev.totalText}</span>
          </div>
          <div role="img" aria-label={v.rev.aria} style={{ display: "flex", height: "16px", borderRadius: "999px", overflow: "hidden" }}>
            <span style={{ width: v.rev.wEval, background: "#3FBFFF" }} />
            <span style={{ width: v.rev.wSub, background: "#1971E5" }} />
            <span style={{ width: v.rev.wComm, background: "#E8B04B" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "10px", fontSize: "16px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "12px 14px", borderRadius: "14px", background: "#F3F7FD" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "6px", color: "#4A5B78" }}>
                <span style={{ width: "10px", height: "10px", borderRadius: "3px", background: "#3FBFFF" }} />
                {t("رسوم تقييم", "Assessment fees")}
              </span>
              <b>{v.rev.evaluation}</b>
              <span style={{ fontSize: "14px", color: "#4A5B78" }}>{v.rev.evalNote}</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "12px 14px", borderRadius: "14px", background: "#F3F7FD" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "6px", color: "#4A5B78" }}>
                <span style={{ width: "10px", height: "10px", borderRadius: "3px", background: "#1971E5" }} />
                {t("اشتراك المحطات", "Plant subscriptions")}
              </span>
              <b>{v.rev.subscriptions}</b>
              <span style={{ fontSize: "14px", color: "#4A5B78" }}>{v.rev.subNote}</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "12px 14px", borderRadius: "14px", background: "#FDF3DD" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "6px", color: "#8A6316" }}>
                <span style={{ width: "10px", height: "10px", borderRadius: "3px", background: "#E8B04B" }} />
                {t("عمولة نجاح", "Success fees")}
              </span>
              <b style={{ color: "#6E4E0E" }}>{v.rev.commission}</b>
              <span style={{ fontSize: "14px", color: "#8A6316" }}>{v.rev.commNote}</span>
            </div>
          </div>
        </section>
        <div style={{ overflowX: "auto", paddingBottom: "6px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(200px, 1fr))", gap: "14px", minWidth: "1060px" }}>
            <div style={{ borderRadius: "18px", background: "#E4EEF3", padding: "14px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: "700", fontSize: "17px" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#7ADBE7" }} />
                  {t("عيّنة جديدة", "New sample")}
                </span>
                <span style={{ color: "#4A5B78" }}>{v.cols.fresh.length}</span>
              </div>
              {v.cols.fresh.map((c: any) => (
                <Link key={c.code} href={c.href} style={{ borderRadius: "16px", background: "#FFFFFF", boxShadow: "0 8px 18px rgba(12,25,117,0.07)", padding: "14px", display: "flex", flexDirection: "column", gap: "6px", color: "inherit", textDecoration: "none" }}>
                  <span dir="ltr" style={{ fontSize: "14px", color: "#4A5B78", textAlign: t("right", "left") }}>{c.code}</span>
                  <span style={{ fontWeight: "600", fontSize: "17px" }}>{c.label}</span>
                  <span style={{ fontSize: "15px", color: "#1971E5" }}>{c.sub}</span>
                </Link>
              ))}
              {!v.cols.fresh.length && <span style={{ fontSize: "15px", color: "#4A5B78", padding: "6px 4px" }}>{t("لا عيّنات جديدة", "No new samples")}</span>}
            </div>
            <div style={{ borderRadius: "18px", background: "#E4EEF3", padding: "14px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: "700", fontSize: "17px" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#3FBFFF" }} />
                  {t("تحقق مخبري", "Lab check")}
                </span>
                <span style={{ color: "#4A5B78" }}>{v.cols.lab.length}</span>
              </div>
              {v.cols.lab.map((c: any) => (
                <Link key={c.code} href={c.href} style={{ borderRadius: "16px", background: "#FFFFFF", boxShadow: "0 8px 18px rgba(12,25,117,0.07)", padding: "14px", display: "flex", flexDirection: "column", gap: "8px", color: "inherit", textDecoration: "none" }}>
                  <span dir="ltr" style={{ fontSize: "14px", color: "#4A5B78", textAlign: t("right", "left") }}>{c.code}</span>
                  <span style={{ fontWeight: "600", fontSize: "17px" }}>{c.label}</span>
                  <div style={{ height: "6px", borderRadius: "999px", background: "#DCE6F7" }}>
                    <div style={{ width: c.pct + "%", height: "6px", borderRadius: "999px", background: "linear-gradient(90deg, #3FBFFF, #1971E5)" }} />
                  </div>
                  <span style={{ fontSize: "14px", color: "#4A5B78" }}>{c.sub}</span>
                </Link>
              ))}
              {!v.cols.lab.length && <span style={{ fontSize: "15px", color: "#4A5B78", padding: "6px 4px" }}>{t("لا عيّنات في المختبر", "No samples at the lab")}</span>}
            </div>
            <div style={{ borderRadius: "18px", background: "#E4EEF3", padding: "14px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: "700", fontSize: "17px" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1971E5" }} />
                  {t("منشورة", "Published")}
                </span>
                <span style={{ color: "#4A5B78" }}>{v.cols.published.length}</span>
              </div>
              {v.cols.published.map((c: any) => (
                <Link key={c.code} href={c.href} style={{ borderRadius: "16px", background: "#FFFFFF", boxShadow: "0 8px 18px rgba(12,25,117,0.07)", padding: "14px", display: "flex", flexDirection: "column", gap: "6px", color: "inherit", textDecoration: "none" }}>
                  <span dir="ltr" style={{ fontSize: "14px", color: "#4A5B78", textAlign: t("right", "left") }}>{c.code}</span>
                  <span style={{ fontWeight: "600", fontSize: "17px" }}>{c.label}</span>
                  <span style={{ fontSize: "15px", color: (c.sub.startsWith("لا") || c.sub.startsWith("No ")) ? "#4A5B78" : "#0B8F6E" }}>{c.sub}</span>
                </Link>
              ))}
              {!v.cols.published.length && <span style={{ fontSize: "15px", color: "#4A5B78", padding: "6px 4px" }}>{t("لا فرص منشورة بعد", "No published opportunities yet")}</span>}
            </div>
            <div style={{ borderRadius: "18px", background: "#E4EEF3", padding: "14px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: "700", fontSize: "17px" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#07DDB9" }} />
                  {t("اتفاقية سرية", "NDA")}
                </span>
                <span style={{ color: "#4A5B78" }}>{v.cols.nda.length}</span>
              </div>
              {v.cols.nda.map((c: any) => (
                <div key={c.id} style={{ borderRadius: "16px", background: "#FFFFFF", boxShadow: "0 8px 18px rgba(12,25,117,0.07)", padding: "14px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span dir="ltr" style={{ fontSize: "14px", color: "#4A5B78", textAlign: t("right", "left") }}>{c.code}</span>
                  <span style={{ fontWeight: "600", fontSize: "17px" }}>{c.label}</span>
                  <span style={{ fontSize: "15px", color: "#8A6316" }}>{c.sub}</span>
                </div>
              ))}
              {!v.cols.nda.length && <span style={{ fontSize: "15px", color: "#4A5B78", padding: "6px 4px" }}>{t("لا اتفاقيات حالية", "No current NDAs")}</span>}
            </div>
            <div style={{ borderRadius: "18px", background: "linear-gradient(180deg, #FDF1D6, #F9E2AE)", padding: "14px", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "inset 0 1px 0 #FFFFFF" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: "700", fontSize: "17px", color: "#3D2A05" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #FFF3D1, #E8B04B 60%, #B57F1E)", boxShadow: "0 0 8px rgba(232,176,75,0.7)" }} />
                  {t("صفقة", "Deal")}
                </span>
                <span>{v.cols.deal.length}</span>
              </div>
              {v.cols.deal.map((c: any) => (
                <div key={c.id} style={{ borderRadius: "16px", background: "#FFFFFF", boxShadow: "0 8px 18px rgba(201,143,34,0.18)", padding: "14px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span dir="ltr" style={{ fontSize: "14px", color: "#8A6316", textAlign: t("right", "left") }}>{c.code}</span>
                  <span style={{ fontWeight: "600", fontSize: "17px" }}>{c.label}</span>
                  <span style={{ fontSize: "15px", fontWeight: "700", color: "#8A6316" }}>{c.sub}</span>
                  <form onSubmit={c.save} style={{ display: "flex", gap: "6px" }}>
                    <input name="value" inputMode="numeric" defaultValue={c.dealValue ?? ""} placeholder={t("قيمة الصفقة بالريال", "Deal value in SAR")} aria-label={t("قيمة الصفقة بالريال", "Deal value in SAR")} style={{ flex: "1 1 auto", minWidth: "0", fontFamily: "inherit", fontSize: "15px", height: "38px", padding: "0 10px", borderRadius: "10px", border: "1px solid #E7C980", background: "#FFFDF7", color: "#3D2A05" }} />
                    <button type="submit" style={{ fontFamily: "inherit", fontSize: "14px", fontWeight: "700", height: "38px", padding: "0 12px", border: "0", borderRadius: "10px", background: "#E8B04B", color: "#3D2A05", cursor: "pointer" }}>{t("احفظ", "Save")}</button>
                  </form>
                </div>
              ))}
              {!v.cols.deal.length && <span style={{ fontSize: "15px", color: "#8A6316", padding: "6px 4px" }}>{t("لا صفقات مغلقة بعد", "No closed deals yet")}</span>}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          <section id="match" style={{ flex: "1.2 1 420px", minWidth: "0", position: "relative", overflow: "hidden", borderRadius: "18px", background: "radial-gradient(circle at 15% 30%, #1C3F86 0%, #15307E 35%, #0C1975 65%, #08115A 100%)", color: "#FFFFFF", boxShadow: "0 26px 54px rgba(12,25,117,0.3)", padding: "26px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
              <h3 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px" }}>{t("مطابقة ذكية مقترحة", "Suggested smart matches")}</h3>
              <span dir="ltr" style={{ fontSize: "15px", padding: "4px 10px", borderRadius: "999px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.18)" }}>{v.match ? v.match.oppCode + " · " + v.match.product : "—"}</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {(v.match?.partners || []).map((pt: any, i: number) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "16px", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.14)" }}>
                  <span style={{ flex: "1 1 auto", display: "flex", flexDirection: "column" }}>
                    <span style={{ fontWeight: "600" }}>{pt.name}</span>
                    <span style={{ fontSize: "15px", color: "#8FA6D0" }}>{pt.sub}</span>
                  </span>
                  <span style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "22px", color: "#7ADBE7" }}>{pt.score + t("٪", "%")}</span>
                </div>
              ))}
              {!v.match && <span style={{ fontSize: "16px", color: "#B8CBEB" }}>{t("انشر أول فرصة لتظهر الجهات المطابقة هنا", "Publish the first opportunity to see matching companies here")}</span>}
            </div>
            {v.match && <button type="button" onClick={v.sendMatches} disabled={v.matchDisabled} style={{ alignSelf: "flex-start", fontFamily: "inherit", fontSize: "17px", fontWeight: "700", height: "48px", padding: "0 24px", border: "0", borderRadius: "14px", background: "#1971E5", color: "#FFFFFF", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.5), 0 10px 22px rgba(25,113,229,0.4)", cursor: "pointer" }}>{v.matchLabel}</button>}
          </section>
          <section style={{ flex: "1 1 360px", minWidth: "0", borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 1px 2px rgba(12,25,117,0.06), 0 22px 46px rgba(12,25,117,0.1)", padding: "26px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
              <h3 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px", color: "#0C1975" }}>{t("طابور التحقق المخبري", "Lab verification queue")}</h3>
              {v.queueHref !== "/admin" && <Link href={v.queueHref} style={{ display: "inline-flex", alignItems: "center", height: "40px", padding: "0 14px", borderRadius: "12px", background: "#1971E5", color: "#FFFFFF", textDecoration: "none", fontSize: "16px", fontWeight: "700" }}>{t("ابدأ التحقق", "Start verifying")}</Link>}
            </div>
            {(v.queue || []).map((q: any, i: number) => (
              <Link key={q.code} href={q.href} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", padding: "12px 0", borderBottom: i < v.queue.length - 1 ? "1px solid #E1E8EE" : undefined, color: "inherit", textDecoration: "none" }}>
                <span style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ fontWeight: "600" }}>{q.label}</span>
                  <span style={{ fontSize: "15px", color: "#4A5B78" }}>{q.status}</span>
                </span>
                <span style={{ fontSize: "14px", padding: "4px 10px", borderRadius: "999px", background: q.chipBg, color: q.chipFg }}>{q.chip}</span>
              </Link>
            ))}
            {!(v.queue || []).length && <span style={{ fontSize: "16px", color: "#4A5B78", padding: "12px 0" }}>{t("لا عيّنات بانتظار التحقق", "No samples awaiting verification")}</span>}
          </section>
          <section style={{ flex: "1 1 320px", minWidth: "0", borderRadius: "18px", background: "linear-gradient(180deg, #FFFFFF, #F7FAFE)", boxShadow: "0 1px 2px rgba(12,25,117,0.06), 0 22px 46px rgba(12,25,117,0.1)", padding: "26px", display: "flex", flexDirection: "column", gap: "14px" }}>
            <h3 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px", color: "#0C1975" }}>{t("رفع نتائج المختبر", "Upload lab results")}</h3>
            <label htmlFor="ad-lab-file" style={{ flex: "1 1 auto", minHeight: "150px", borderRadius: "20px", border: "2px dashed #8FD9D0", background: "linear-gradient(180deg, #F2FBFA, #E8F6F4)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "8px", textAlign: "center", padding: "16px", cursor: "pointer" }}>
              <span style={{ width: "52px", height: "52px", borderRadius: "16px", background: "linear-gradient(160deg, #4FE3C8, #1E9E5E)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.5), 0 10px 20px rgba(30,158,94,0.35)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="18" rx="2" />
                  <path d="M8 8l4 5M12 8l-4 5M14 8h3M14 12h3M8 17h9" />
                </svg>
              </span>
              <span style={{ fontWeight: "600", fontSize: "17px", color: "#0C1975" }}>{t("اسحب ملف نتائج المختبر (Excel)", "Drop the lab results file (Excel)")}</span>
              <span style={{ fontSize: "15px", color: "#4A5B78" }}>{t("تُطابَق النتائج مع العيّنات تلقائيًا عبر رقم العيّنة", "Results are matched to samples automatically by sample ID")}</span>
              <input id="ad-lab-file" type="file" accept=".xlsx,.xls,.csv" onChange={v.pickLab} style={{ position: "absolute", width: "1px", height: "1px", opacity: "0" }} />
            </label>
            {v.labFile && <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", borderRadius: "14px", background: "#F3F7FD", fontSize: "16px" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#07DDB9", boxShadow: "0 0 6px #07DDB9" }} />
              <span style={{ flex: "1 1 auto" }}>{v.labFile}</span>
              <span style={{ color: "#4A5B78" }}>{v.labResult}</span>
            </div>}
          </section>
        </div>
      </main>
    </div>
    </>
  );
}
