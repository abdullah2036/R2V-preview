'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { OppView } from '@/components/views/OppView';
import { useTour } from '@/components/hooks/useTour';
import { useLive } from '@/components/hooks/useLive';
import { postJson } from '@/components/ui/api';
import type { UserVals } from '@/components/ui/user';
import type { getOpportunity } from '@/lib/data/deals';
import { useLang } from '@/components/ui/lang';

type Opp = NonNullable<Awaited<ReturnType<typeof getOpportunity>>>;
const CONF: Record<string, string> = { high: 'ثقة عالية', medium: 'ثقة متوسطة', low: 'ثقة منخفضة', pending: 'بانتظار المختبر' };
const CONF_EN: Record<string, string> = { high: 'High confidence', medium: 'Medium confidence', low: 'Low confidence', pending: 'Awaiting lab' };

export function OppClient({ user, signedIn, role, initial }: { user: UserVals; signedIn: boolean; role: string | null; initial: Opp }) {
  const { t, d } = useLang();
  const CONF_L = t(CONF, CONF_EN);
  const router = useRouter();
  const tour = useTour();
  const [o] = useLive<Opp>(`/api/opportunities/${encodeURIComponent(initial.code)}`, initial, (j) => j.opportunity as Opp);
  const [agree, setAgree] = useState(false);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const g = o.figures as Record<string, string | number | null>;
  const minerals = o.product !== 'irrigation';
  const it = o.interest;
  const isPartner = role === 'partner';
  const st = !it ? 0 : it.stage === 'interest' ? 1 : it.stage === 'approved' ? 2 : it.stage === 'nda_signed' ? 3 : it.stage === 'deal' ? 4 : -1;

  const labels = [t("اهتمامك", "Your interest"), t("موافقة المحطة", "Plant approval"), t("اتفاقية السرية", "NDA"), t("الصفقة", "Deal")];
  const s0 = Math.max(0, st);
  const idx = [0, 1, 2, 3, 3][s0];
  const steps = labels.map((label, i) => {
    const doneUpTo = s0 >= 4 ? 4 : idx + (s0 >= 1 ? 1 : 0);
    const filled = i < doneUpTo || i === idx;
    const gold = i === 3 && s0 >= 3;
    return { label, bar: filled ? (gold ? 'linear-gradient(90deg, #C98F22, #FFD27A)' : 'linear-gradient(90deg, #3FBFFF, #07DDB9)') : '#DCE6F7', weight: i === idx ? '700' : '500', color: i <= idx ? '#0C1975' : '#4A5B78' };
  });

  const act = async (url: string, body?: unknown) => {
    setBusy(true); setError('');
    const r = await postJson(url, body);
    setBusy(false);
    if (!r.ok) { setError(r.error || t("تعذّر تنفيذ الإجراء", "Couldn't complete that action")); return; }
    router.refresh();
  };

  const cp = o.counterpart;
  // don't repeat the region when the plant's name already contains it
  const withRegion = (org: string) => (org.includes(o.region) ? d(org) : `${d(org)} · ${d(o.region)}`);
  const v = {
    user, signedIn, ...tour,
    code: o.code, verifiedText: o.verified ? t(" · موثّقة مخبريًا", " · lab-verified") : t(" · بانتظار التحقق المخبري", " · awaiting lab verification"), title: d(o.title), rvi: o.rvi,
    who: cp ? withRegion(cp.org) : t(`محطة تحلية · ${o.region} · الاسم مخفي حتى اتفاقية السرية`, `${d(o.region)} Desalination Plant · name hidden until the NDA`),
    t1: minerals ? { label: t("التركيز", "Concentration"), value: String(g.concentration ?? '—'), unit: 'mg/L' } : { label: t("مياه ري يوميًا", "Irrigation water a day"), value: String(g.irrigationVolume ?? '—'), unit: 'm³' },
    t2: { label: t("الرجيع اليومي", "Daily brine"), value: String(g.dailyVolume ?? '—'), unit: 'm³' },
    t3: minerals ? { label: t("الحد النظري", "Theoretical maximum"), value: t(`${g.theoreticalTpd ?? '—'} طن/يوم`, `${g.theoreticalTpd ?? '—'} t/day`) } : { label: t("ملوحة مياه الري", "Irrigation water salinity"), value: `EC ${g.irrigationEc ?? '—'} dS/m` },
    chips: {
      rec: o.recovery_pct ? t(`استرداد مثبت مخبريًا: ${Math.round(o.recovery_pct)}٪`, `Lab-proven recovery: ${Math.round(o.recovery_pct)}%`) : CONF_L[o.confidence] ?? t('موثّقة مخبريًا', 'Lab-verified'),
      cost: t(`التكلفة: ${g.cost ?? '—'}`, `Cost: ${d(g.cost as string) ?? '—'}`), ret: t(`العائد المتوقع: ${g.ret ?? '—'}`, `Expected return: ${d(g.ret as string) ?? '—'}`), risk: t(`أبرز خطر: ${g.keyRisk ?? '—'}`, `Key risk: ${d(g.keyRisk as string) ?? '—'}`), alt: t(`المسار البديل: ${g.altPath ?? '—'}`, `Alternative path: ${d(g.altPath as string) ?? '—'}`),
    },
    steps,
    at0: st === 0 && (!signedIn || isPartner), at1: st === 1, at2: st === 2, at3: st === 3, at4: st === 4,
    note: st === -1 ? t("اعتذرت المحطة عن هذه الفرصة، يمكنك تصفّح فرص موثّقة أخرى", "The plant declined this opportunity. You can browse other verified opportunities") : o.isOwner ? t("هذه فرصتك المنشورة كما تراها الشركات، وتصلك العروض في صفحة «العروض»", "This is your published opportunity as companies see it. Offers arrive on your Offers page") : signedIn && !isPartner ? t("إبداء الاهتمام متاح لحسابات الشركات والمستثمرين", "Expressing interest is for company and investor accounts") : null,
    error, busy, msg, setMsg: (e: React.ChangeEvent<HTMLTextAreaElement>) => setMsg(e.target.value),
    interestLabel: !signedIn ? t("سجّل حساب شركتك لتبدي اهتمامك", "Create a company account to express interest") : busy ? t("جاري الإرسال…", "Sending…") : t("أرسل الاهتمام", "Send interest"),
    interest: () => {
      if (!signedIn) { router.push(`/signup?role=partner&next=${encodeURIComponent(`/market/${o.code}`)}`); return; }
      void act('/api/interests', { code: o.code, message: msg });
    },
    agree, notAgree: !agree, toggle: () => setAgree((a) => !a),
    signLabel: busy ? t("جاري التوقيع…", "Signing…") : t("وقّع إلكترونيًا", "Sign electronically"),
    sign: () => it && act(`/api/interests/${it.id}/sign`),
    cp: cp ? { org: withRegion(cp.org), person: [d(cp.name), d(cp.title)].filter(Boolean).join(' · '), contact: [cp.phone, cp.email].filter(Boolean).join(' · ') } : { org: '', person: '', contact: '' },
    terms: it?.message ? t(`«${it.message}»`, `“${d(it.message)}”`) : t("تُحدَّد الكمية ومدة التجربة مع المحطة", "Volume and trial length are agreed with the plant"),
    confirmed: !!it?.partner_confirmed,
    dealLabel: it?.partner_confirmed ? t("بانتظار اعتماد المحطة", "Waiting for the plant to confirm") : busy ? t("لحظة…", "One moment…") : t("اعتمد الصفقة", "Confirm the deal"),
    deal: () => it && !it.partner_confirmed && act(`/api/interests/${it.id}/confirm`),
    fx: {
      days: t(`${g.days ?? 30} ${Number(g.days ?? 30) <= 10 ? 'أيام' : 'يومًا'} من القراءات`, `${g.days ?? 30} days of readings`),
      diff: g.labDiffPct !== null && g.labDiffPct !== undefined ? t(`فرق ${g.labDiffPct}٪`, `${g.labDiffPct}% difference`) : t("بانتظار المختبر", "Awaiting lab"),
      rvi: t(`${o.rvi} ${CONF[o.confidence] ? 'ب' + CONF[o.confidence] : ''}`.trim(), `${o.rvi}${CONF_EN[o.confidence] ? ' · ' + CONF_EN[o.confidence] : ''}`),
      rec: Math.round(o.recovery_pct ?? 0), flow: Number(g.flowStabilityPct ?? 0), rel: Number(g.reliability ?? 0),
    },
  };
  return <OppView v={v} />;
}
