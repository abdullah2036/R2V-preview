/**
 * The AI layer's entry point: plant samples (+ optional lab result) -> full composition, both value paths,
 * the published RVI, confidence, and plain-Arabic reasons with the source of every number.
 */
import { A, IONS, type Ion } from './assumptions';
import { tdsFromIons, type Composition } from './chemistry';
import { recoverPath, irrigationPath, type RecoverResult, type IrrigationResult, type FaoClass } from './engine';
import { completeSensors, predictComposition, type SensorInput } from './softSensor';
import { rviScore, band as toBand, labScore, linear, logScale, type Band } from './rvi';
import { faoLabel } from './labels';

export { faoLabel };

export interface SampleRow {
  sampleId?: string | null; sampledAt?: string | null;
  mg?: number | null; ca?: number | null; na?: number | null; k?: number | null; cl?: number | null;
  so4?: number | null; hco3?: number | null; sio2?: number | null;
  ec?: number | null;      // reject conductivity, mS/cm
  feedEc?: number | null;  // mS/cm
  ph?: number | null; tempC?: number | null;
  recovery?: number | null; // 0..1
  flow?: number | null;     // reject flow, m³/day
  notes?: string | null; labName?: string | null;
}
export interface LabInput { mg?: number | null; ca?: number | null; ec?: number | null; recoveryPct?: number | null }
export type Source = 'lab' | 'sensor' | 'estimate';
export type Level = 1 | 2 | 3;

export interface PathScore {
  key: 'minerals' | 'irrigation';
  C: number; Q: number; E: number; D: number; rvi: number;
  cost: Level; ret: Level; risk: Level;
}
export interface ReasonPart { t?: string; b?: string; ltr?: string }
export interface Reason { parts: ReasonPart[]; source: Source }

export interface Analysis {
  version: 1;
  plantType: 'seawater' | 'brackish';
  rowCount: number; days: number;
  composition: Record<Ion, { value: number; source: Source; p10?: number; p90?: number }>;
  estimator: 'ml' | 'physics';
  sensors: SensorInput;
  flowM3d: number; flowStabilityPct: number; mgStabilityPct: number; ecMs: number | null;
  mgTheoreticalTpd: number;
  recover: RecoverResult; irrigation: IrrigationResult;
  paths: { minerals: PathScore; irrigation: PathScore };
  recommended: 'minerals' | 'irrigation';
  rvi: number; band: Band;
  confidence: 'pending' | 'high' | 'medium' | 'low';
  lab: null | { mg?: number; ca?: number; ec?: number; recoveryPct?: number; diffs: Partial<Record<'mg' | 'ca' | 'ec', number>>; maxDiffPct: number };
  publishable: boolean;
  mlCheck: null | { mgEstimate: number; diffPct: number };
  reasons: Reason[];
  opportunity: { product: 'mg' | 'irrigation'; title: string };
}

const num = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
const avg = (xs: number[]) => xs.reduce((s, x) => s + x, 0) / xs.length;
const cv = (xs: number[]) => {
  if (xs.length < 2) return null;
  const m = avg(xs);
  if (!m) return null;
  return (Math.sqrt(avg(xs.map((x) => (x - m) ** 2))) / m) * 100;
};
const clip = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));
export const fmt = (v: number, d = 0) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

function level(x: number, lo: number, hi: number): Level { return x < lo ? 1 : x < hi ? 2 : 3; }

function irrigationC(ir: IrrigationResult): number {
  const F = A.reuseIrrigation;
  let c = ir.salinityClass === 'none' ? 100
    : ir.salinityClass === 'slight-moderate' ? 85 - (40 * (ir.productTds - F.tdsNoRestriction)) / (F.tdsSlightModerate - F.tdsNoRestriction)
    : 20;
  if (ir.needsRemineralisation) c *= 0.9;
  return clip(c, 0, 100);
}

