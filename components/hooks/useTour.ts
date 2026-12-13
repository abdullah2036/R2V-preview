'use client';
import { useEffect, useState } from 'react';

/** The design's "جولة سريعة" tip: shown until dismissed; "تخطّ الجولة" hides it on every page. */
export function useTour() {
  const [tip, setTip] = useState(false);
  useEffect(() => {
    let off = false;
    try { off = localStorage.getItem('rv-tour') === 'off'; } catch {}
    setTip(!off);
  }, []);
  return {
    tip,
    okTip: () => setTip(false),
    skipTour: () => { try { localStorage.setItem('rv-tour', 'off'); } catch {} setTip(false); },
  };
}
