'use client';
/**
 * Animated water background (WebGL caustics). Kept light on phones:
 * - renders at a fraction of the CSS size with a pixel budget, so large screens don't cost more
 * - 30 fps on phones and low-core devices, 60 fps elsewhere
 * - stops completely while off screen or in a background tab
 * - starts after the page has painted, never blocks the first render, and fades in
 * - one still frame when the visitor prefers reduced motion; hidden if WebGL is unavailable
 */
import { useEffect, useRef } from 'react';

type Variant = 'hero' | 'deep' | 'panel' | 'team';

const HEAD = 'precision mediump float;uniform float t;uniform vec2 r;uniform vec2 m;' +
  'void main(){vec2 uv=gl_FragCoord.xy/r;vec2 p=mod(uv*vec2(r.x/r.y,1.)*FREQ,6.2831)-250.;vec2 i=p;float c=1.;float inten=.005;' +
  'for(int n=0;n<5;n++){float tt=t*(1.-(3.5/float(n+1)));i=p+vec2(cos(tt-i.x)+sin(tt+i.y),sin(tt-i.y)+cos(tt+i.x));c+=1./length(vec2(p.x/(sin(i.x+tt)/inten),p.y/(cos(i.y+tt)/inten)));}' +
  'c/=5.;c=1.17-pow(c,1.4);float v=pow(abs(c),8.);';
const GLOW = (r: string) => `float d=distance(uv*vec2(r.x/r.y,1.),m*vec2(r.x/r.y,1.));float glow=smoothstep(${r},0.,d);`;

const V: Record<Variant, { fs: string; speed: number; ax: number; ay: number }> = {
  hero: {
    fs: HEAD.replace('FREQ', '5.') + 'vec3 deep=mix(vec3(.016,.07,.26),vec3(.03,.24,.66),pow(uv.y,1.3));' + GLOW('.45') +
      'vec3 col=deep+v*vec3(.45,.8,1.)*(.25+.75*uv.y+.9*glow)+glow*vec3(.05,.12,.22);gl_FragColor=vec4(col,1.);}',
    speed: 0.45, ax: 0.3, ay: 0.55,
  },
  deep: {
    fs: HEAD.replace('FREQ', '5.') + 'vec3 deep=mix(vec3(.012,.03,.12),vec3(.02,.09,.32),pow(uv.y,1.5));' +
      'vec3 col=deep+v*vec3(.35,.7,1.)*(.06+.35*pow(uv.y,2.));gl_FragColor=vec4(col,1.);}',
    speed: 0.45, ax: 0.3, ay: 0.55,
  },
  panel: {
    fs: HEAD.replace('FREQ', '4.') + 'vec3 deep=mix(vec3(.016,.06,.24),vec3(.03,.2,.58),pow(uv.y,1.2));' + GLOW('.5') +
      'vec3 col=deep+v*vec3(.45,.8,1.)*(.3+.6*uv.y+.8*glow)+glow*vec3(.04,.1,.2);gl_FragColor=vec4(col,1.);}',
    speed: 0.4, ax: 0.25, ay: 0.5,
  },
  team: {
    fs: HEAD.replace('FREQ', '4.') + 'vec3 deep=mix(vec3(.012,.035,.15),vec3(.02,.12,.4),pow(uv.y,1.3));' + GLOW('.5') +
      'vec3 col=deep+v*vec3(.45,.8,1.)*(.3+.6*uv.y+.8*glow)+glow*vec3(.04,.1,.2);gl_FragColor=vec4(col,1.);}',
    speed: 0.4, ax: 0.25, ay: 0.5,
  },
};

const PIXEL_BUDGET = 480_000;

