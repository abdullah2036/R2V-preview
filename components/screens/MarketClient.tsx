'use client';
import { useMemo, useState } from 'react';
import { PartnerView } from '@/components/views/PartnerView';
import { useTour } from '@/components/hooks/useTour';
import type { UserVals } from '@/components/ui/user';
import type { PublicOpportunity } from '@/lib/data/deals';
import { useLang } from '@/components/ui/lang';

export interface MyInterest { id: string; code: string; title: string; stage: string; updated_at: string; partner_confirmed: boolean }

const ring = (v: number) => `conic-gradient(#7ADBE7, #3FBFFF ${Math.round(v * 0.3)}%, #1971E5 ${Math.round(v * 0.65)}%, #07DDB9 ${v}%, #DCE6F7 ${v}% 100%)`;
const CONF: Record<string, string> = { high: 'عالية', medium: 'متوسطة', low: 'منخفضة', pending: 'بانتظار المختبر' };
const PRODUCT: Record<string, string> = { mg: 'مغنيسيوم', ca: 'كالسيوم', nacl: 'كلوريد الصوديوم', irrigation: 'مياه ري' };
const CONF_EN: Record<string, string> = { high: 'High', medium: 'Medium', low: 'Low', pending: 'Awaiting lab' };
const PRODUCT_EN: Record<string, string> = { mg: 'Magnesium', ca: 'Calcium', nacl: 'Sodium chloride', irrigation: 'Irrigation water' };
const ago = (iso: string, en = false) => {
  const d = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (en) return d <= 0 ? 'Today' : d === 1 ? 'Yesterday' : `${d} days ago`;
  return d <= 0 ? 'اليوم' : d === 1 ? 'أمس' : d === 2 ? 'قبل يومين' : d <= 10 ? `قبل ${d} أيام` : `قبل ${d} يومًا`;
};

