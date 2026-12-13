'use client';
import { useEffect, useRef, useState } from 'react';

/** Poll a JSON endpoint (every 15 s and when the tab regains focus) so the other party's actions appear live. */
export function useLive<T>(url: string, initial: T, pick: (json: Record<string, unknown>) => T, ms = 15000) {
  const [data, setData] = useState<T>(initial);
  const pickRef = useRef(pick);
  pickRef.current = pick;
  useEffect(() => { setData(initial); }, [initial]);
  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const r = await fetch(url, { cache: 'no-store' });
        if (!r.ok) return;
        const j = await r.json();
        if (alive && j.ok) setData(pickRef.current(j));
      } catch { /* offline: keep the last data */ }
    };
    const t = setInterval(load, ms);
    const onFocus = () => { if (document.visibilityState === 'visible') void load(); };
    document.addEventListener('visibilitychange', onFocus);
    return () => { alive = false; clearInterval(t); document.removeEventListener('visibilitychange', onFocus); };
  }, [url, ms]);
  return [data, setData] as const;
}
