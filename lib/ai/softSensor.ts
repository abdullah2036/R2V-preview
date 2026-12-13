/**
 * Soft sensor (ML): estimate the reject's full ionic composition from cheap online sensors.
 * TypeScript inference for the LightGBM models trained in github.com/abdullah2036/reject2valueAI
 * (ml/soft_sensor, "Mode A — sensors only"). The trained boosters are exported once with
 * `python ml/export_soft_sensor.py <path-to-reject2valueAI>` into ml/soft-sensor-modeA.json.gz.
 * Without that file the repo's own physics baseline (feed profile × concentration factor) is used.
 */
import { A, IONS, type Ion } from './assumptions';
import { concentrationFactor, tdsFromEcFao } from './chemistry';

// ---------------------------------------------------------------- LightGBM tree evaluation
/** A flattened LightGBM tree. Node i is a leaf when f[i] < 0 (value v[i]); otherwise it splits on
 *  feature f[i] at threshold t[i] (go left when x <= t), children l[i]/r[i]; m[i] = default_left | missing_type << 1
 *  where missing_type is 0 None, 1 Zero, 2 NaN (LightGBM NumericalDecision semantics). */
export interface FlatTree { f: number[]; t: number[]; l: number[]; r: number[]; v: number[]; m: number[] }
export interface Booster { trees: FlatTree[] }

const K_ZERO = 1e-35;

export function predictTree(tr: FlatTree, x: ArrayLike<number>): number {
  let i = 0;
  while (tr.f[i] >= 0) {
    let fv = x[tr.f[i]];
    const mt = tr.m[i] >> 1;
    const defaultLeft = (tr.m[i] & 1) === 1;
    let left: boolean;
    if (Number.isNaN(fv) && mt !== 2) fv = 0;
    if ((mt === 1 && Math.abs(fv) <= K_ZERO) || (mt === 2 && Number.isNaN(fv))) left = defaultLeft;
    else left = fv <= tr.t[i];
    i = left ? tr.l[i] : tr.r[i];
  }
  return tr.v[i];
}

export function predictBooster(b: Booster, x: ArrayLike<number>): number {
  let s = 0;
  for (const tr of b.trees) s += predictTree(tr, x);
  return s;
}

// ---------------------------------------------------------------- model file
export interface SoftSensorModel {
  format: 'r2v-lgbm-1';
  mode: 'A';
  features: string[];
  median: Partial<Record<Ion, Booster>>;
  q10: Partial<Record<'mg' | 'ca', Booster>>;
  q90: Partial<Record<'mg' | 'ca', Booster>>;
  q_margin: Partial<Record<'mg' | 'ca', number>>;
  exported_at?: string;
  source?: string;
}

let cached: SoftSensorModel | null | undefined;

export function loadModel(): SoftSensorModel | null {
  if (cached !== undefined) return cached;
  // the preview runs in the browser and ships no trained model file: the physics baseline is used, as on the platform
  cached = null;
  return cached;
}

/** Replace the loaded model (pass null to reload from disk). */
export function setModel(m: SoftSensorModel | null | undefined) { cached = m; }

// ---------------------------------------------------------------- features (predict.py build_features, Mode A)
export interface SensorInput {
  rejectEcUs: number; rejectPh: number; tempC: number; feedEcUs: number; recovery: number;
  plantType: 'seawater' | 'brackish';
}

export function buildFeaturesA(s: SensorInput): Record<string, number> {
  const cf = 1 / (1 - s.recovery);
  const ecRatio = s.rejectEcUs / s.feedEcUs;
  return {
    m_reject_ec: s.rejectEcUs, m_reject_ph: s.rejectPh, m_temp_c: s.tempC, m_feed_ec: s.feedEcUs, m_recovery: s.recovery,
    is_seawater: s.plantType === 'seawater' ? 1 : 0,
    cf,
    log_reject_ec: Math.log10(s.rejectEcUs),
    log_feed_ec: Math.log10(s.feedEcUs),
    ec_ratio: ecRatio,
    ec_ratio_over_cf: ecRatio / cf,
    tds_fao_reject: tdsFromEcFao(s.rejectEcUs),
  };
}

