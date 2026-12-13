/** Decision-engine paths — TypeScript port of reject2valueAI engine/paths.py (recover, FAO classes),
 *  plus the website's "irrigation water after partial desalination" path from the design. */
import { A } from './assumptions';
import { permeate, tdsFromIons, sar, ecFromTdsFao, type Composition } from './chemistry';

const mean = (a: readonly [number, number]) => (a[0] + a[1]) / 2;
const clip = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

export interface RecoverResult {
  tYr: number; highPurity: boolean; priceUsdT: number; costUsdT: number; margin: number;
  netSarYr: number; revenueSarYr: number; feasible: boolean;
}

/** Mg(OH)2 recovery by NaOH precipitation at pH 11 (engine/paths.py recover_path). */
export function recoverPath(c: { mg: number; ca: number }, rejectFlowM3d: number): RecoverResult {
  const R = A.recoverMagnesium;
  const tYr = (c.mg * rejectFlowM3d * 365 * R.mgOh2PerMg * R.efficiency) / 1e6;
  const highPurity = c.ca / Math.max(c.mg, 1e-9) < R.highPurityMaxCaMgRatio;
  const priceUsdT = highPurity ? mean(R.priceUsdTHigh) : mean(R.priceUsdTLow);
  const baseCost = mean(R.costEurKgIndustrial) * 1000 * A.economics.eurToUsd;
  const frac = clip(Math.log(R.industrialScaleTYr / Math.max(tYr, 1e-9)) / Math.log(R.industrialScaleTYr / R.smallScaleTYr), 0, 1);
  const costUsdT = baseCost * (1 + (R.smallScaleCostMultiplier - 1) * frac);
  const margin = (priceUsdT - costUsdT) / priceUsdT;
  const netUsd = (priceUsdT - costUsdT) * tYr;
  return {
    tYr, highPurity, priceUsdT, costUsdT, margin,
    netSarYr: netUsd * A.economics.usdToSar,
    revenueSarYr: priceUsdT * tYr * A.economics.usdToSar,
    feasible: netUsd > 0 && tYr >= R.minProductionTYr,
  };
}

export type FaoClass = 'none' | 'slight-moderate' | 'severe';

/** FAO-29 restriction class from TDS (salinity) and SAR (sodicity) — engine/paths.py _fao_class. */
export function faoClass(tds: number, sarValue: number): FaoClass {
  const F = A.reuseIrrigation;
  const t = tds <= F.tdsNoRestriction ? 0 : tds <= F.tdsSlightModerate ? 1 : 2;
  const s = sarValue < F.sarLow ? 0 : sarValue <= F.sarHigh ? 1 : 2;
  return (['none', 'slight-moderate', 'severe'] as const)[Math.max(t, s)];
}

export interface IrrigationResult {
  volumeM3d: number; productTds: number; productEcDsM: number; productSar: number;
  salinityClass: FaoClass; needsRemineralisation: boolean; rawClass: FaoClass; margin: number;
}

/** Irrigation water from a partial-desalination pass on the reject (design: "مياه ري بعد تحلية جزئية"). */
export function irrigationPath(reject: Composition, rejectFlowM3d: number): IrrigationResult {
  const W = A.rvi;
  const product = permeate(reject);
  const productTds = tdsFromIons(product);
  const productSar = sar(product);
  const salinityClass = faoClass(productTds, 0);
  return {
    volumeM3d: Math.round(rejectFlowM3d * W.irrigationRecovery),
    productTds,
    productEcDsM: ecFromTdsFao(productTds),
    productSar,
    salinityClass,
    needsRemineralisation: productSar > A.reuseIrrigation.sarHigh,
    rawClass: faoClass(tdsFromIons(reject), sar(reject)),
    margin: (W.irrigationValueSarM3 - W.irrigationCostSarM3) / W.irrigationValueSarM3,
  };
}
