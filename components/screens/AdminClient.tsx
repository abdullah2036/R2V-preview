'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AdminView } from '@/components/views/AdminView';
import { postJson } from '@/components/ui/api';
import type { UserVals } from '@/components/ui/user';
import type { PipelineData } from '@/lib/data/pipeline';
import { mapColumns, toNumber, headerKey } from '@/lib/ai/columns';
import { useLang } from '@/components/ui/lang';

const fmt = (v: number) => v.toLocaleString('en-US');
const arN = (n: number) => new Intl.NumberFormat('ar-SA-u-nu-arab').format(n);
const plants = (n: number) => (n === 0 ? 'لا محطات' : n === 1 ? 'محطة واحدة' : n === 2 ? 'محطتان' : n <= 10 ? `${arN(n)} محطات` : `${arN(n)} محطة`);
const newPlants = (n: number) => (n === 0 ? 'لا محطات جديدة' : n === 1 ? 'محطة جديدة' : n === 2 ? 'محطتان جديدتان' : n <= 10 ? `${arN(n)} محطات جديدة` : `${arN(n)} محطة جديدة`);

const plantsEn = (n: number) => (n === 0 ? 'No plants' : n === 1 ? '1 plant' : `${n} plants`);
const newPlantsEn = (n: number) => (n === 0 ? 'No new plants' : n === 1 ? '1 new plant' : `${n} new plants`);

export function AdminClient({ user, data }: { user: UserVals; data: PipelineData }) {
  const { t } = useLang();
  const router = useRouter();
  const [matchState, setMatchState] = useState<'idle' | 'busy' | 'done'>(data.match?.allSent ? 'done' : 'idle');
  const [labFile, setLabFile] = useState('');
  const [labResult, setLabResult] = useState('');
  const r = data.revenue;
  const total = r.total || 1;
  const pct = (x: number) => `${((x / total) * 100).toFixed(1)}%`;

  const queue = data.queue.map((q) => {
    const isNew = data.columns.fresh.some((f) => f.code === q.code);
    const verified = !!q.verified;
    const review = !!q.review || q.sub.startsWith('بانتظار إعادة') || q.sub.startsWith('Waiting for re-');
    return {
      ...q, status: isNew ? t(`بانتظار استلام العيّنة · ${q.sub}`, `Waiting to receive the sample · ${q.sub}`) : q.sub,
      chip: isNew ? t("جديدة", "New") : verified ? t("جاهزة للنشر", "Ready to publish") : review ? t("يتطلب مراجعة", "Needs review") : t("في المختبر", "At the lab"),
      chipBg: isNew ? '#EEF2F5' : verified ? '#DFF9F3' : review ? '#FDF1D6' : '#E8F1FC',
      chipFg: isNew ? '#4A5A68' : verified ? '#0B8F6E' : review ? '#8A6316' : '#1971E5',
    };
  });

  const v = {
    user,
    quarter: data.quarter,
    dataNote: t("أرقام حيّة من المنصة", "Live platform figures"),
    kpis: data.kpis,
    queueHref: data.queue[0]?.href ?? '/admin',
    rev: {
      totalText: t(`${fmt(r.total)} ريال`, `SAR ${fmt(r.total)}`),
      aria: t(`توزيع الإيرادات: اشتراك ${Math.round((r.subscriptions / total) * 100)}٪، تقييم ${Math.round((r.evaluation / total) * 100)}٪، عمولة ${Math.round((r.commission / total) * 100)}٪`, `Revenue split: subscriptions ${Math.round((r.subscriptions / total) * 100)}%, assessments ${Math.round((r.evaluation / total) * 100)}%, fees ${Math.round((r.commission / total) * 100)}%`),
      wEval: pct(r.evaluation), wSub: pct(r.subscriptions), wComm: pct(r.commission),
      evaluation: fmt(r.evaluation), subscriptions: fmt(r.subscriptions), commission: fmt(r.commission),
      evalNote: t(`${newPlants(r.newPlants)} × 40,000`, `${newPlantsEn(r.newPlants)} × 40,000`),
      subNote: t(`${plants(r.plants)} × 120,000 سنويًا ÷ ٤ أرباع`, `${plantsEn(r.plants)} × 120,000 a year ÷ 4 quarters`),
      commNote: r.dealsWithValue ? t(`${arN(r.dealsWithValue)} ${r.dealsWithValue === 1 ? 'صفقة' : 'صفقات'} · 5٪ أقل من مليون، 3٪ حتى 10 ملايين، 1٪ فوقها`, `${r.dealsWithValue} ${r.dealsWithValue === 1 ? 'deal' : 'deals'} · 5% under 1M, 3% up to 10M, 1% above`) : t("تُحسب عند إدخال قيمة الصفقة", "Calculated once the deal value is entered"),
    },
    cols: {
      fresh: data.columns.fresh, lab: data.columns.lab, published: data.columns.published, nda: data.columns.nda,
      deal: data.columns.deal.map((d) => ({
        ...d,
        save: async (e: React.FormEvent<HTMLFormElement>) => {
          e.preventDefault();
          const value = toNumber(new FormData(e.currentTarget).get('value'));
          if (!value) return;
          const res = await postJson(`/api/admin/deal-value/${d.id}`, { value });
          if (res.ok) router.refresh();
        },
      })),
    },
    match: data.match,
    matchDisabled: matchState !== 'idle',
    matchLabel: matchState === 'busy' ? t("جاري الإرسال…", "Sending…") : matchState === 'done' ? t("أُرسلت الفرصة إلى الجهات المطابقة", "Opportunity sent to the matched companies") : t("أرسل الفرصة إلى الجهات الثلاث", "Send the opportunity to all three"),
    sendMatches: async () => {
      if (!data.match || matchState !== 'idle') return;
      setMatchState('busy');
      const res = await postJson(`/api/admin/match/${data.match.oppCode}`);
      setMatchState(res.ok ? 'done' : 'idle');
    },
    queue,
    labFile, labResult,
    pickLab: async (e: React.ChangeEvent<HTMLInputElement>) => {
      const f = e.target.files?.[0];
      e.target.value = '';
      if (!f) return;
      setLabFile(f.name); setLabResult(t("جاري المطابقة…", "Matching…"));
      try {
        const XLSX = await import('xlsx');
        const wb = XLSX.read(await f.arrayBuffer(), { type: 'array' });
        const sheet = XLSX.utils.sheet_to_json<unknown[]>(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: true, defval: '' });
        const head = (sheet[0] || []).map(String);
        const map = mapColumns(head).mapping;
        const idx = (f2: string) => map.indexOf(f2 as never);
        const recIdx = head.findIndex((h) => /recovery|استرداد/.test(headerKey(h)));
        const rows = sheet.slice(1).map((row) => ({
          code: String(row[idx('sample_id')] ?? '').trim(),
          mg: toNumber(row[idx('mg')]), ca: toNumber(row[idx('ca')]), ec: toNumber(row[idx('ec')]),
          recoveryPct: recIdx >= 0 ? toNumber(row[recIdx]) : null,
        })).filter((x) => x.code);
        const res = await postJson<{ matched: number }>('/api/admin/lab', { rows });
        setLabResult(res.ok ? t(`${arN(res.matched)} عيّنة مطابقة`, `${res.matched} ${res.matched === 1 ? 'sample' : 'samples'} matched`) : res.error || t("تعذّرت المطابقة", "Matching failed"));
        if (res.ok) router.refresh();
      } catch {
        setLabResult(t("تعذّرت قراءة الملف", "Couldn't read the file"));
      }
    },
  };
  return <AdminView v={v} />;
}