// ---------------------------------------------------------------- prediction
export interface IonEstimate { value: number; p10?: number; p90?: number }
export interface SoftSensorResult { mode: 'ml' | 'physics'; ions: Record<Ion, IonEstimate> }

export function predictComposition(s: SensorInput, model: SoftSensorModel | null = loadModel()): SoftSensorResult {
  if (model) {
    const feats = buildFeaturesA(s);
    const x = model.features.map((n) => (n in feats ? feats[n] : NaN));
    const off = Math.log(s.rejectEcUs); // Mode A physics prior: log(reject EC)
    const ions = {} as Record<Ion, IonEstimate>;
    for (const t of IONS) {
      const b = model.median[t];
      if (!b) continue;
      ions[t] = { value: Math.exp(predictBooster(b, x) + off) };
    }
    for (const t of ['mg', 'ca'] as const) {
      const lo = model.q10[t], hi = model.q90[t];
      if (!lo || !hi || !ions[t]) continue;
      const mg = model.q_margin[t] ?? 0;
      ions[t].p10 = Math.min(Math.exp(predictBooster(lo, x) - mg + off), ions[t].value);
      ions[t].p90 = Math.max(Math.exp(predictBooster(hi, x) + mg + off), ions[t].value);
    }
    if (IONS.every((t) => ions[t])) return { mode: 'ml', ions };
  }
  return physicsBaseline(s);
}

/** reject2valueAI ml/soft_sensor/train.py `baseline` (Mode A): typical feed × concentration factor,
 *  with the feed profile scaled to the measured feed conductivity. ±15 % band. */
export function physicsBaseline(s: SensorInput): SoftSensorResult {
  const sea = s.plantType === 'seawater';
  const profile = sea ? A.profiles.redSea : A.profiles.brackish;
  const refFeedEc = sea ? A.defaults.seawater.feedEcUs : A.defaults.brackish.feedEcUs;
  const scale = s.feedEcUs > 0 ? s.feedEcUs / refFeedEc : 1;
  const ions = {} as Record<Ion, IonEstimate>;
  for (const t of IONS) {
    const v = profile[t] * scale * concentrationFactor(t, s.recovery);
    ions[t] = { value: v, p10: v * 0.85, p90: v * 1.15 };
  }
  return { mode: 'physics', ions };
}

/** Fill sensor inputs a plant didn't report with the plant type's typical operating values. */
export function completeSensors(p: Partial<SensorInput> & { plantType: 'seawater' | 'brackish' }): SensorInput {
  const d = p.plantType === 'seawater' ? A.defaults.seawater : A.defaults.brackish;
  const feedEcUs = p.feedEcUs && p.feedEcUs > 0 ? p.feedEcUs : d.feedEcUs;
  let recovery = p.recovery && p.recovery > 0.1 && p.recovery < 0.98 ? p.recovery : undefined;
  if (!recovery && p.rejectEcUs && p.rejectEcUs > feedEcUs) recovery = Math.min(0.9, Math.max(0.2, 1 - feedEcUs / p.rejectEcUs));
  recovery = recovery ?? d.recovery;
  const rejectEcUs = p.rejectEcUs && p.rejectEcUs > 0 ? p.rejectEcUs : feedEcUs / (1 - recovery);
  return {
    rejectEcUs, feedEcUs, recovery,
    rejectPh: p.rejectPh && p.rejectPh >= 4 && p.rejectPh <= 11 ? p.rejectPh : d.ph,
    tempC: p.tempC !== undefined && p.tempC >= 0 && p.tempC <= 60 ? p.tempC : d.tempC,
    plantType: p.plantType,
  };
}
