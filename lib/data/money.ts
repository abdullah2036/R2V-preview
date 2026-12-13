/** Prices from the pricing page (P_Pricing): evaluation fee, plant subscription, success commission tiers. */
export const EVALUATION_FEE = 40000;
export const SUBSCRIPTION_YEAR = 120000;

/** Success commission paid by the partner at contract signature: < 1M SAR 5 %, 1–10M 3 %, > 10M 1 %. */
export function commissionRate(value: number): number {
  if (value < 1_000_000) return 0.05;
  if (value <= 10_000_000) return 0.03;
  return 0.01;
}

export function commission(value: number): number {
  return Math.round(Math.max(0, value) * commissionRate(value));
}

/** Current calendar quarter in Arabia Standard Time. */
export function currentQuarter(now = new Date()): { start: Date; end: Date; label: string; labelEn: string } {
  const k = new Date(now.getTime() + 3 * 3600 * 1000);
  const y = k.getUTCFullYear(), q = Math.floor(k.getUTCMonth() / 3);
  const start = new Date(Date.UTC(y, q * 3, 1) - 3 * 3600 * 1000);
  const end = new Date(Date.UTC(y, q * 3 + 3, 1) - 3 * 3600 * 1000);
  const names = ['الأول', 'الثاني', 'الثالث', 'الرابع'];
  const yAr = new Intl.NumberFormat('ar-SA-u-nu-arab', { useGrouping: false }).format(y);
  return { start, end, label: `الربع ${names[q]} ${yAr}`, labelEn: `Q${q + 1} ${y}` };
}