function start(c: HTMLCanvasElement, variant: Variant, target: HTMLElement | null, onFail?: () => void): () => void {
  const fail = () => { c.style.display = 'none'; onFail?.(); return () => {}; };
  const g = c.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'low-power', preserveDrawingBuffer: false });
  if (!g) return fail();
  const cfg = V[variant];
  const sh = (type: number, src: string) => { const o = g.createShader(type)!; g.shaderSource(o, src); g.compileShader(o); return o; };
  const pr = g.createProgram()!;
  g.attachShader(pr, sh(g.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
  g.attachShader(pr, sh(g.FRAGMENT_SHADER, cfg.fs));
  g.linkProgram(pr);
  if (!g.getProgramParameter(pr, g.LINK_STATUS)) return fail();
  g.useProgram(pr);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), g.STATIC_DRAW);
  const loc = g.getAttribLocation(pr, 'p');
  g.enableVertexAttribArray(loc);
  g.vertexAttribPointer(loc, 2, g.FLOAT, false, 0, 0);
  const ut = g.getUniformLocation(pr, 't'), ur = g.getUniformLocation(pr, 'r'), um = g.getUniformLocation(pr, 'm');

  const small = window.innerWidth < 760;
  const lowPower = small || window.matchMedia('(pointer: coarse)').matches || (navigator.hardwareConcurrency || 8) <= 4;
  const minGap = lowPower ? 1000 / 30 - 2 : 0;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let cw = 0, ch = 0;
  const size = () => {
    let s = small ? 0.5 : 0.6;
    const px = c.clientWidth * c.clientHeight * s * s;
    if (px > PIXEL_BUDGET) s *= Math.sqrt(PIXEL_BUDGET / px);
    const w = Math.max(2, Math.round(c.clientWidth * s)), h = Math.max(2, Math.round(c.clientHeight * s));
    // resizing a canvas blanks it, so ignore resizes that don't change it (a phone's address bar showing or hiding)
    if (w === cw && h === ch) return false;
    cw = w; ch = h;
    c.width = w; c.height = h;
    g.viewport(0, 0, w, h);
    g.uniform2f(ur, w, h);
    return true;
  };
  size();

  const ms = { x: 0.5, y: cfg.ay, tx: 0.5, ty: cfg.ay };
  let seen = false;
  const onMove = (e: PointerEvent) => {
    seen = true;
    const rc = c.getBoundingClientRect();
    ms.tx = (e.clientX - rc.left) / rc.width;
    ms.ty = 1 - (e.clientY - rc.top) / rc.height;
  };
  if (target && !still) target.addEventListener('pointermove', onMove, { passive: true });

  const t0 = performance.now();
  let raf = 0, last = 0, onScreen = true;
  const draw = (now: number) => {
    const a = (now - t0) / 1000;
    if (!seen) { ms.tx = 0.5 + cfg.ax * Math.sin(a * 0.25); ms.ty = cfg.ay + 0.15 * Math.cos(a * 0.2); }
    ms.x += (ms.tx - ms.x) * 0.05; ms.y += (ms.ty - ms.y) * 0.05;
    g.uniform1f(ut, a * cfg.speed + 10);
    g.uniform2f(um, ms.x, ms.y);
    g.drawArrays(g.TRIANGLES, 0, 6);
  };
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (now - last < minGap) return;
    last = now;
    draw(now);
  };
  const run = () => { if (!raf && onScreen && !document.hidden && !still) raf = requestAnimationFrame(frame); };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };

  const io = typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) run(); else stop(); }, { rootMargin: '120px 0px' })
    : null;
  io?.observe(c);
  const onVis = () => (document.hidden ? stop() : run());
  document.addEventListener('visibilitychange', onVis);
  let rz = 0;
  // redraw in the same frame as the resize so the blanked canvas is never shown
  const onResize = () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { if (size()) draw(performance.now()); }); };
  window.addEventListener('resize', onResize);

  draw(t0);
  // ease the water in over the page's base colour instead of popping in
  c.animate?.([{ opacity: 0 }, { opacity: getComputedStyle(c).opacity }], { duration: 700, easing: 'ease-out' });
  run();

  return () => {
    stop();
    cancelAnimationFrame(rz);
    io?.disconnect();
    document.removeEventListener('visibilitychange', onVis);
    window.removeEventListener('resize', onResize);
    target?.removeEventListener('pointermove', onMove);
    g.getExtension('WEBGL_lose_context')?.loseContext();
  };
}

export function Sea({ className, variant, target, onFail }: { className: string; variant: Variant; target?: string; onFail?: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const failRef = useRef(onFail);
  failRef.current = onFail;
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    let stopSea: (() => void) | null = null;
    // wait until the page has painted so the shader setup never delays the first view
    const begin = () => { stopSea = start(c, variant, target ? document.getElementById(target) : null, () => failRef.current?.()); };
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    const id = w.requestIdleCallback ? w.requestIdleCallback(begin, { timeout: 600 }) : window.setTimeout(begin, 60);
    return () => {
      if (w.cancelIdleCallback) w.cancelIdleCallback(id); else window.clearTimeout(id);
      stopSea?.();
    };
  }, [variant, target]);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
