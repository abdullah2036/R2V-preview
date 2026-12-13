/** Water chemistry helpers — TypeScript port of reject2valueAI simulation/chemistry.py and ro_model.py. */
import { IONS, rejectionOf, type Ion } from './assumptions';

export type Composition = Record<Ion, number>;

const MW: Record<Ion, number> = { ca: 40.078, mg: 24.305, na: 22.99, k: 39.098, cl: 35.453, so4: 96.06, hco3: 61.017, sio2: 60.08 };
const CHARGE: Record<Ion, number> = { ca: 2, mg: 2, na: 1, k: 1, cl: -1, so4: -2, hco3: -1, sio2: 0 };

/** mg/L -> meq/L (absolute charge). */
export function meq(c: Partial<Composition>, ion: Ion): number {
  return ((c[ion] ?? 0) / MW[ion]) * Math.abs(CHARGE[ion]);
}

/** Sum-of-constituents TDS (USGS convention: HCO3 counted as CO3, factor 0.4917). */
export function tdsFromIons(c: Partial<Composition>): number {
  return (['ca', 'mg', 'na', 'k', 'cl', 'so4', 'sio2'] as Ion[]).reduce((s, i) => s + (c[i] ?? 0), 0) + 0.4917 * (c.hco3 ?? 0);
}

/** Sodium adsorption ratio (meq/L). */
export function sar(c: Partial<Composition>): number {
  return meq(c, 'na') / Math.sqrt(Math.max((meq(c, 'ca') + meq(c, 'mg')) / 2, 1e-9));
}

/** FAO-29: TDS = EC(dS/m) × 640 below 5 dS/m, × 800 above. EC in µS/cm. */
export function tdsFromEcFao(ecUs: number): number {
  const ds = ecUs / 1000;
  return ds < 5 ? ds * 640 : ds * 800;
}

/** Inverse of tdsFromEcFao → EC in dS/m (= mS/cm). */
export function ecFromTdsFao(tds: number): number {
  return tds / 640 < 5 ? tds / 640 : tds / 800;
}

/** Concentration factor of one ion across an RO stage at recovery r. */
export function concentrationFactor(ion: Ion, r: number): number {
  const sp = 1 - rejectionOf(ion);
  return (1 - r * sp) / (1 - r);
}

/** Permeate of an RO pass: C × salt passage. */
export function permeate(feed: Composition): Composition {
  const out = {} as Composition;
  for (const i of IONS) out[i] = feed[i] * (1 - rejectionOf(i));
  return out;
}

/** Reject composition from a feed profile at recovery r. */
export function concentrate(feed: Composition, r: number): Composition {
  const out = {} as Composition;
  for (const i of IONS) out[i] = feed[i] * concentrationFactor(i, r);
  return out;
}
