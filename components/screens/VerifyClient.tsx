'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { VerifyView } from '@/components/views/VerifyView';
import { postJson } from '@/components/ui/api';
import type { UserVals } from '@/components/ui/user';
import { mapColumns, toNumber, headerKey } from '@/lib/ai/columns';
import { useLang } from '@/components/ui/lang';

export interface VerifyData {
  code: string; org: string; status: string; oppCode: string | null; sentCount: number;
  sensor: { mg: number | null; ca: number | null; ec: number | null };
  lab: { mg: number | null; ca: number | null; ec: number | null; rec: number | null };
  rvi: number; recommended: 'minerals' | 'irrigation'; title: string;
  v1: string; v2: string;
  stats: { verified: number; avgDiff: number; remeasured: number };
}

const fmt = (v: number | null, d = 0) => (v === null ? '—' : v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }));
const arPct = (x: number) => `${new Intl.NumberFormat('ar-SA-u-nu-arab', { maximumFractionDigits: 1 }).format(x)}٪`;

export function VerifyClient({ user, data }: { user: UserVals; data: VerifyData }) {
  const { t, d, en } = useLang();
  const pct = (x: number) => (en ? `${fmt(x, 1)}%` : arPct(x));
  const router = useRouter();
  const init = (x: number | null) => (x === null ? '' : String(x));
  const [lab, setLab] = useState({ mg: init(data.lab.mg), ca: init(data.lab.ca), ec: init(data.lab.ec), rec: init(data.lab.rec) });
  const [region, setRegion] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState<{ rvi: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const step = data.status === 'published' ? 2 : data.status === 'verified' ? 1 : 0;

  const n = (s: string) => toNumber(s);
  const diffOf = (k: 'mg' | 'ca' | 'ec') => {
    const l = n(lab[k]), sv = data.sensor[k];
    if (l === null || l <= 0 || sv === null) return null;
    return Math.round((Math.abs(sv - l) / l) * 1000) / 10;
  };
  const diffs = { mg: diffOf('mg'), ca: diffOf('ca'), ec: diffOf('ec') };
  const known = Object.values(diffs).filter((d): d is number => d !== null);
  const maxDiff = known.length ? Math.max(...known) : null;
  const cell = (d: number | null) => d === null
    ? { text: t("أدخل نتيجة المختبر", "Enter the lab result"), color: '#4A5B78' }
    : { text: `${pct(d)} · ${d <= 10 ? t("ضمن ±10٪", "within ±10%") : d <= 15 ? t("ضمن الحد الأقصى ±15٪", "within the ±15% limit") : t("يتجاوز ±15٪", "beyond ±15%")}`, color: d <= 10 ? '#0B8F6E' : d <= 15 ? '#8A6316' : '#A33A22' };

  // server preview of the re-scored RVI (the AI model runs on the server)
  useEffect(() => {
    if (step !== 0 || maxDiff === null) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(async () => {
      const r = await postJson<{ rvi: number }>(`/api/admin/verify/${encodeURIComponent(data.code)}`, { action: 'save', mg: n(lab.mg), ca: n(lab.ca), ec: n(lab.ec), recoveryPct: n(lab.rec) });
      if (r.ok) setPreview({ rvi: r.rvi });
    }, 600);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [lab.mg, lab.ca, lab.ec, lab.rec]); // eslint-disable-line react-hooks/exhaustive-deps

  const verdict = maxDiff === null
    ? { text: t("أدخل نتائج المختبر لمقارنتها بقراءات الحساس", "Enter the lab results to compare them with the sensor readings"), bg: '#F3F7FD', fg: '#3D4F70', dot: '#8FA6D0', rvi: null as number | null, conf: '' }
    : maxDiff <= 10
      ? { text: t("جميع الفروق ضمن المستهدف ±10٪ (الحد الأقصى ±15٪)،", "Every difference is within the ±10% target (±15% maximum),"), bg: '#DFF9F3', fg: '#0B8F6E', dot: '#07DDB9', rvi: preview?.rvi ?? null, conf: t(" بثقة عالية", " with high confidence") }
      : maxDiff <= 15
        ? { text: t("بعض الفروق بين 10٪ و15٪، مقبولة بحد أقصى،", "Some differences are between 10% and 15%, acceptable at the limit,"), bg: '#FFF4DB', fg: '#8A6316', dot: '#E8B04B', rvi: preview?.rvi ?? null, conf: t(" بثقة متوسطة", " with medium confidence") }
        : { text: t(`أعلى فرق ${arPct(maxDiff)} يتجاوز الحد الأقصى ±15٪، لا يمكن الاعتماد · اطلب إعادة القياس`, `The largest difference, ${pct(maxDiff)}, is beyond the ±15% limit, so this can't be approved · request a re-measurement`), bg: '#FDE8E4', fg: '#A33A22', dot: '#E5533D', rvi: null, conf: '' };

  const rec = n(lab.rec);
  const call = async (body: Record<string, unknown>, url = `/api/admin/verify/${encodeURIComponent(data.code)}`) => {
    setBusy(true); setError('');
    const r = await postJson<{ oppCode?: string }>(url, body);
    setBusy(false);
    if (!r.ok) { setError(r.error || t("تعذّر تنفيذ الإجراء", "Couldn't complete that action")); return null; }
    router.refresh();
    return r;
  };

  const st = data.stats;
  const v = {
    user, code: data.code, org: d(data.org),
    title: [t('التحقق المخبري', 'Lab verification'), t("تجهيز الفرصة للنشر", "Preparing the opportunity"), t("تم النشر", "Published")][step],
    at0: step === 0, at1: step === 1, at2: step === 2,
    sensor: { mg: fmt(data.sensor.mg), ca: fmt(data.sensor.ca), ec: fmt(data.sensor.ec, 1) },
    lab, set: (k: keyof typeof lab) => (e: React.ChangeEvent<HTMLInputElement>) => setLab({ ...lab, [k]: e.target.value }),
    diff: { mg: cell(diffs.mg), ca: cell(diffs.ca), ec: cell(diffs.ec) },
    verdict, error, busy,
    recNote: rec === null ? t("أدخل نسبة الاسترداد إن توفرت · تظهر للشركات", "Enter the recovery rate if available · shown to companies") : rec >= 80 ? t("فوق الحد الأدنى 80٪ · تظهر للشركات", "Above the 80% minimum · shown to companies") : t("أقل من الحد الأدنى 80٪ · تظهر للشركات", "Below the 80% minimum · shown to companies"),
    recColor: rec === null ? '#4A5B78' : rec >= 80 ? '#0B8F6E' : '#A33A22',
    approveLabel: busy ? t("لحظة…", "One moment…") : t("اعتمد النتائج وجهّز الفرصة", "Approve the results and prepare the opportunity"),
    remeasureLabel: t("اطلب إعادة القياس", "Request a re-measurement"),
    approve: () => call({ action: 'approve', mg: n(lab.mg), ca: n(lab.ca), ec: n(lab.ec), recoveryPct: rec }),
    remeasure: () => call({ action: 'remeasure' }),
    pickLab: async (e: React.ChangeEvent<HTMLInputElement>) => {
      const f = e.target.files?.[0]; e.target.value = '';
      if (!f) return;
      try {
        const XLSX = await import('xlsx');
        const wb = XLSX.read(await f.arrayBuffer(), { type: 'array' });
        const sheet = XLSX.utils.sheet_to_json<unknown[]>(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: true, defval: '' });
        const head = (sheet[0] || []).map(String);
        const map = mapColumns(head).mapping;
        const at = (f2: string) => map.indexOf(f2 as never);
        const recIdx = head.findIndex((h) => /recovery|استرداد/.test(headerKey(h)));
        const row = sheet.slice(1).find((r) => String(r[at('sample_id')] ?? '').trim() === data.code) ?? sheet[1];
        if (!row) { setError(t("الملف لا يحتوي صفوفًا", "The file has no rows")); return; }
        const pick = (i: number) => (i >= 0 && toNumber(row[i]) !== null ? String(toNumber(row[i])) : '');
        setLab({ mg: pick(at('mg')) || lab.mg, ca: pick(at('ca')) || lab.ca, ec: pick(at('ec')) || lab.ec, rec: pick(recIdx) || lab.rec });
      } catch { setError(t("تعذّرت قراءة ملف المختبر", "Couldn't read the lab file")); }
    },
    region, setRegion: (e: React.ChangeEvent<HTMLInputElement>) => setRegion(e.target.value),
    previewCode: data.oppCode ?? t("OPP-جديد", "OPP-new"),
    preview: { title: d(data.title), rvi: data.rvi, v1: data.v1, v2: data.v2, v3: data.lab.rec !== null ? t(`استرداد مثبت مخبريًا ${fmt(data.lab.rec)}٪`, `Lab-proven recovery ${fmt(data.lab.rec)}%`) : t("موثّقة مخبريًا", "Lab-verified") },
    publishLabel: busy ? t("جاري النشر…", "Publishing…") : t("انشر الفرصة بدون اسم المحطة", "Publish without the plant name"),
    publish: () => (region.trim() ? call({ region }, `/api/admin/publish/${encodeURIComponent(data.code)}`) : setError(t("حدّد المنطقة التي تظهر للشركات", "Set the region companies will see"))),
    publishedText: data.sentCount ? t(`وصلت إلى ${data.sentCount} ${data.sentCount === 1 ? 'شركة مطابقة' : data.sentCount === 2 ? 'شركتين مطابقتين' : 'شركات مطابقة'}، وسنبلغ المحطة فور ورود أي اهتمام`, `Sent to ${data.sentCount} matched ${data.sentCount === 1 ? 'company' : 'companies'}. We will tell the plant the moment anyone shows interest`) : t("نُشرت في سوق الفرص، وسنبلغ المحطة فور ورود أي اهتمام", "Published in the marketplace. We will tell the plant the moment anyone shows interest"),
    oppHref: data.oppCode ? `/market/${data.oppCode}` : '/market',
    stats: {
      verified: st.verified, avgDiff: Math.round(st.avgDiff), remeasured: st.remeasured,
      wVerified: `${Math.min(100, st.verified * 10)}%`, wAvg: `${Math.min(100, st.avgDiff * 10)}%`, wRemeasured: `${Math.min(100, st.remeasured * 10)}%`,
    },
  };
  return <VerifyView v={v} />;
}
