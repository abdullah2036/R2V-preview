'use client';
/**
 * Landing page motion. Everything that changes every frame (scroll parallax, shape morph, score count-up,
 * progress bars) is written straight to the DOM or done in CSS, so React only re-renders on real events
 * (a station change, a card flip, a section coming into view). That keeps scrolling smooth on phones.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { LandingView } from '@/components/views/LandingView';

const STATION_MS = 4400;
const MORPH_MS = 1700;
const SHAPES = [
  'M200 40 C200 40 90 180 90 250 A110 110 0 0 0 310 250 C310 180 200 40 200 40 Z',
  'M270 120 H310 V330 H90 V200 L150 170 V215 L210 180 V215 L270 180 Z',
  'M200 70 L320 140 V270 L200 340 L80 270 V140 Z',
];
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const easeInOut = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

let sampled: [number, number][][] | null = null;
/** Sample each outline into the same number of points so one can morph into another. */
function shapePoints(): [number, number][][] {
  if (sampled) return sampled;
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden');
  document.body.appendChild(svg);
  sampled = SHAPES.map((d) => {
    const el = document.createElementNS(ns, 'path');
    el.setAttribute('d', d);
    svg.appendChild(el);
    const L = el.getTotalLength();
    const pts: [number, number][] = [];
    for (let i = 0; i < 96; i++) { const q = el.getPointAtLength((L * i) / 96); pts.push([q.x, q.y]); }
    return pts;
  });
  svg.remove();
  return sampled;
}

