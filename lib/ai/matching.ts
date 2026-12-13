/** Smart matching (broker): rank partners for an opportunity by what they showed interest in before. */
export type Product = 'mg' | 'ca' | 'nacl' | 'irrigation';
export interface PartnerHistory { id: string; history: { product: Product; region: string }[] }

export function rankPartners(opp: { product: Product; region: string }, partners: PartnerHistory[]): { partnerId: string; score: number }[] {
  const scored = partners.map((p, order) => {
    let score = 60;
    if (p.history.length) score += 5;
    const sameProduct = p.history.filter((h) => h.product === opp.product);
    if (sameProduct.length) score += 20 + Math.min(4, sameProduct.length - 1) * 2;
    if (sameProduct.some((h) => h.region === opp.region)) score += 8;
    else if (p.history.some((h) => h.region === opp.region)) score += 4;
    return { partnerId: p.id, score: Math.min(98, score), order };
  });
  return scored.sort((a, b) => b.score - a.score || a.order - b.order).map(({ partnerId, score }) => ({ partnerId, score }));
}
