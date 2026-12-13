/* RVI screen: markup and scoped styles; values come from the screen container. */
/* eslint-disable */
import Link from 'next/link';
import { tr } from '@/lib/i18n';
import { LangToggle } from '@/components/ui/lang';

export const rviCss = ".pg-rvi{margin:0}\n.pg-rvi .sec-h{margin:0;display:flex;align-items:center;gap:12px;font-family:'IBM Plex Sans Arabic',sans-serif;font-weight:700;font-size:26px;color:#0A2233}\n.pg-rvi .sec-h::before{content:\"\";width:5px;height:30px;border-radius:3px;background:linear-gradient(180deg,#1971E5,#07DDB9)}\n.pg-rvi .card{background:#fff;border:1px solid #DCE7EE;border-radius:16px;padding:22px;display:flex;flex-direction:column;gap:12px}\n.pg-rvi .ic{width:44px;height:44px;border-radius:50%;background:#E8F1FC;display:grid;place-items:center;color:#1766CE;font-size:20px}\n.pg-rvi .bt{display:inline-flex;align-items:center;justify-content:center;height:40px;padding:0 18px;border-radius:8px;font-size:16px;font-weight:700}\n.pg-rvi .bt-p{background:#1971E5;color:#fff}\n.pg-rvi .bt-s{border:1px solid #1971E5;color:#1971E5;background:#fff}\n.pg-rvi .note{font-size:15px;color:#5B7385;line-height:1.8}\n.pg-rvi .lbl{font-size:14px;color:#5B7385}\n.pg-rvi .num{font-family:'Alexandria',sans-serif;font-weight:700;color:#062B45}\n.pg-rvi .tag{display:inline-flex;align-items:center;height:26px;padding:0 12px;border-radius:999px;font-size:14px;font-weight:700}\n.pg-rvi table{border-collapse:collapse;width:100%;font-size:16px}\n.pg-rvi th,.pg-rvi td{padding:10px 12px;border-bottom:1px solid #E6EEF3;text-align:start}\n.pg-rvi th{font-weight:600;color:#5B7385;font-size:14px;background:#F6FAFC}";