export function LandingClient() {
  const [fallback, setFallback] = useState(false);
  const [sayOn, setSayOn] = useState('');
  const [fanOn, setFanOn] = useState('');
  const [endOn, setEndOn] = useState('');
  const [flipped, setFlipped] = useState(-1);
  const [st, setSt] = useState(0);
  const [started, setStarted] = useState(false);
  const [autoDone, setAutoDone] = useState(false);
  const [cycle, setCycle] = useState(0);
  const [detOn, setDetOn] = useState(0);

  const heroRef = useRef<HTMLDivElement>(null);
  const shapeB = useRef<SVGPathElement>(null);
  const shapeG = useRef<SVGPathElement>(null);
  const scoreRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLElement>(null);
  const m = useRef({ st: 0, started: false, autoDone: false, morphing: false, counting: false, counted: false, auto: 0, morphRaf: 0, countRaf: 0 });

  const goStation = useCallback((i: number, manual = false) => {
    const s = m.current;
    if (manual) { window.clearTimeout(s.auto); s.autoDone = true; setAutoDone(true); }
    const from = s.st;
    if (i === from && !s.morphing && s.started) return;
    cancelAnimationFrame(s.morphRaf);
    s.st = i; s.morphing = true;
    setSt(i); setCycle((c) => c + 1); setDetOn(-1);
    const pts = shapePoints(), a = pts[from], b = pts[i];
    const t0 = performance.now();
    let detShown = false;
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / MORPH_MS), e = easeInOut(k);
      let d = '';
      for (let j = 0; j < a.length; j++) {
        d += (j ? 'L' : 'M') + (a[j][0] + (b[j][0] - a[j][0]) * e).toFixed(1) + ' ' + (a[j][1] + (b[j][1] - a[j][1]) * e).toFixed(1);
      }
      d += 'Z';
      shapeB.current?.setAttribute('d', d);
      shapeG.current?.setAttribute('d', d);
      const gold = (i === 2 ? k : 0) + (from === 2 ? 1 - k : 0);
      if (shapeG.current) shapeG.current.style.opacity = gold.toFixed(3);
      if (!detShown && k > 0.85) { detShown = true; setDetOn(i); }
      if (k < 1) s.morphRaf = requestAnimationFrame(step); else s.morphing = false;
    };
    s.morphRaf = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    const s = m.current;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // hero drifts down and fades as you scroll into the next section
    let ticking = false, lastP1 = -1;
    const measure = () => {
      ticking = false;
      const hero = heroRef.current, s2 = document.getElementById('s2');
      if (!hero || !s2) return;
      const H = window.innerHeight || 800;
      const doc = document.scrollingElement || document.documentElement;
      const y = window.scrollY || doc.scrollTop || 0;
      const scrollable = doc.scrollHeight > H + 200;
      const top2 = s2.getBoundingClientRect().top + y;
      const p1 = scrollable ? clamp01(y / Math.max(1, top2 * 0.9)) : 0;
      if (p1 === lastP1) return;
      lastP1 = p1;
      hero.style.transform = p1 ? `translateY(${Math.round(p1 * 90)}px)` : '';
      hero.style.opacity = p1 ? (1 - 0.8 * p1).toFixed(3) : '';
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(measure); } };
    if (!still) {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      measure();
    }

    // score ring counts up to the example RVI
    const countUp = () => {
      const score = scoreRef.current, num = numRef.current;
      if (s.counting || !score || !num) return;
      s.counting = true; s.counted = true;
      const paint = (f: number) => {
        const deg = Math.round(82 * 3.6 * f);
        score.style.background = `conic-gradient(#07DDB9 0deg, #3FBFFF ${deg}deg, rgba(255,255,255,.1) ${deg}deg 360deg)`;
        num.textContent = String(Math.round(82 * f));
      };
      if (still) { paint(1); s.counting = false; return; }
      const t0 = performance.now();
      const step = (now: number) => {
        const k = Math.min(1, (now - t0) / 1800);
        paint(1 - Math.pow(1 - k, 3));
        if (k < 1) s.countRaf = requestAnimationFrame(step); else s.counting = false;
      };
      paint(0);
      s.countRaf = requestAnimationFrame(step);
    };

    // the three stations play on their own until the visitor picks one
    const startStations = () => {
      if (s.started) return;
      s.started = true;
      setStarted(true); setCycle((c) => c + 1);
      const next = () => {
        if (s.autoDone) return;
        goStation((s.st + 1) % 3);
        s.auto = window.setTimeout(next, STATION_MS);
      };
      s.auto = window.setTimeout(next, STATION_MS);
    };

    let countT = 0;
    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver((entries) => {
        for (const e of entries) {
          const id = (e.target as HTMLElement).id;
          if (id === 'score') { if (e.isIntersecting) { window.clearTimeout(countT); countT = window.setTimeout(countUp, 700); } }
          else if (id === 'journey') { if (e.intersectionRatio >= 0.35) startStations(); }
          else if (id === 'endT') { if (e.intersectionRatio >= 0.35) setEndOn('on'); }
          else if (id === 'fan') { if (e.intersectionRatio >= 0.5) setFanOn('on'); else if (!e.isIntersecting) setFanOn(''); }
          else if (id === 'say') { if (e.isIntersecting) setSayOn('on'); }
        }
      }, { threshold: [0, 0.3, 0.35, 0.5] });
      for (const id of ['say', 'score', 'fan', 'journey', 'endT']) { const el = document.getElementById(id); if (el) io.observe(el); }
    } else {
      setSayOn('on'); setFanOn('on'); setEndOn('on'); countUp();
      countT = window.setTimeout(startStations, 300);
    }
    // never leave content hidden
    const safety = window.setTimeout(() => { setSayOn('on'); if (!s.counted) countUp(); }, 6000);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      io?.disconnect();
      window.clearTimeout(countT); window.clearTimeout(safety); window.clearTimeout(s.auto);
      cancelAnimationFrame(s.morphRaf); cancelAnimationFrame(s.countRaf);
    };
  }, [goStation]);

  const running = started && !autoDone;
  const det = (i: number) => `opacity: ${detOn === i ? 1 : 0}`;
  const toggle = (i: number) => () => setFlipped((f) => (f === i ? -1 : i));
  const v = {
    heroRef, shapeB, shapeG, scoreRef, numRef,
    seaFailed: () => setFallback(true),
    fallbackOp: fallback ? 1 : 0,
    sayOn, fanOn, endOn,
    tx0: started && st === 0 ? 'on' : '', tx1: st === 1 ? 'on' : '', tx2: st === 2 ? 'on' : '',
    pl0: st === 0 ? 'on' : '', pl1: st === 1 ? 'on' : '', pl2: st === 2 ? 'on' : '',
    pill: (i: number) => ({
      className: running && i === st ? 'run' : undefined,
      style: { '--f': i === st && autoDone ? '100%' : '0%' } as React.CSSProperties,
    }),
    cycle,
    ring: { className: running ? 'nr-fg run' : 'nr-fg', style: { strokeDashoffset: 1 } },
    det0: det(0), det1: det(1), det2: det(2),
    go0: () => goStation(0, true), go1: () => goStation(1, true), go2: () => goStation(2, true),
    goNext: () => goStation((m.current.st + 1) % 3, true),
    goPrev: () => goStation((m.current.st + 2) % 3, true),
    c0: flipped === 0 ? 'fl' : '', c1: flipped === 1 ? 'fl' : '', c2: flipped === 2 ? 'fl' : '', c3: flipped === 3 ? 'fl' : '', c4: flipped === 4 ? 'fl' : '',
    t0: toggle(0), t1: toggle(1), t2: toggle(2), t3: toggle(3), t4: toggle(4),
  };
  return <LandingView v={v} />;
}
