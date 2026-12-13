/** Browser-safe labels for AI results (no server-only imports here). */
import type { FaoClass } from './engine';

export function faoLabel(c: FaoClass): string {
  return c === 'none' ? 'دون قيود حسب معايير FAO' : c === 'slight-moderate' ? 'قيود خفيفة إلى متوسطة' : 'قيود شديدة حسب معايير FAO';
}
