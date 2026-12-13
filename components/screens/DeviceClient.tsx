'use client';
import { useEffect, useMemo, useState } from 'react';
import { DeviceView } from '@/components/views/DeviceView';
import { useTour } from '@/components/hooks/useTour';
import { postJson } from '@/components/ui/api';
import type { UserVals } from '@/components/ui/user';
import { useLang } from '@/components/ui/lang';

export interface DeviceData {
  ec: number; mg: number; flowH: number; labMg: number | null;
  calibratedAt: string | null; accMg: number | null; accEc: number | null;
}

const fmt = (v: number, d: number) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const arDate = (d: Date) => new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-arab', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
const enDate = (d: Date) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
const accText = (d: number | null, en: boolean) => (en
  ? (d === null ? 'Waiting for the first lab analysis' : `${fmt(d, 1)}% · ${d <= 10 ? 'within ±10%' : d <= 15 ? 'within the ±15% limit' : 'beyond ±15%'}`)
  : (d === null ? 'بانتظار أول تحليل مخبري' : `${fmt(d, 1)}٪ · ${d <= 10 ? 'ضمن ±10٪' : d <= 15 ? 'ضمن الحد الأقصى ±15٪' : 'يتجاوز ±15٪'}`));

/** Live measurement unit. Readings are simulated around the plant's own latest values (as the design states);
 *  calibrations are saved. */
export function DeviceClient({ user, data }: { user: UserVals; data: DeviceData }) {
  const { t, en } = useLang();
  const tour = useTour();
  // deterministic first frame so the server render and the browser hydrate identically
  const noise = (i: number, k: number) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x) - 0.5; };
  const mk = (base: number, amp: number) => Array.from({ length: 30 }, (_, i) => base + Math.sin(i * 0.7) * amp * 0.6 + noise(i, base) * amp);
  const [ec, setEc] = useState(() => mk(data.ec, 0.4));
  const [mg, setMg] = useState(() => mk(data.mg, Math.max(8, data.mg * 0.007)));
  const [fl, setFl] = useState(() => mk(data.flowH, Math.max(2, data.flowH * 0.01)));
  const [calAt, setCalAt] = useState<string | null>(data.calibratedAt);
  const [calBusy, setCalBusy] = useState(false);

  useEffect(() => {
    const push = (arr: number[], base: number, amp: number) => {
      const last = arr[arr.length - 1];
      return arr.slice(1).concat([last + (base - last) * 0.2 + (Math.random() - 0.5) * amp]);
    };
    const t = setInterval(() => {
      setEc((a) => push(a, data.ec, 0.4));
      setMg((a) => push(a, data.mg, Math.max(8, data.mg * 0.007)));
      setFl((a) => push(a, data.flowH, Math.max(2, data.flowH * 0.01)));
    }, 1000);
    return () => clearInterval(t);
  }, [data.ec, data.mg, data.flowH]);

  const spark = (arr: number[]) => {
    const mn = Math.min(...arr), mx = Math.max(...arr), r = mx - mn || 1;
    const pts = arr.map((v, i) => [(i / (arr.length - 1)) * 300, 62 - ((v - mn) / r) * 52]);
    const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
    return { line, area: `${line} L300 70 L0 70 Z` };
  };
  const last = (a: number[]) => a[a.length - 1];
  const t1 = spark(ec), t2 = spark(mg), t3 = spark(fl);
  const cal = useMemo(() => (calAt ? new Date(calAt) : null), [calAt]);
  const calToday = cal ? new Date().toDateString() === cal.toDateString() : false;

  const v = {
    user, ...tour, ago: 1,
    tiles: [
      { name: t("الموصلية", "Conductivity"), unit: 'mS/cm', val: fmt(last(ec), 1), line: t1.line, area: t1.area, note: t("مستقرة · ضمن النطاق الطبيعي", "Steady · within the normal range") },
      { name: t("مغنيسيوم (ISE)", "Magnesium (ISE)"), unit: 'mg/L', val: fmt(last(mg), 0), line: t2.line, area: t2.area, note: data.labMg ? t(`آخر تحليل مخبري: ${fmt(data.labMg, 0)}`, `Latest lab analysis: ${fmt(data.labMg, 0)}`) : t("بانتظار أول تحليل مخبري", "Waiting for the first lab analysis") },
      { name: t("التدفق", "Flow"), unit: 'm³/h', val: fmt(last(fl), 0), line: t3.line, area: t3.area, note: t(`نحو ${fmt(data.flowH * 24, 0)} م³ يوميًا`, `About ${fmt(data.flowH * 24, 0)} m³ a day`) },
    ],
    lastCal: cal ? (calToday ? t("اليوم", "Today") : t(arDate(cal), enDate(cal))) : t("لم تُسجّل بعد", "Not logged yet"),
    calState: cal ? t(`صالحة حتى ${arDate(new Date(cal.getTime() + 14 * 86400000))}`, `Valid until ${enDate(new Date(cal.getTime() + 14 * 86400000))}`) : t("سجّل أول معايرة للجهاز", "Log the device's first calibration"),
    notCal: !calToday, didCal: calToday,
    calibrate: async () => {
      if (calBusy) return;
      setCalBusy(true);
      const r = await postJson<{ calibratedAt: string }>('/api/device', { action: 'calibrate' });
      setCalBusy(false);
      if (r.ok) setCalAt(r.calibratedAt);
    },
    accMg: accText(data.accMg, en), accEc: accText(data.accEc, en),
  };
  return <DeviceView v={v} />;
}
