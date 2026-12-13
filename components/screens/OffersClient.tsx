'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { OffersView } from '@/components/views/OffersView';
import { useLive } from '@/components/hooks/useLive';
import { postJson } from '@/components/ui/api';
import type { UserVals } from '@/components/ui/user';
import type { ownerOffers } from '@/lib/data/deals';
import { useLang } from '@/components/ui/lang';

type Offers = Awaited<ReturnType<typeof ownerOffers>>;
const PRODUCT: Record<string, string> = { mg: 'المغنيسيوم', ca: 'الكالسيوم', nacl: 'كلوريد الصوديوم', irrigation: 'مياه الري' };
const PRODUCT_EN: Record<string, string> = { mg: 'magnesium', ca: 'calcium', nacl: 'sodium chloride', irrigation: 'irrigation water' };
const ago = (iso: string, en = false) => {
  const d = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (en) return d <= 0 ? 'today' : d === 1 ? 'yesterday' : `${d} days ago`;
  return d <= 0 ? 'اليوم' : d === 1 ? 'أمس' : d === 2 ? 'قبل يومين' : d <= 10 ? `قبل ${d} أيام` : `قبل ${d} يومًا`;
};

export function OffersClient({ user, initial, focus }: { user: UserVals; initial: Offers; focus: string | null }) {
  const { t, d, en } = useLang();
  const router = useRouter();
  const [offers] = useLive<Offers>('/api/offers', initial, (j) => j.offers as Offers);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const opp = offers.find((o) => o.code === focus) ?? offers.find((o) => o.interests.length) ?? offers[0] ?? null;
  const ints = opp?.interests ?? [];

  const rank = { interest: 0, approved: 1, nda_signed: 2, deal: 3 } as Record<string, number>;
  const st = ints.length ? Math.max(...ints.map((i) => rank[i.stage] ?? -1)) : -1;
  const labels = [t("اهتمام الشركة", "Company interest"), t("موافقتك", "Your approval"), t("اتفاقية السرية", "NDA"), t("الصفقة", "Deal")];
  const done = Math.min(st + 1, 4);
  const steps = labels.map((label, i) => ({
    label,
    bar: i < done ? (i === 3 && st === 3 ? 'linear-gradient(90deg, #C98F22, #FFD27A)' : 'linear-gradient(90deg, #3FBFFF, #07DDB9)') : '#DCE6F7',
    weight: i === st ? '700' : '500', color: i <= st ? '#0C1975' : '#4A5B78',
  }));

  const act = async (id: string, action: string) => {
    setBusy(true); setError('');
    const r = await postJson(`/api/interests/${id}/${action}`);
    setBusy(false);
    if (!r.ok) { setError(r.error || t("تعذّر تنفيذ الإجراء", "Couldn't complete that action")); return; }
    router.refresh();
  };
  const days = opp?.stats.days ?? 0;

  const v = {
    user, busy, error, steps,
    oppLine: opp ? t(`فرصة ${opp.title}`, `${d(opp.title)}`) : t("لا توجد فرص منشورة بعد", "No published opportunities yet"),
    oppCode: opp?.code ?? null,
    others: offers.length > 1 ? offers.map((o) => ({ code: o.code, href: `/offers?o=${o.code}`, active: o.code === opp?.code })) : [],
    pending: ints.filter((i) => i.stage === 'interest').map((i) => ({
      id: i.id, kind: t("جهة مهتمة بالفرصة", "Interested in your opportunity"), score: i.match_score ?? 0,
      message: i.message ? t(`«${i.message}»`, `“${d(i.message)}”`) : t("لم تُرفق رسالة، وتصلك تفاصيل الجهة كاملة بعد توقيع اتفاقية السرية", "No message attached. You will get their full details once the NDA is signed"),
      approve: () => act(i.id, 'approve'), decline: () => act(i.id, 'decline'),
    })),
    approved: ints.filter((i) => i.stage === 'approved').map((i) => ({ id: i.id, when: t(`وافقت ${ago(i.approved_at ?? i.updated_at)} · بانتظار توقيع الشركة`, `You approved ${ago(i.approved_at ?? i.updated_at, en)} · waiting for the company to sign`) })),
    revealed: ints.filter((i) => i.stage === 'nda_signed').map((i) => ({
      id: i.id, org: d(i.partner?.org) ?? t("الشريك", "Partner"), person: [d(i.partner?.name), d(i.partner?.title)].filter(Boolean).join(' · '),
      contact: [i.partner?.phone, i.partner?.email].filter(Boolean).join(' · '),
      terms: i.message ? t(`«${i.message}»`, `“${d(i.message)}”`) : t("تُحدَّد الكمية ومدة العقد بين الطرفين", "Volume and contract length are agreed between both parties"),
      confirmed: i.owner_confirmed,
      dealLabel: i.owner_confirmed ? (i.partner_confirmed ? t("تم الاعتماد", "Confirmed") : t("بانتظار اعتماد الشريك", "Waiting for the partner to confirm")) : t("أكّد الصفقة", "Confirm the deal"),
      confirm: () => !i.owner_confirmed && act(i.id, 'confirm'),
    })),
    deals: ints.filter((i) => i.stage === 'deal').map((i) => ({
      id: i.id,
      doneText: t(`تحوّل رجيع محطتك إلى ${opp?.product === 'irrigation' ? 'مياه ري' : 'مواد خام'} لـ${i.partner?.org ?? 'الشريك'}، وسنرسل إليك العقد وجدول التسليم ونتابع معك الدفعة الأولى`, `Your brine is becoming ${opp?.product === 'irrigation' ? 'irrigation water' : 'raw materials'} for ${d(i.partner?.org) ?? 'your partner'}. We will send you the contract and delivery schedule, and follow up with you on the first payment`),
    })),
    empty: !opp
      ? t("لا توجد لديك فرص منشورة بعد. ارفع عيّنات واطلب التحقق والنشر، وستصل عروض الشركات إلى هنا", "You have no published opportunities yet. Upload samples and request verification and publishing, and company offers will arrive here")
      : !ints.length ? t(`لا توجد عروض على فرصة ${PRODUCT[opp.product] ?? ''} بعد، وسنبلغك بالبريد فور اهتمام أي جهة`, `No offers on your ${PRODUCT_EN[opp.product] ?? ''} opportunity yet. We will email you as soon as anyone is interested`) : null,
    perf: {
      views: opp?.stats.views ?? 0, interested: opp?.stats.interested ?? 0, best: opp?.stats.bestMatch ?? 0, days,
      wViews: `${Math.min(100, (opp?.stats.views ?? 0) * 2)}%`, wInterested: `${Math.min(100, (opp?.stats.interested ?? 0) * 15)}%`,
      wBest: `${opp?.stats.bestMatch ?? 0}%`, wDays: `${Math.min(100, days * 3)}%`,
    },
  };
  return <OffersView v={v} />;
}
