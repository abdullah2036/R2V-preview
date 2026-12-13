'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { OwnerView } from '@/components/views/OwnerView';
import { useTour } from '@/components/hooks/useTour';
import { postJson } from '@/components/ui/api';
import type { UserVals } from '@/components/ui/user';
import type { Analysis } from '@/lib/ai/analyze';
import { faoLabel } from '@/lib/ai/labels';
import { useLang } from '@/components/ui/lang';
import { reasonPartsEn } from '@/lib/i18n-data';

export interface OwnerData {
  code: string; createdAt: string; status: 'analyzed' | 'verification_requested' | 'verified' | 'remeasure' | 'published';
  analysis: Analysis; oppCode: string | null; remeasureReason: string | null; partners: number;
  offers: { opp_code: string; opp_title: string; stage: string; match_score: number | null }[];
  offersBadge: number;
}

const fmt = (v: number, d = 0) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const COST = ['', 'منخفضة', 'متوسطة', 'مرتفعة'];
const RET = ['', 'منخفض', 'متوسط', 'مرتفع'];
const ION_REF: Record<string, number> = { mg: 8800, ca: 8200, na: 39000, cl: 39000, so4: 39000 };
const ION_LABEL: Record<string, string> = { mg: 'Mg²⁺', ca: 'Ca²⁺', na: 'Na⁺', cl: 'Cl⁻', so4: 'SO₄²⁻' };

