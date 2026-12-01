export type TopographyVariant = 'home' | 'docs';

interface VariantConfig {
  gap: [number, number];
  alpha: [number, number];
  radius: [number, number];
  speed: number;
  band: [number, number, number, number];
  centerHole: boolean;
  ripples: number;
  pointer: number;
  buttons: boolean;
}

const VARIANTS: Record<TopographyVariant, VariantConfig> = {
  home: {
    gap: [16, 18],
    alpha: [0.018, 0.19],
    radius: [0.7, 0.95],
    speed: 1,
    band: [-0.48, -0.24, 0.23, 0.5],
    centerHole: true,
    ripples: 1,
    pointer: 1,
    buttons: true,
  },
  docs: {
    gap: [18, 18],
    alpha: [0.006, 0.07],
    radius: [0.65, 0.8],
    speed: 0.45,
    band: [-0.52, -0.18, 0.28, 0.55],
    centerHole: false,
    ripples: 0.45,
    pointer: 0.5,
    buttons: false,
  },
};

const BUCKETS = 24;
const MAX_ALPHA = 0.34;
const GLOW_TARGETS = '.action-button:not([aria-disabled]):not(.is-loading), .socials';

const hash = (x: number, y: number) => {
  const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return value - Math.floor(value);
};

const smoothstep = (lo: number, hi: number, value: number) => {
  const n = Math.max(0, Math.min(1, (value - lo) / (hi - lo)));
  return n * n * (3 - 2 * n);
};

const backOut = (t: number, s = 1.2) => {
  const x = t - 1;
  return 1 + x * x * ((s + 1) * x + s);
};

interface Dot {
  x: number;
  y: number;
  nx: number;
  ny: number;
  seed: number;
  mask: number;
  reveal: number;
}

