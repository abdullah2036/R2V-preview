import type { CSSProperties } from 'react';

/** Turn a CSS declaration string ("color: red; border-radius: 4px") into a React style object. */
export function cssText(text: string | undefined | null): CSSProperties {
  const out: Record<string, string> = {};
  for (const decl of String(text ?? '').split(';')) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const k = decl.slice(0, i).trim();
    if (!k) continue;
    const key = k.startsWith('--') ? k : k.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
    out[key] = decl.slice(i + 1).trim();
  }
  return out as CSSProperties;
}