export function OwnerClient({ user, data }: { user: UserVals; data: OwnerData }) {
  const { t, d, en } = useLang();
  const cost = t(COST, ['', 'Low', 'Medium', 'High']), ret = t(RET, ['', 'Low', 'Medium', 'High']);
  const router = useRouter();
  const tour = useTour();
  const a = data.analysis;
  const target = a.rvi;
  const [v, setV] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const raf = useRef<number | null>(null);

  const run = () => {
    let reduce = false;
    try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch {}
    if (reduce) { setV(target); return; }
    if (raf.current) cancelAnimationFrame(raf.current);
    let t0: number | null = null;
    const D = 1800;
    setV(0);
    const step = (ts: number) => {
      if (t0 === null) t0 = ts;
      const x = Math.min(1, (ts - t0) / D);
      setV(Math.round(target * (1 - Math.pow(1 - x, 3))));
      if (x < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };
  useEffect(() => { run(); return () => { if (raf.current) cancelAnimationFrame(raf.current); }; }, [target]); // eslint-disable-line react-hooks/exhaustive-deps

  const done = v >= target;
  const m = a.paths.minerals, ir = a.paths.irrigation;
  const recMinerals = a.recommended === 'minerals';
  const date = new Intl.DateTimeFormat(t('ar-SA-u-ca-gregory-nu-arab', 'en-GB'), { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(data.createdAt));

  let reqTitle = '', reqSub = '', reqLink: { href: string; label: string } | null = null;
  if (data.status === 'verification_requested') { reqTitle = t("وصل طلبك إلى فريق Reject2Value", "Your request reached the Reject2Value team"); reqSub = t("سنبلغك فور نشر الفرصة", "We will let you know as soon as the opportunity goes live"); }
  if (data.status === 'verified') { reqTitle = t("اعتمد الفريق نتائج المختبر", "The team approved the lab results"); reqSub = t("نجهّز الفرصة للنشر دون اسم محطتك", "We are preparing the opportunity for publishing, without your plant name"); }
  if (data.status === 'published') { reqTitle = t(`نُشرت الفرصة ${data.oppCode ?? ''}`, `Opportunity ${data.oppCode ?? ''} is live`).trim(); reqSub = t("دون اسم محطتك، وسنبلغك فور ورود أي اهتمام", "Your plant name stays hidden, and we will tell you the moment anyone shows interest"); reqLink = { href: '/offers', label: t("راجع العروض", "Review offers") }; }
  if (data.status === 'remeasure') { reqTitle = t("طلب الفريق إعادة القياس", "The team asked for a re-measurement"); reqSub = d(data.remeasureReason) ?? t("تحقق من معايرة الحساس وأعد أخذ العيّنة", "Check the sensor calibration and take the sample again"); reqLink = { href: '/upload', label: t("أضف عيّنة جديدة", "Add a new sample") }; }
  const lowNote = a.band === 'low'
    ? [t("هذه العيّنة غير مجدية استثماريًا حاليًا، ولن ننشرها فرصةً حرصًا على مصلحتك ومصلحة المستثمر", "This sample isn't investment-ready yet, so we won't publish it. That protects you and investors alike"), t("الخيارات المتاحة: أعد القياس بعد تغيّر التشغيل، أو قارن بالمسار الزراعي، أو تواصل مع فريقنا لمراجعة البيانات", "Your options: measure again after operations change, compare with the irrigation path, or ask our team to review the data")]
    : !a.publishable && data.status === 'analyzed'
      ? [t("النتيجة تحتاج دراسة إضافية قبل النشر", "This result needs more study before publishing"), t("أضف عيّنات أكثر أو نتائج مخبرية لرفع موثوقية البيانات، ثم اطلب التحقق", "Add more samples or lab results to make the data more reliable, then request verification")]
      : null;

  const vals = {
    user, ...tour,
    code: data.code, dateText: date, target,
    rvi: v, heading: done ? t("نتيجة التحليل جاهزة", "Your analysis is ready") : t("جاري تحليل العيّنة…", "Analyzing your sample…"),
    ringBg: `conic-gradient(#7ADBE7, #3FBFFF ${v * 0.3}%, #1971E5 ${v * 0.65}%, #07DDB9 ${v}%, rgba(255,255,255,0.08) ${v}% 100%)`,
    decOp: done ? 1 : 0.15, decY: done ? 0 : 12, replay: run,
    valueChip: a.band === 'publish' ? t("قيمة عالية", "High value") : a.band === 'study' ? t("قيمة متوسطة · تحتاج دراسة", "Medium value · needs study") : t("قيمة منخفضة", "Low value"),
    confChip: a.confidence === 'pending' ? t("ثقة متوسطة · بانتظار المختبر", "Medium confidence · awaiting lab") : a.confidence === 'high' ? t("ثقة عالية · موثّقة مخبريًا", "High confidence · lab-verified") : a.confidence === 'medium' ? t("ثقة متوسطة · فرق مقبول عن المختبر", "Medium confidence · acceptable lab difference") : t("ثقة منخفضة · يتطلب إعادة القياس", "Low confidence · needs re-measurement"),
    decision: a.band === 'low' ? t("غير مجدية استثماريًا حاليًا", "Not investment-ready yet") : recMinerals ? t("استخلاص انتقائي للمغنيسيوم", "Selective magnesium recovery") : t("مياه ري بعد تحلية جزئية", "Irrigation water from partial desalination"),
    reasons: en ? a.reasons.map((r) => ({ ...r, parts: reasonPartsEn(r.parts) })) : a.reasons,
    recMinerals, recIrrigation: !recMinerals, mRvi: m.rvi, iRvi: ir.rvi,
    tpdText: fmt(a.mgTheoreticalTpd, 1),
    faoText: d(faoLabel(a.irrigation.salinityClass)), irrEc: fmt(a.irrigation.productEcDsM, 1),
    irrNote: t(`تناسب محاصيل تتحمل الملوحة مثل النخيل والأعلاف · نحو ${fmt(a.irrigation.volumeM3d)} م³ يوميًا · تقدير${a.irrigation.needsRemineralisation ? ' · يتطلب إعادة تمعدن' : ''}`, `Suits salt-tolerant crops such as date palms and fodder · about ${fmt(a.irrigation.volumeM3d)} m³ a day · estimate${a.irrigation.needsRemineralisation ? ' · needs remineralization' : ''}`),
    levels: {
      mCost: { n: m.cost, label: cost[m.cost] }, mRet: { n: m.ret, label: ret[m.ret] }, mRisk: { n: m.risk, label: cost[m.risk] },
      iCost: { n: ir.cost, label: cost[ir.cost] }, iRet: { n: ir.ret, label: ret[ir.ret] }, iRisk: { n: ir.risk, label: cost[ir.risk] },
    },
    nextTitle: lowNote ? t("ماذا بعد؟", "What next?") : t("حوّلها إلى فرصة استثمارية", "Turn it into an investment opportunity"),
    nextText: lowNote ? t("نعرض النتائج بشفافية حتى عندما تكون منخفضة، فالمؤشر موضوعي وليس أداة تسويق", "We show results openly even when they are low. The score is objective, not a marketing tool") : t("نتحقق منها مخبريًا، ثم نعرضها دون اسم محطتك على الشركات المهتمة", "We verify it in the lab, then present it to interested companies without your plant name"),
    canRequest: data.status === 'analyzed' && a.publishable,
    requestLabel: busy ? t("جاري الإرسال…", "Sending…") : error || t("اطلب التحقق والنشر", "Request verification and publishing"),
    request: async () => {
      if (busy) return;
      setBusy(true); setError('');
      const r = await postJson(`/api/submissions/${encodeURIComponent(data.code)}/request`);
      setBusy(false);
      if (!r.ok) { setError(r.error || t("تعذّر الإرسال", "Couldn't send it")); return; }
      router.refresh();
    },
    requested: data.status !== 'analyzed', notRequested: data.status === 'analyzed',
    reqTitle, reqSub, reqLink, lowNote,
    offers: data.offers.map((o) => ({
      initial: o.stage === 'nda_signed' ? t("س", "N") : t("ش", "C"),
      title: o.stage === 'nda_signed' ? t("تم توقيع اتفاقية السرية", "NDA signed") : t(`جهة مهتمة${o.match_score ? ` · تطابق ${o.match_score}٪` : ''}`, `Interested party${o.match_score ? ` · ${o.match_score}% match` : ''}`),
      sub: o.stage === 'interest' ? t(`مهتمة بفرصة ${o.opp_title} ${o.opp_code}`, `Interested in ${d(o.opp_title)} ${o.opp_code}`) : o.stage === 'approved' ? t(`بانتظار توقيع اتفاقية السرية · ${o.opp_code}`, `Awaiting NDA signature · ${o.opp_code}`) : t(`ابدأ التفاوض · ${o.opp_code}`, `Start negotiating · ${o.opp_code}`),
    })),
    hasNewOffers: data.offers.some((o) => o.stage === 'interest'),
    offersBadge: data.offersBadge,
    sensors: { ec: fmt(a.ecMs ?? a.sensors.rejectEcUs / 1000, 1), mg: fmt(a.composition.mg.source === 'estimate' ? a.composition.mg.value : a.composition.mg.value), flowH: fmt(a.flowM3d / 24) },
    ions: (['mg', 'ca', 'na', 'cl', 'so4'] as const).map((k) => {
      const c = a.composition[k];
      return {
        label: ION_LABEL[k], value: fmt(c.value), width: `${Math.max(4, Math.min(100, (c.value / ION_REF[k]) * 100)).toFixed(0)}%`,
        estimate: c.source === 'estimate' ? (a.estimator === 'ml' ? t("تقدير بالذكاء الاصطناعي من قراءات الحساس", "AI estimate from sensor readings") : t("تقدير من الموصلية ونسب مياه البحر", "Estimated from conductivity and seawater ratios")) : null,
      };
    }),
  };
  return <OwnerView v={vals} />;
}