export function mountTopography(canvas: HTMLCanvasElement, variant: TopographyVariant = 'home'): () => void {
  const cfg = VARIANTS[variant] || VARIANTS.home;
  const context = canvas.getContext('2d');
  if (!context) return () => {};

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lowPower = window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 760;

  let width = 0;
  let height = 0;
  let dots: Dot[] = [];
  let frame = 0;
  let lastDraw = 0;
  let started: number | null = null;
  let visible = true;
  let previous: number | null = null;
  let minFrameGap = lowPower ? 1000 / 30 : 0;
  let slowFrames = 0;

  const pointer = { x: -1e4, y: -1e4, tx: -1e4, ty: -1e4, power: 0, target: 0 };
  const hover: { el: Element | null; power: number; rect: DOMRect | null } = { el: null, power: 0, rect: null };
  const ripples: Array<{ x: number; y: number; t0: number }> = [];
  const paths = new Array<Path2D>(BUCKETS);

  const layout = () => {
    const bounds = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, lowPower ? 1.5 : 2);
    width = bounds.width;
    height = bounds.height;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    const gap = width <= 560 ? cfg.gap[0] : cfg.gap[1];
    const cols = Math.ceil(width / gap);
    const rows = Math.ceil(height / gap);
    const cx = width / 2;
    const cy = height / 2;
    const diag = Math.hypot(cx, cy) || 1;

    dots = [];
    for (let rr = 0; rr <= rows; rr++) {
      for (let cc = 0; cc <= cols; cc++) {
        const x = cc * gap + (hash(cc, rr) - 0.5) * 2.2;
        const y = rr * gap + (hash(rr + 91, cc + 43) - 0.5) * 2.2;
        const dx = (x - cx) / (width / 2 || 1);
        const dy = (y - cy) / (height / 2 || 1);
        const pr = cfg.centerHole ? smoothstep(0.18, 0.5, Math.sqrt(dx * dx + dy * dy)) : 1;
        dots.push({
          x,
          y,
          nx: (x - cx) / (width || 1),
          ny: (y - cy) / (height || 1),
          seed: hash(cc + 7, rr + 13) * Math.PI * 2,
          mask: 0.28 + pr * 0.72,
          reveal: Math.hypot(x - cx, y - cy) / diag,
        });
      }
    }
  };

  const distToRect = (x: number, y: number, r: DOMRect) => {
    const dx = Math.max(r.left - x, 0, x - r.right);
    const dy = Math.max(r.top - y, 0, y - r.bottom);
    return Math.hypot(dx, dy);
  };

  const draw = (now: number) => {
    if (started === null) started = now;
    const t = (reduced ? 0 : now / 1000) * cfg.speed;
    const age = (now - started) / 1000;
    context.clearRect(0, 0, width, height);

    const dt = Math.min(0.05, (now - (previous ?? now - 16.7)) / 1000) || 1 / 60;
    previous = now;
    const ease = (rate: number) => 1 - Math.pow(1 - rate, dt * 60);

    pointer.x += (pointer.tx - pointer.x) * ease(0.08);
    pointer.y += (pointer.ty - pointer.y) * ease(0.08);
    pointer.power += (pointer.target - pointer.power) * ease(0.05);
    hover.power += ((hover.el ? 1 : 0) - hover.power) * ease(0.1);
    if (hover.el) hover.rect = hover.el.getBoundingClientRect();

    const canvasBox = canvas.getBoundingClientRect();
    const offX = canvasBox.left;
    const offY = canvasBox.top;
    const nowS = now / 1000;

    for (let i = ripples.length - 1; i >= 0; i--) {
      if (nowS - ripples[i].t0 > 1.8) ripples.splice(i, 1);
    }

    const sway = Math.sin(t * 0.35) * 0.06;
    const [b0, b1, b2, b3] = cfg.band;
    for (let i = 0; i < BUCKETS; i++) paths[i] = new Path2D();

    for (const d of dots) {
      const intro = reduced ? 1 : smoothstep(0, 0.35, age * 1.1 - d.reveal * 0.75);
      if (intro <= 0) continue;

      const nx = d.nx + t * 0.045;
      const ny = d.ny - t * 0.012;
      const terrain =
        Math.sin(nx * 13 + ny * 3.8 + t * 0.55) * 0.48 +
        Math.sin(nx * 6.7 - ny * 12.5 - t * 0.42) * 0.32;
      const rg =
        0.5 + 0.5 * Math.sin(ny * 28 + terrain * 5.7 + Math.sin(nx * 8.5 + t * 0.3) * 1.4 - t * 1.6);
      const density = smoothstep(0.28, 0.79, Math.max(0, Math.min(1, terrain + 0.86))) * rg;
      const fade =
        smoothstep(b0 + sway, b1 + sway, d.ny) * (1 - smoothstep(b2 + sway, b3 + sway, d.ny));

      let x = d.x;
      let y = d.y;
      let glow = 0;
      if (!reduced) {
        x += Math.sin(t * 1.4 + d.seed) * 0.9;
        y += Math.cos(t * 1.1 + d.seed) * 0.9;
      }
      const sx = x + offX;
      const sy = y + offY;

      if (pointer.power > 0.01) {
        const px = sx - pointer.x;
        const py = sy - pointer.y;
        const dist = Math.hypot(px, py);
        if (dist < 170) {
          const f = (1 - dist / 170) ** 2 * pointer.power * cfg.pointer;
          glow += f;
          const push = (f * 9) / (dist || 1);
          x += px * push;
          y += py * push;
        }
      }

      for (const r of ripples) {
        const rage = nowS - r.t0;
        const front = rage * 620;
        const px = sx - r.x;
        const py = sy - r.y;
        const dist = Math.hypot(px, py);
        const band = Math.exp(-(((dist - front) / 38) ** 2)) * (1 - rage / 1.8) ** 2 * cfg.ripples;
        if (band > 0.01) {
          glow += band * 0.9;
          const push = (band * 7) / (dist || 1);
          x += px * push;
          y += py * push;
        }
      }

      if (hover.power > 0.01 && hover.rect) {
        const dist = distToRect(sx, sy, hover.rect);
        if (dist < 110) glow += (1 - dist / 110) ** 2 * hover.power * 1.3;
      }

      if (intro < 1) {
        glow += Math.sin(intro * Math.PI) * 0.45 * (0.35 + 0.65 * fade) * d.mask * cfg.pointer;
      }

      const alpha = Math.min(
        MAX_ALPHA,
        ((cfg.alpha[0] + density * cfg.alpha[1]) * fade * d.mask + glow * 0.17) * intro
      );
      if (alpha <= 0.012) continue;

      const radius =
        (cfg.radius[0] + density * cfg.radius[1] + glow * 0.55) * (0.4 + backOut(intro) * 0.6);
      const path = paths[Math.min(BUCKETS - 1, Math.floor((alpha / MAX_ALPHA) * BUCKETS))];
      path.moveTo(x + radius, y);
      path.arc(x, y, radius, 0, Math.PI * 2);
    }

    for (let i = 0; i < BUCKETS; i++) {
      context.fillStyle = `rgb(225 225 225 / ${((i + 0.5) / BUCKETS) * MAX_ALPHA})`;
      context.fill(paths[i]);
    }
  };

  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    if (!visible || now - lastDraw < minFrameGap - 1) return;
    const spent = performance.now();
    draw(now);
    lastDraw = now;
    if (!minFrameGap && performance.now() - spent > 12 && ++slowFrames > 30) {
      minFrameGap = 1000 / 30;
    }
  };

  const onResize = () => {
    layout();
    if (reduced) draw(performance.now());
  };

  const onMove = (event: PointerEvent) => {
    pointer.tx = event.clientX;
    pointer.ty = event.clientY;
    pointer.target = 1;
    if (pointer.x < -1e3) {
      pointer.x = pointer.tx;
      pointer.y = pointer.ty;
    }
  };

  const onLeave = () => {
    pointer.target = 0;
  };

  const onUp = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') {
      pointer.target = 0;
      hover.el = null;
    }
  };

  const onDown = (event: PointerEvent) => {
    if (ripples.length > 5) ripples.shift();
    ripples.push({ x: event.clientX, y: event.clientY, t0: performance.now() / 1000 });
  };

  const onOver = (event: PointerEvent) => {
    const target = (event.target as HTMLElement | null)?.closest?.(GLOW_TARGETS);
    hover.el = target || null;
  };

  const onFocusIn = (event: FocusEvent) => {
    const target = (event.target as HTMLElement | null)?.closest?.(GLOW_TARGETS) || null;
    let keyboard = true;
    try {
      keyboard = (event.target as HTMLElement)?.matches(':focus-visible') ?? true;
    } catch {
      /* older browsers */
    }
    if (target && !keyboard) return;
    hover.el = target;
  };

  const onFocusOut = (event: FocusEvent) => {
    if (!(event.relatedTarget as HTMLElement | null)?.closest?.(GLOW_TARGETS)) {
      hover.el = null;
    }
  };

  layout();
  window.addEventListener('resize', onResize);

  let observer: IntersectionObserver | null = null;
  if (reduced) {
    draw(performance.now());
  } else {
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onUp, { passive: true });
    window.addEventListener('blur', onLeave);
    document.addEventListener('pointerleave', onLeave);
    if (cfg.buttons) {
      document.addEventListener('pointerover', onOver);
      document.addEventListener('focusin', onFocusIn);
      document.addEventListener('focusout', onFocusOut);
    }
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      observer.observe(canvas);
    }
    frame = requestAnimationFrame(loop);
  }

  return () => {
    cancelAnimationFrame(frame);
    observer?.disconnect();
    window.removeEventListener('resize', onResize);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerdown', onDown);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onUp);
    window.removeEventListener('blur', onLeave);
    document.removeEventListener('pointerleave', onLeave);
    document.removeEventListener('pointerover', onOver);
    document.removeEventListener('focusin', onFocusIn);
    document.removeEventListener('focusout', onFocusOut);
  };
}
