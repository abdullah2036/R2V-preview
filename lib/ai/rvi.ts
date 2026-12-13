/** The Reject Value Index exactly as published on /rvi: RVI = 0.35·C + 0.25·Q + 0.25·E + 0.15·D. */
import { A } from './assumptions';

export interface Components { C: number; Q: number; E: number; D: number }
export type Band = 'low' | 'study' | 'publish';

const clip100 = (x: number) => Math.min(100, Math.max(0, x));

export function rviScore(c: Components): number {
  const w = A.rvi.weights;
  return Math.round(w.C * c.C + w.Q * c.Q + w.E * c.E + w.D * c.D);
}

/** 0–49 not published · 50–69 needs more study · 70–100 published after lab verification. */
export function band(rvi: number): Band {
  return rvi < 50 ? 'low' : rvi < 70 ? 'study' : 'publish';
}

/** D from the sensor-vs-lab difference: ≤10 % → 100, 15 % → 50, > 15 % → 0 (linear between). */
export function labScore(diffPct: number): number {
  const { labTarget, labMax } = A.rvi;
  const d = Math.abs(diffPct);
  if (d <= labTarget) return 100;
  if (d > labMax) return 0;
  return Math.round(100 - ((d - labTarget) / (labMax - labTarget)) * 50);
}

/** Linear score between a zero point and a full point. */
export function linear(x: number, zero: number, full: number): number {
  return clip100(((x - zero) / (full - zero)) * 100);
}

/** Log-scale score between a zero point and a full point. */
export function logScale(x: number, zero: number, full: number): number {
  if (x <= zero) return 0;
  return clip100((Math.log10(x / zero) / Math.log10(full / zero)) * 100);
}