export function MarketClient({ user, signedIn, isPartner, opps, mine }: { user: UserVals; signedIn: boolean; isPartner: boolean; opps: PublicOpportunity[]; mine: MyInterest[] }) {
  const { t, d, en } = useLang();
  const CONF_L = t(CONF, CONF_EN), PRODUCT_L = t(PRODUCT, PRODUCT_EN);
  const tour = useTour();
  const [product, setProduct] = useState<string>('all');
  const [verifiedOnly, setVerifiedOnly] = useState(true);
  const [q, setQ] = useState('');

  const filtered = useMemo(() => opps.filter((o) =>
    (product === 'all' || o.product === product) && (!verifiedOnly || o.verified)
    && (!q.trim() || `${o.title} ${o.region} ${o.code} ${PRODUCT[o.product]} ${d(o.title)} ${d(o.region)} ${PRODUCT_EN[o.product]}`.toLowerCase().includes(q.trim().toLowerCase()))), [opps, product, verifiedOnly, q, d]);
  const [top, ...rest] = filtered;
  const f = (o: PublicOpportunity) => o.figures as Record<string, string>;

  const featured = top ? (() => {
    const g = f(top);
    const minerals = top.product !== 'irrigation';
    return {
      code: top.code, title: d(top.title), region: d(top.region), rvi: top.rvi, href: `/market/${top.code}`,
      badge: isPartner ? t("الأعلى تطابقًا معك", "Best match for you") : t("الأعلى قيمة", "Highest value"),
      t1: minerals ? { label: t("التركيز", "Concentration"), value: g.concentration ?? '—', unit: 'mg/L' } : { label: t("مياه ري يوميًا", "Irrigation water a day"), value: g.irrigationVolume ?? '—', unit: 'm³' },
      t2: { label: t("الرجيع اليومي", "Daily brine"), value: g.dailyVolume ?? '—', unit: 'm³' },
      t3: minerals ? { label: t("الحد النظري", "Theoretical maximum"), value: t(`${g.theoreticalTpd ?? '—'} طن/يوم`, `${g.theoreticalTpd ?? '—'} t/day`) } : { label: t("ملوحة مياه الري", "Irrigation water salinity"), value: `EC ${g.irrigationEc ?? '—'}` },
      t4: { label: top.recovery_pct ? t("استرداد مثبت مخبريًا", "Lab-proven recovery") : t("موثوقية البيانات", "Data reliability"), value: top.recovery_pct ? t(`${Math.round(top.recovery_pct)}٪`, `${Math.round(top.recovery_pct)}%`) : `${g.reliability ?? '—'}/100` },
    };
  })() : null;

  const stageInfo = (m: MyInterest) => {
    switch (m.stage) {
      case 'interest': return { tag: ago(m.updated_at, en), text: t("بانتظار موافقة المحطة", "Waiting for the plant to approve"), filled: 1, action: null, revealed: false };
      case 'approved': return { tag: t("مطلوب منك", "Your move"), text: t("اتفاقية السرية جاهزة للتوقيع", "The NDA is ready to sign"), filled: 2, action: t("راجع ووقّع", "Review and sign"), revealed: false };
      case 'nda_signed': return m.partner_confirmed
        ? { tag: t("تم كشف الهوية", "Identities shared"), text: t("بانتظار اعتماد المحطة للصفقة", "Waiting for the plant to confirm the deal"), filled: 3, action: null, revealed: true }
        : { tag: t("تم كشف الهوية", "Identities shared"), text: t("ابدأ التفاوض واعتمد الصفقة", "Negotiate and confirm the deal"), filled: 3, action: t("افتح الصفقة", "Open the deal"), revealed: true };
      case 'deal': return { tag: t("تمت الصفقة", "Deal closed"), text: t("يتابع فريقنا العقد والتسليم", "Our team is following up on the contract and delivery"), filled: 4, action: null, revealed: true };
      default: return { tag: t("مغلقة", "Closed"), text: t("اعتذرت المحطة عن هذه الفرصة", "The plant declined this opportunity"), filled: 0, action: null, revealed: false };
    }
  };

  const v = {
    user, signedIn, ...tour,
    myCount: mine.filter((m) => m.stage !== 'declined' && m.stage !== 'deal').length,
    subtitle: t(`${filtered.length} ${filtered.length === 1 ? 'فرصة موثّقة' : filtered.length === 2 ? 'فرصتان موثّقتان' : 'فرص موثّقة'} مخبريًا${isPartner ? ' تطابق اهتماماتك' : ''} · هوية المحطات مخفية حتى اتفاقية السرية`, `${filtered.length} lab-verified ${filtered.length === 1 ? 'opportunity' : 'opportunities'}${isPartner ? ' matching your interests' : ''} · plant identities stay hidden until the NDA`),
    q, setQ: (e: React.ChangeEvent<HTMLInputElement>) => setQ(e.target.value),
    product, pick: (k: string) => () => setProduct(k),
    verifiedOnly, toggleVerified: () => setVerifiedOnly((x) => !x),
    exportXlsx: async () => {
      const XLSX = await import('xlsx');
      const rows = filtered.map((o) => ({
        [t("رقم الفرصة", "Opportunity ID")]: o.code, [t("العنوان", "Title")]: d(o.title), [t("المادة", "Material")]: PRODUCT_L[o.product], [t("المنطقة", "Region")]: d(o.region), 'RVI': o.rvi,
        [d(f(o).k1) ?? t("القيمة", "Value")]: f(o).v1, [t("الثقة", "Confidence")]: CONF_L[o.confidence] ?? o.confidence, [t("موثّقة مخبريًا", "Lab-verified")]: o.verified ? t("نعم", "Yes") : t("لا", "No"),
        [t("تاريخ النشر", "Published")]: new Date(o.published_at).toISOString().slice(0, 10),
      }));
      const ws = XLSX.utils.json_to_sheet(rows);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, t("الفرص", "Opportunities"));
      XLSX.writeFile(wb, t("فرص-Reject2Value.xlsx", "Reject2Value-opportunities.xlsx"));
    },
    featured,
    emptyText: opps.length ? t("لا توجد فرص تطابق هذا البحث، جرّب مادة أخرى أو ألغِ التصفية", "No opportunities match this search. Try another material or clear the filter") : t("لا توجد فرص منشورة بعد، وتظهر هنا فور تحقق فريقنا من أول عيّنة ونشرها", "No published opportunities yet. They appear here as soon as our team verifies and publishes the first sample"),
    opps: rest.map((o) => ({
      code: o.code, title: d(o.title), region: t(`محطة تحلية · ${o.region}`, `${d(o.region)} Desalination Plant`), rvi: o.rvi, ring: ring(o.rvi), href: `/market/${o.code}`,
      k1: d(f(o).k1) ?? t("القيمة", "Value"), v1: f(o).v1 ?? '—', conf: CONF_L[o.confidence] ?? o.confidence,
      status: o.verified ? t("موثّقة مخبريًا", "Lab-verified") : t("أولية · بانتظار المختبر", "Preliminary · awaiting lab"), stBg: o.verified ? '#DFF9F3' : '#EEF2F5', stFg: o.verified ? '#0B8F6E' : '#4A5A68',
    })),
    panelNote: !signedIn ? t("سجّل حسابًا لشركتك مجانًا لتبدي اهتمامك وتتابع مسار كل فرصة هنا", "Create a free company account to express interest and follow each opportunity here")
      : isPartner ? t("لم تبدِ اهتمامك بأي فرصة بعد، اختر فرصة واضغط «أبدِ اهتمامك»", "You haven't expressed interest in any opportunity yet. Pick one and press “Express interest”")
      : t("مسار الاهتمامات متاح لحسابات الشركات والمستثمرين", "The interest pipeline is for company and investor accounts"),
    myInterests: mine.filter((m) => m.stage !== 'declined').slice(0, 4).map((m) => ({ id: m.id, code: m.code, href: `/market/${m.code}`, ...stageInfo(m) })),
  };
  return <PartnerView v={v} />;
}
