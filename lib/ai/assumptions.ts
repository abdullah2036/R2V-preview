/**
 * Every constant the AI layer uses, with its source.
 * Values marked [AI repo] are copied from github.com/abdullah2036/reject2valueAI engine/assumptions.yaml
 * and data/reference/saudi_profiles.yaml. Values marked [website, confirm] are calibrations this
 * website adds to turn the engine's numbers into the RVI published on /rvi; the chemistry team
 * should confirm or replace them (same convention as `confirm: true` in the AI repo).
 */

const mean = (a: [number, number]) => (a[0] + a[1]) / 2;

export const A = {
  rejection: {
    // [AI repo] simulation.rejection_* — typical polyamide RO membrane ion rejection (team brief), confirm: true
    divalent: mean([0.985, 0.997]),
    monovalent: mean([0.96, 0.99]),
    hco3: mean([0.95, 0.98]),
    sio2: mean([0.95, 0.99]),
  },
  reuseIrrigation: {
    // [AI repo] FAO I&D Paper 29 (Ayers & Westcot 1985), Table 1
    tdsNoRestriction: 450,
    tdsSlightModerate: 2000,
    sarLow: 3,
    sarHigh: 9,
  },
  recoverMagnesium: {
    priceUsdTLow: [400, 500] as [number, number],          // [AI repo] Ventimiglia et al. 2025, Desalination
    priceUsdTHigh: [1000, 1500] as [number, number],       // [AI repo] Ventimiglia et al. 2025, Desalination
    costEurKgIndustrial: [0.40, 0.45] as [number, number], // [AI repo] Scelfo et al. 2026, Desalination (5,000 t/yr)
    industrialScaleTYr: 5000,                              // [AI repo] Scelfo et al. 2026
    smallScaleCostMultiplier: 3.0,                         // [AI repo] team assumption, confirm: true
    smallScaleTYr: 50,                                     // [AI repo] team assumption, confirm: true
    highPurityMaxCaMgRatio: 0.5,                           // [AI repo] team assumption, confirm: true
    minProductionTYr: 10,                                  // [AI repo] team assumption, confirm: true
    efficiency: 0.80,                                      // [AI repo] team hypothesis #2 (>=80% Mg recovery)
    mgOh2PerMg: 2.4,                                       // [AI repo] stoichiometry 58.32/24.305
  },
  economics: {
    usdToSar: 3.75, // [AI repo] SAMA fixed peg
    eurToUsd: 1.08, // [AI repo] approximate ECB reference rate, confirm: true
  },
  profiles: {
    // [AI repo] saudi_profiles.yaml red_sea_standard_ratio_seawater (Millero et al. 2008 ratios, TDS 41,000)
    redSea: { ca: 480, mg: 1497, na: 12570, k: 465, cl: 22563, so4: 3162, hco3: 146, sio2: 1.5 },
    // [AI repo] api/main.py "riyadh_brackish_plant" example feed (Minjur/Wasia) scaled from its sensors; brackish fallback
    brackish: { ca: 150, mg: 50, na: 250, k: 8, cl: 450, so4: 300, hco3: 250, sio2: 30 },
  },
  defaults: {
    // [AI repo] api/main.py red_sea_swro example: feed EC 54,440 uS/cm, pH 8.33, 30 C, recovery 0.42
    seawater: { feedEcUs: 54440, ph: 8.2, tempC: 30, recovery: 0.42 },
    // [AI repo] api/main.py riyadh_brackish_plant example
    brackish: { feedEcUs: 3227, ph: 7.8, tempC: 33, recovery: 0.75 },
  },

  // ----- [website, confirm] calibrations for the published RVI (lib/ai/rvi.ts) -----
  rvi: {
    weights: { C: 0.35, Q: 0.25, E: 0.25, D: 0.15 }, // published on /rvi
    mineralsMgZero: 1000,      // Mg mg/L scoring 0 for composition (≈ 0.7× Red Sea seawater)
    mineralsMgFull: 2930,      // Mg mg/L scoring 100 (calibrated so the design's 2,640 mg/L scores 85)
    lowPurityFactor: 0.85,     // composition penalty when Ca/Mg ≥ 0.5 (low-purity Mg(OH)2)
    mineralsQFullTYr: 200000,  // Mg(OH)2 t/yr scoring 100 on the log scale from minProductionTYr
    irrigationRecovery: 0.40,  // partial desalination recovery (design: ~4,800 m³/d from 12,000)
    irrigationQZeroM3d: 100,   // deliverable irrigation water scoring 0
    irrigationQFullM3d: 20000, // ... and 100 (log scale)
    irrigationValueSarM3: 3.0, // value of irrigation water delivered to farms
    irrigationCostSarM3: 2.0,  // partial desalination + remineralisation of reject
    labTarget: 10,             // ±% sensor vs lab → D = 100 (published on /rvi)
    labMax: 15,                // ±% → D = 50; beyond → 0 and publishing is blocked (published on /rvi)
    preLabDCap: 70,            // D before any lab result (stability only)
  },
} as const;

export type Ion = 'ca' | 'mg' | 'na' | 'k' | 'cl' | 'so4' | 'hco3' | 'sio2';
export const IONS: Ion[] = ['ca', 'mg', 'na', 'k', 'cl', 'so4', 'hco3', 'sio2'];

export function rejectionOf(ion: Ion): number {
  if (ion === 'ca' || ion === 'mg' || ion === 'so4') return A.rejection.divalent;
  if (ion === 'hco3') return A.rejection.hco3;
  if (ion === 'sio2') return A.rejection.sio2;
  return A.rejection.monovalent;
}