export function analyze(input: { rows: SampleRow[]; plantType: 'seawater' | 'brackish'; lab?: LabInput | null; source?: 'excel' | 'manual' | 'sensor' }): Analysis {
  const rows = input.rows;
  const col = (k: keyof SampleRow) => rows.map((r) => r[k]).filter(num) as number[];
  const mgs = col('mg'), flows = col('flow');
  if (!mgs.length) throw new Error('لا توجد قيم للمغنيسيوم في البيانات، أضف عمود المغنيسيوم');
  if (!flows.length) throw new Error('أضف التدفق اليومي (m³/d) لعيّنة واحدة على الأقل');
  const meanOf = (k: keyof SampleRow) => { const xs = col(k); return xs.length ? avg(xs) : null; };

  const flowCv = cv(flows), mgCv = cv(mgs);
  const flowStab = flowCv === null ? 50 : clip(100 - 4 * flowCv, 0, 100);
  const mgStab = mgCv === null ? 50 : clip(100 - 4 * mgCv, 0, 100);
  const stability = Math.round(clip((flowStab + mgStab) / 2, 20, 100));
  const dates = rows.map((r) => r.sampledAt).filter((d): d is string => !!d).map((d) => Date.parse(d)).filter((t) => !Number.isNaN(t));
  const days = dates.length >= 2 ? Math.round((Math.max(...dates) - Math.min(...dates)) / 86400000) + 1 : Math.max(1, rows.length);

  const ecMs = meanOf('ec');
  const sensors = completeSensors({
    plantType: input.plantType,
    rejectEcUs: ecMs ? ecMs * 1000 : undefined,
    feedEcUs: meanOf('feedEc') ? meanOf('feedEc')! * 1000 : undefined,
    rejectPh: meanOf('ph') ?? undefined,
    tempC: meanOf('tempC') ?? undefined,
    recovery: meanOf('recovery') ?? undefined,
  });
  const ss = predictComposition(sensors);

  const measuredSource: Source = input.source === 'sensor' ? 'sensor' : 'lab';
  const composition = {} as Analysis['composition'];
  for (const ion of IONS) {
    const m = meanOf(ion as keyof SampleRow);
    composition[ion] = m !== null
      ? { value: m, source: measuredSource }
      : { value: ss.ions[ion].value, source: 'estimate', p10: ss.ions[ion].p10, p90: ss.ions[ion].p90 };
  }
  const lab = input.lab && (num(input.lab.mg) || num(input.lab.ca) || num(input.lab.ec)) ? input.lab : null;
  let labOut: Analysis['lab'] = null;
  if (lab) {
    const diffs: Partial<Record<'mg' | 'ca' | 'ec', number>> = {};
    const measured = { mg: meanOf('mg'), ca: meanOf('ca'), ec: ecMs };
    for (const k of ['mg', 'ca', 'ec'] as const) {
      const l = lab[k], s = measured[k];
      if (num(l) && l > 0 && num(s)) diffs[k] = Math.round((Math.abs(s - l) / l) * 1000) / 10;
    }
    const maxDiffPct = Object.values(diffs).length ? Math.max(...(Object.values(diffs) as number[])) : 0;
    labOut = { diffs, maxDiffPct, ...(num(lab.mg) && { mg: lab.mg }), ...(num(lab.ca) && { ca: lab.ca }), ...(num(lab.ec) && { ec: lab.ec }), ...(num(lab.recoveryPct) && { recoveryPct: lab.recoveryPct }) };
    if (num(lab.mg)) composition.mg = { value: lab.mg, source: 'lab' };
    if (num(lab.ca)) composition.ca = { value: lab.ca, source: 'lab' };
  }

  const flow = avg(flows);
  const comp = Object.fromEntries(IONS.map((i) => [i, composition[i].value])) as Composition;
  const mg = comp.mg, ca = comp.ca;

  // ML cross-check of the measured magnesium (only meaningful with the trained model)
  let mlCheck: Analysis['mlCheck'] = null;
  let consistencyPenalty = 0;
  if (ss.mode === 'ml' && composition.mg.source !== 'estimate') {
    const diffPct = Math.round((Math.abs(ss.ions.mg.value - mg) / mg) * 1000) / 10;
    mlCheck = { mgEstimate: ss.ions.mg.value, diffPct };
    if (diffPct > A.rvi.labMax) consistencyPenalty = 15;
  }

  const D = labOut
    ? Math.round(0.7 * labScore(labOut.maxDiffPct) + 0.3 * stability)
    : Math.max(0, Math.min(A.rvi.preLabDCap, stability) - consistencyPenalty);

  const recover = recoverPath({ mg, ca }, flow);
  const recoveryPctLab = labOut?.recoveryPct;
  const recoverAdj = recoveryPctLab ? recoverPath({ mg, ca }, flow * (recoveryPctLab / 100 / A.recoverMagnesium.efficiency)) : recover;
  const mC = Math.round(linear(mg, A.rvi.mineralsMgZero, A.rvi.mineralsMgFull) * (recover.highPurity ? 1 : A.rvi.lowPurityFactor));
  const mQ = Math.round(logScale(recoverAdj.tYr, A.recoverMagnesium.minProductionTYr, A.rvi.mineralsQFullTYr));
  const mE = Math.round(clip(recover.margin * 100, 0, 100));
  const confidence: Analysis['confidence'] = !labOut ? 'pending' : labOut.maxDiffPct <= A.rvi.labTarget ? 'high' : labOut.maxDiffPct <= A.rvi.labMax ? 'medium' : 'low';
  const risk: Level = confidence === 'high' ? 1 : confidence === 'low' ? 3 : 2;
  const minerals: PathScore = {
    key: 'minerals', C: mC, Q: mQ, E: mE, D, rvi: rviScore({ C: mC, Q: mQ, E: mE, D }),
    cost: level(recover.costUsdT / recover.priceUsdT, 0.3, 0.6), ret: level(recover.margin, 0.2, 0.5), risk,
  };

  const irrigation = irrigationPath(comp, flow);
  const iC = Math.round(irrigationC(irrigation));
  const iQ = Math.round(logScale(irrigation.volumeM3d, A.rvi.irrigationQZeroM3d, A.rvi.irrigationQFullM3d));
  const iE = Math.round(clip(irrigation.margin * 100, 0, 100));
  const irr: PathScore = {
    key: 'irrigation', C: iC, Q: iQ, E: iE, D, rvi: rviScore({ C: iC, Q: iQ, E: iE, D }),
    cost: level(A.rvi.irrigationCostSarM3 / A.rvi.irrigationValueSarM3, 0.3, 0.6), ret: level(irrigation.margin, 0.2, 0.5), risk,
  };

  const recommended = irr.rvi > minerals.rvi ? 'irrigation' : 'minerals';
  const rvi = recommended === 'minerals' ? minerals.rvi : irr.rvi;
  const band = toBand(rvi);
  const publishable = band === 'publish' && (!labOut || labOut.maxDiffPct <= A.rvi.labMax);
  const mgTheoreticalTpd = Math.round(((mg * flow) / 1e6) * 10) / 10;

  const ratio = mg / A.profiles.redSea.mg;
  const vsSea = ratio < 1.15 ? 'قريب من تركيزه في مياه البحر' : ratio < 1.6 ? 'أعلى من مياه البحر بنحو النصف' : ratio < 2.4 ? 'أي نحو ضعف مياه البحر' : 'أي أكثر من ضعف مياه البحر';
  const stable = (flowCv ?? 0) < 10;
  const reasons: Reason[] = recommended === 'minerals'
    ? [
      { parts: [{ t: 'تركيز المغنيسيوم ' }, { b: fmt(mg) }, { ltr: ' mg/L' }, { t: `، ${vsSea}` }], source: composition.mg.source },
      { parts: [{ t: stable ? 'تدفق ثابت ' : 'تدفق متذبذب ' }, { b: fmt(flow) }, { ltr: ' m³' }, { t: ` يوميًا خلال ${fmt(days)} ${days === 1 ? 'يوم' : days <= 10 ? 'أيام' : 'يومًا'}` }], source: 'sensor' },
      { parts: [{ t: 'الحد النظري ' }, { b: `${fmt(mgTheoreticalTpd, 1)} طن` }, { t: ' مغنيسيوم يوميًا' }], source: 'estimate' },
    ]
    : [
      { parts: [{ t: 'مياه ري بعد تحلية جزئية بملوحة ' }, { ltr: `EC ${fmt(irrigation.productEcDsM, 1)} dS/m` }, { t: ` · ${faoLabel(irrigation.salinityClass)}` }], source: 'estimate' },
      { parts: [{ t: 'نحو ' }, { b: fmt(irrigation.volumeM3d) }, { ltr: ' m³' }, { t: ' يوميًا من مياه الري' }], source: 'estimate' },
      { parts: [{ t: stable ? 'تدفق ثابت ' : 'تدفق متذبذب ' }, { b: fmt(flow) }, { ltr: ' m³' }, { t: ` يوميًا خلال ${fmt(days)} يومًا` }], source: 'sensor' },
    ];

  return {
    version: 1, plantType: input.plantType, rowCount: rows.length, days,
    composition, estimator: ss.mode, sensors,
    flowM3d: flow, flowStabilityPct: Math.round(flowStab), mgStabilityPct: Math.round(mgStab), ecMs,
    mgTheoreticalTpd, recover, irrigation,
    paths: { minerals, irrigation: irr }, recommended, rvi, band, confidence, lab: labOut, publishable, mlCheck, reasons,
    opportunity: recommended === 'minerals'
      ? { product: 'mg', title: stable ? 'مغنيسيوم قابل للاستخلاص بتدفق ثابت' : 'مغنيسيوم عالي التركيز' }
      : { product: 'irrigation', title: 'مياه ري بعد تحلية جزئية' },
  };
}


/** Total dissolved solids of the analysed composition (mg/L). */
export function tdsOf(a: Analysis): number {
  return tdsFromIons(Object.fromEntries(IONS.map((i) => [i, a.composition[i].value])) as Composition);
}
