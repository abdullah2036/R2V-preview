'use client';
import { useCallback, useRef, useState } from 'react';

/**
 * Six single-digit boxes that behave like one code field: typing advances, Backspace goes back,
 * pasting a whole code fills every box. Calls onComplete when all digits are present.
 */
export function useCodeBoxes(onComplete?: (code: string) => void, length = 6) {
  const [digits, setDigits] = useState<string[]>(() => Array(length).fill(''));
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const set = useCallback((next: string[]) => {
    setDigits(next);
    if (next.every((d) => d) && onComplete) onComplete(next.join(''));
  }, [onComplete]);

  const fill = (from: number, text: string) => {
    const clean = text.replace(/[^\d٠-٩]/g, '').replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
    if (!clean) return;
    const next = [...digits];
    let i = from;
    for (const ch of clean) { if (i >= length) break; next[i++] = ch; }
    set(next);
    refs.current[Math.min(i, length - 1)]?.focus();
  };

  const box = (i: number) => ({
    ref: (el: HTMLInputElement | null) => { refs.current[i] = el; },
    value: digits[i],
    autoComplete: i === 0 ? 'one-time-code' : 'off',
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      if (!val) { const next = [...digits]; next[i] = ''; setDigits(next); return; }
      fill(i, val.slice(-1) === digits[i] ? val.slice(0, 1) : val);
    },
    onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Backspace' && !digits[i] && i > 0) {
        const next = [...digits]; next[i - 1] = ''; setDigits(next); refs.current[i - 1]?.focus(); e.preventDefault();
      }
    },
    onPaste: (e: React.ClipboardEvent<HTMLInputElement>) => { e.preventDefault(); fill(i, e.clipboardData.getData('text')); },
  });

  return {
    code: digits.join(''),
    complete: digits.every((d) => d),
    box,
    reset: () => { setDigits(Array(length).fill('')); refs.current[0]?.focus(); },
    focus: () => refs.current[0]?.focus(),
  };
}