export function RVIView({ v }: { v: any }) {
  const t = tr(v?.lang);
  return (
    <>
      {rviCss && <style href="pg-rvi" precedence="medium">{rviCss}</style>}
      <div className="pg-rvi" dir={t("rtl", "ltr")} style={{ minHeight: "2300px", background: "#FFFFFF", color: "#0A2233", fontFamily: "'IBM Plex Sans Arabic','Segoe UI',Tahoma,sans-serif", fontVariantNumeric: "tabular-nums" }}>
      <header style={{ background: "#fff", borderBottom: "1px solid #E5EAF3" }}>
        <nav aria-label={t("الرئيسية", "Main")} style={{ maxWidth: "1296px", margin: "0 auto", paddingBlock: "14px", paddingLeft: "max(20px,4vw)", paddingRight: "max(20px,4vw)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
            <svg width="28" height="35" viewBox="0 0 64 80" aria-hidden="true">
              <defs>
                <linearGradient id="rB" x1="0.2" y1="0" x2="0.6" y2="1">
                  <stop offset="0" stopColor="#7ADBE7" />
                  <stop offset="0.35" stopColor="#3FBFFF" />
                  <stop offset="0.7" stopColor="#1971E5" />
                  <stop offset="1" stopColor="#07DDB9" />
                </linearGradient>
              </defs>
              <path d="M32 2 C32 2 4 36 4 52 A28 28 0 0 0 60 52 C60 36 32 2 32 2 Z" fill="url(#rB)" />
              <path d="M42 27 L43.3 32.7 L49 34 L43.3 35.3 L42 41 L40.7 35.3 L35 34 L40.7 32.7 Z" fill="#FFF3D1" />
            </svg>
            <span dir="ltr" style={{ fontFamily: "'Alexandria',sans-serif", fontWeight: "700", fontSize: "19px", color: "#0C1975" }}>REJECT<span style={{ color: "#E8B04B" }}>2</span>VALUE</span>
          </Link>
          <div style={{ display: "flex", gap: "24px", fontSize: "17px", flexWrap: "wrap" }}>
            <Link href="/" style={{ color: "#0A1640", textDecoration: "none" }}>{t("الرئيسية", "Home")}</Link>
            <Link href="/rvi" style={{ color: "#1971E5", textDecoration: "none", fontWeight: "700" }}>{t("كيف نحسب RVI", "How RVI works")}</Link>
            <Link href="/market" style={{ color: "#0A1640", textDecoration: "none" }}>{t("سوق الفرص", "Marketplace")}</Link>
            <Link href="/pricing" style={{ color: "#0A1640", textDecoration: "none" }}>{t("الأسعار", "Pricing")}</Link>
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <LangToggle tone="light" />
            <Link href="/signup" className="bt bt-p" style={{ textDecoration: "none" }}>{t("ابدأ الآن", "Get started")}</Link>
          </div>
        </nav>
      </header>
      <div style={{ background: "linear-gradient(120deg,#0C1975 0%,#1C3F86 70%,#1766CE 100%)", color: "#fff" }}>
        <div style={{ maxWidth: "1296px", margin: "0 auto", paddingBlock: "44px", paddingLeft: "max(20px,4vw)", paddingRight: "max(20px,4vw)", display: "flex", flexDirection: "column", gap: "10px" }}>
          <span style={{ fontSize: "16px", color: "#7ADBE7" }}>{t("الشفافية أولًا", "Transparency first")}</span>
          <h1 style={{ margin: "0", fontFamily: "'Alexandria',sans-serif", fontWeight: "800", fontSize: "clamp(30px,3.6vw,46px)" }}>{t("كيف نحسب مؤشر قيمة الرجيع", "How we calculate the Reject Value Index")}</h1>
          <p style={{ margin: "0", maxWidth: "720px", fontSize: "16.5px", lineHeight: "1.85", color: "#C9D8F2" }}>{t("المعادلة كاملة، وعناصرها، ومثالان محسوبان خطوة بخطوة", "The full formula, its components, and two examples worked through step by step")}</p>
        </div>
      </div>
      <section style={{ background: "#F5F8FD" }}>
        <div style={{ maxWidth: "1296px", margin: "0 auto", paddingBlock: "44px 60px", paddingLeft: "max(20px,4vw)", paddingRight: "max(20px,4vw)", display: "flex", flexDirection: "column", gap: "22px" }}>
          <h2 className="sec-h">{t("مؤشر RVI: ما هو وكيف نحسبه", "RVI: what it is and how we calculate it")}</h2>
          <div className="card" style={{ flexDirection: "row", gap: "24px", alignItems: "center" }}>
            <div style={{ width: "120px", height: "120px", borderRadius: "50%", background: "conic-gradient(#2EB5E8 0 41%,#34C27A 41% 82%,#E3EDF2 82% 100%)", display: "grid", placeItems: "center", flex: "none" }}>
              <div style={{ width: "92px", height: "92px", borderRadius: "50%", background: "#fff", display: "grid", placeItems: "center" }}><span className="num" style={{ fontSize: "34px" }}>82</span></div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <b style={{ fontSize: "20px", color: "#062B45" }}>{t("RVI = مؤشر قيمة الرجيع (Reject Value Index)", "RVI = Reject Value Index")}</b>
              <span style={{ fontSize: "18px", lineHeight: "1.9", color: "#2F4A5E" }}>
                {t("رقم من 0 إلى 100 يجيب عن سؤال واحد: ", "A number from 0 to 100 that answers one question: ")}
                <b>{t("هل هذا الرجيع جدير بأن يتحول إلى فرصة استثمارية؟", "is this brine worth turning into an investment opportunity?")}</b>
                {t(" يجمع أربعة عناصر: محتواه من المعادن، وكميته، وجدواه الاقتصادية، وموثوقية قياسه، ويُحسب لكل مسار على حدة: استخلاص المعادن، والري", " It combines four components: mineral content, volume, economic viability and measurement reliability, and it's calculated separately for each path: mineral recovery and irrigation")}
              </span>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "14px" }}>
            <div className="card">
              <span className="tag" style={{ alignSelf: "flex-start", background: "#E8F1FC", color: "#1766CE" }}>{t("35٪ من المؤشر", "35% of the score")}</span>
              <b>{t("C · جودة التركيب", "C · Composition quality")}</b>
              <span className="note">
                {t("تركيز المعادن المستهدفة (مغنيسيوم، كالسيوم، كلوريد الصوديوم) مقارنة بحد الجدوى لكل معدن، وفي مسار الري: ملاءمة الملوحة وفق حدود FAO", "Concentration of the target minerals (magnesium, calcium, sodium chloride) against each mineral's viability threshold. For irrigation: how suitable the salinity is under FAO limits")}
              </span>
            </div>
            <div className="card">
              <span className="tag" style={{ alignSelf: "flex-start", background: "#E8F1FC", color: "#1766CE" }}>{t("25٪", "25%")}</span>
              <b>{t("Q · الكمية", "Q · Volume")}</b>
              <span className="note">
                {t("الكمية القابلة للاسترداد سنويًا = التدفق اليومي × التركيز × نسبة الاسترداد المثبتة، مقارنة بأقل كمية تجارية", "Recoverable volume per year = daily flow × concentration × proven recovery rate, compared with the minimum commercial volume")}
              </span>
            </div>
            <div className="card">
              <span className="tag" style={{ alignSelf: "flex-start", background: "#E8F1FC", color: "#1766CE" }}>{t("25٪", "25%")}</span>
              <b>{t("E · الجدوى الاقتصادية", "E · Economic viability")}</b>
              <span className="note">{t("هامش الربح = (قيمة المنتج بسعر السوق − تكلفة المعالجة) ÷ قيمة المنتج", "Profit margin = (product value at market price − processing cost) ÷ product value")}</span>
            </div>
            <div className="card">
              <span className="tag" style={{ alignSelf: "flex-start", background: "#E8F1FC", color: "#1766CE" }}>{t("15٪", "15%")}</span>
              <b>{t("D · موثوقية البيانات", "D · Data reliability")}</b>
              <span className="note">
                {t("فرق الحساس عن المختبر: ضمن ±10٪ = 100، وعند ±15٪ = 50، وما زاد = 0، ويدخل فيه ثبات القراءات بمرور الوقت", "Sensor vs. lab difference: within ±10% = 100, at ±15% = 50, beyond that = 0. Reading stability over time also counts")}
              </span>
            </div>
          </div>
          <div className="card" style={{ alignItems: "center", textAlign: "center", background: "#0C1975", borderColor: "#0C1975", color: "#fff" }}>
            <span style={{ fontSize: "16px", color: "#7ADBE7" }}>{t("المعادلة", "The formula")}</span>
            {" "}
            <span dir="ltr" style={{ fontFamily: "'Alexandria',sans-serif", fontWeight: "700", fontSize: "30px", letterSpacing: ".02em" }}>RVI = 0.35·C + 0.25·Q + 0.25·E + 0.15·D</span>
            {" "}
            <span style={{ fontSize: "16px", color: "#B7CEDD" }}>{t("كل عنصر درجته من 0 إلى 100، فالنتيجة النهائية من 0 إلى 100", "Each component scores from 0 to 100, so the final result does too")}</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div className="card">
              <b style={{ color: "#062B45" }}>{t("مثال ١ · عيّنة واعدة (مسار المعادن)", "Example 1 · A promising sample (minerals path)")}</b>
              <table>
                <tbody>
                  <tr><th>{t("العنصر", "Component")}</th><th>{t("الدرجة", "Score")}</th><th>{t("الوزن", "Weight")}</th><th>{t("الناتج", "Result")}</th></tr>
                  <tr><td>{t("C · التركيب", "C · Composition")}</td><td>85</td><td>0.35</td><td>29.75</td></tr>
                  <tr><td>{t("Q · الكمية", "Q · Volume")}</td><td>78</td><td>0.25</td><td>19.50</td></tr>
                  <tr><td>{t("E · الجدوى", "E · Viability")}</td><td>78</td><td>0.25</td><td>19.50</td></tr>
                  <tr><td>{t("D · الموثوقية", "D · Reliability")}</td><td>90</td><td>0.15</td><td>13.50</td></tr>
                  <tr>
                    <td><b>RVI</b></td>
                    <td />
                    <td />
                    <td><b className="num" style={{ fontSize: "20px", color: "#1E7B4C" }}>82</b></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="card">
              <b style={{ color: "#062B45" }}>{t("مثال ٢ · عيّنة غير مجدية حاليًا", "Example 2 · A sample that isn't viable yet")}</b>
              <table>
                <tbody>
                  <tr><th>{t("العنصر", "Component")}</th><th>{t("الدرجة", "Score")}</th><th>{t("الوزن", "Weight")}</th><th>{t("الناتج", "Result")}</th></tr>
                  <tr><td>{t("C · التركيب", "C · Composition")}</td><td>22</td><td>0.35</td><td>7.70</td></tr>
                  <tr><td>{t("Q · الكمية", "Q · Volume")}</td><td>30</td><td>0.25</td><td>7.50</td></tr>
                  <tr><td>{t("E · الجدوى", "E · Viability")}</td><td>35</td><td>0.25</td><td>8.75</td></tr>
                  <tr><td>{t("D · الموثوقية", "D · Reliability")}</td><td>64</td><td>0.15</td><td>9.60</td></tr>
                  <tr>
                    <td><b>RVI</b></td>
                    <td />
                    <td />
                    <td><b className="num" style={{ fontSize: "20px", color: "#A86B0C" }}>34</b></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="card">
            <b style={{ color: "#062B45" }}>{t("ماذا يعني الرقم؟", "What does the number mean?")}</b>
            <div style={{ display: "flex", height: "14px", borderRadius: "8px", overflow: "hidden" }}>
              <div style={{ flex: "50", background: "#F2C27A" }} />
              <div style={{ flex: "20", background: "#8BD3EE" }} />
              <div style={{ flex: "30", background: "#34C27A" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "50fr 20fr 30fr", fontSize: "15px", lineHeight: "1.7" }}>
              <span><b>0 – 49</b>{t(" · لا تُنشر، ونقترح بديلًا أو إعادة القياس", " · Not published. We suggest an alternative or a re-measurement")}</span>
              <span><b>50 – 69</b>{t(" · تحتاج دراسة إضافية", " · Needs further study")}</span>
              <span><b>70 – 100</b>{t(" · فرصة تُنشر بعد التحقق المخبري", " · Published as an opportunity after lab verification")}</span>
            </div>
          </div>
          <div className="card" style={{ background: "#FFF8EA", borderColor: "#F3DFB4" }}>
            <b style={{ color: "#6E4E0E" }}>{t("قواعد ثابتة", "Fixed rules")}</b>
            {" "}
            <span className="note" style={{ color: "#6E4E0E" }}>
              {t("• لا ننشر أي فرصة يتجاوز فيها فرق الحساس عن المختبر ±15٪، حتى لو ارتفع RVI", "• We never publish an opportunity where the sensor vs. lab difference exceeds ±15%, however high its RVI")}
              <br />
              {t("• يُحسب RVI لكل مسار على حدة، وتوصي المنصة بالأعلى", "• RVI is calculated for each path separately, and the platform recommends the higher one")}
            </span>
          </div>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <Link href="/signup" className="bt bt-p" style={{ textDecoration: "none" }}>{t("احسب RVI لعيّنتك", "Calculate your sample's RVI")}</Link>
            <Link href="/market" className="bt bt-s" style={{ textDecoration: "none" }}>{t("استعرض الفرص المنشورة", "Browse published opportunities")}</Link>
          </div>
          <p className="note" style={{ margin: "0" }}>{t("الأوزان والحدود مبدئية، ويعتمدها الفريق الكيميائي بعد نتائج العيّنات الحقيقية", "Weights and thresholds are preliminary and will be confirmed by our chemistry team once real sample results are in")}</p>
        </div>
      </section>
    </div>
    </>
  );
}
