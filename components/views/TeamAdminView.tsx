/* Team members screen: pending join requests and current members, in the team portal's style. */
import Link from 'next/link';
import { Sea } from '@/components/ui/Sea';
import { teamCss } from '@/components/views/TeamLoginView';
import { LangToggle, useLang } from '@/components/ui/lang';

const card = { padding: "16px", borderRadius: "16px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(122,219,231,0.2)", display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" } as const;
const h2 = { margin: "8px 0 0", display: "flex", alignItems: "center", gap: "10px", fontSize: "19px", fontWeight: "700", color: "#EAF2FF" } as const;
const badge = { fontSize: "14px", fontWeight: "700", padding: "2px 10px", borderRadius: "999px", background: "#3FBFFF", color: "#0C1975" } as const;
const muted = { fontSize: "15px", color: "#AFC3E6" } as const;

export function TeamAdminView({ v }: { v: any }) {
  const { t, dir } = useLang();
  return (
    <>
      {teamCss && <style href="pg-team" precedence="medium">{teamCss}</style>}
      <div className="pg-team" dir={dir} id="taPage" style={{ position: "relative", overflow: "hidden", minHeight: "100vh", boxSizing: "border-box", paddingBlock: "56px", paddingLeft: "max(16px, 4vw)", paddingRight: "max(16px, 4vw)", background: "linear-gradient(180deg,#040b30 0%,#061451 30%,#08185c 60%,#061048 85%,#040b33 100%)", color: "#FFFFFF", fontFamily: "'IBM Plex Sans Arabic', 'Segoe UI', Tahoma, sans-serif", display: "flex", justifyContent: "center", alignItems: "flex-start" }}>
        <Sea className="sea" variant="team" target="taPage" />
        <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
          <defs>
            <linearGradient id="rvBase" x1="0.2" y1="0" x2="0.6" y2="1">
              <stop offset="0" stopColor="#7ADBE7" /><stop offset="0.3" stopColor="#3FBFFF" /><stop offset="0.68" stopColor="#1971E5" /><stop offset="1" stopColor="#07DDB9" />
            </linearGradient>
            <radialGradient id="rvGloss" cx="0.32" cy="0.42" r="0.45">
              <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.55" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
        <section style={{ position: "relative", zIndex: "1", width: "100%", maxWidth: "760px", boxSizing: "border-box", padding: "clamp(20px, 4vw, 34px)", borderRadius: "18px", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.16)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)", boxShadow: "0 40px 80px rgba(0,0,0,0.45)", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
            <svg aria-hidden="true" width="34" height="42" viewBox="0 0 64 80" style={{ overflow: "visible" }}>
              <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvBase)" />
              <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rvGloss)" />
              <path d="M42 27 L43.3 32.7 L49 34 L43.3 35.3 L42 41 L40.7 35.3 L35 34 L40.7 32.7 Z" fill="#FFF3D1" />
            </svg>
            <span style={{ display: "flex", flexDirection: "column", flex: "1 1 auto" }}>
              <span dir="ltr" style={{ fontFamily: "'Alexandria', sans-serif", fontWeight: "700", fontSize: "20px", letterSpacing: "0.03em", textAlign: t("right", "left") }}>REJECT<span style={{ color: "#E8B04B" }}>2</span>VALUE</span>
              <span style={{ fontSize: "15px", color: "#FFD27A" }}>{t("بوابة الفريق الداخلية", "Internal team portal")}</span>
            </span>
            <Link href="/admin" style={{ fontSize: "16px", fontWeight: "600", color: "#7ADBE7", textDecoration: "none" }}>{t("لوحة الوسيط ←", "Broker console →")}</Link>
            <LangToggle />
          </div>
          <h1 style={{ margin: "0", fontFamily: "'Alexandria', sans-serif", fontWeight: "800", fontSize: "26px" }}>{t("أعضاء الفريق", "Team members")}</h1>
          <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8", color: "#C9D8F2" }}>
            {t("شارك رابط التسجيل مع زملائك. يؤكد كل منهم بريده برمز تحقق، ثم يظهر طلبه هنا ولا يدخل إلا بعد موافقتك", "Share the sign-up link with your colleagues. Each of them confirms their email with a code, then their request appears here, and they can only sign in once you approve")}
          </p>
          <a href={v.signupUrl} dir="ltr" style={{ alignSelf: "flex-start", maxWidth: "100%", boxSizing: "border-box", padding: "10px 14px", borderRadius: "12px", background: "rgba(0,0,0,0.22)", fontSize: "16px", fontWeight: "600", textDecoration: "none", overflowWrap: "anywhere" }}>{v.signupUrl}</a>
          {v.error && <div role="alert" style={{ padding: "12px 14px", borderRadius: "14px", background: "#FDE8E4", color: "#A33A22", fontSize: "16px", fontWeight: "600" }}>{v.error}</div>}

          <h2 style={h2}>{t("طلبات بانتظار موافقتك", "Requests awaiting your approval")} {v.pending.length > 0 && <span style={badge}>{v.pending.length}</span>}</h2>
          {v.pending.length === 0 && <span style={muted}>{t("لا توجد طلبات جديدة", "No new requests")}</span>}
          {v.pending.map((p: any) => (
            <div key={p.id} style={card}>
              <span style={{ display: "flex", flexDirection: "column", gap: "2px", flex: "1 1 220px", minWidth: "0" }}>
                <b style={{ fontSize: "17px" }}>{p.name}</b>
                <span dir="ltr" style={{ ...muted, textAlign: t("right", "left"), wordBreak: "break-all" }}>{p.email}</span>
                <span style={{ fontSize: "14px", color: "#8FA6D0" }}>{t("طلب في", "Requested on")} {p.when}</span>
              </span>
              <span style={{ display: "flex", gap: "10px" }}>
                <button type="button" onClick={p.approve} disabled={v.busy} style={{ fontFamily: "inherit", height: "44px", padding: "0 20px", borderRadius: "12px", border: "0", background: "#1971E5", color: "#FFFFFF", fontWeight: "700", fontSize: "16px", cursor: "pointer" }}>{t("قبول", "Approve")}</button>
                <button type="button" onClick={p.reject} disabled={v.busy} style={{ fontFamily: "inherit", height: "44px", padding: "0 18px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.3)", background: "transparent", color: "#FFFFFF", fontWeight: "600", fontSize: "16px", cursor: "pointer" }}>{t("رفض", "Reject")}</button>
              </span>
            </div>
          ))}

          <h2 style={h2}>{t("الأعضاء الحاليون", "Current members")} <span style={{ ...badge, background: "rgba(255,255,255,0.14)", color: "#EAF2FF" }}>{v.members.length}</span></h2>
          {v.members.map((m: any) => (
            <div key={m.id} style={card}>
              <span style={{ width: "40px", height: "40px", borderRadius: "50%", background: "linear-gradient(160deg, #3FBFFF, #07DDB9)", color: "#0C1975", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "800", flex: "none" }}>{m.initial}</span>
              <span style={{ display: "flex", flexDirection: "column", gap: "2px", flex: "1 1 200px", minWidth: "0" }}>
                <b style={{ fontSize: "17px" }}>{m.name}{m.me && <span style={{ ...muted, fontWeight: "400" }}> {t("· أنت", "· you")}</span>}</b>
                <span dir="ltr" style={{ ...muted, textAlign: t("right", "left"), wordBreak: "break-all" }}>{m.email}</span>
              </span>
              <span style={{ fontSize: "14px", color: "#8FA6D0" }}>{m.seen}</span>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
