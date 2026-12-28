import { useEffect, useRef } from 'react';

import { cn } from '@/features/portfolio/lib/utils';

export interface SphereItem {
  name: string;
  color: string;
}

/**
 * A 3D globe of tech labels. Labels sit on a Fibonacci sphere and are
 * projected every frame (refs only, no React re-renders). The globe
 * steers toward the cursor and can be dragged/flung on touch screens.
 */
export function TechSphere({ items, className }: { items: SphereItem[]; className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // evenly distributed points on a unit sphere
    const n = items.length;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const points = items.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      return { x: Math.cos(t) * r, y, z: Math.sin(t) * r };
    });

    let radius = 0;
    let rotX = -0.25;
    let rotY = 0;
    let velX = 0.0012;
    let velY = 0.0035;
    let targetVX = velX;
    let targetVY = velY;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let frame = 0;
    let running = false;

    const measure = () => {
      const size = Math.min(wrap.clientWidth, wrap.clientHeight);
      // leave room for label width on narrow screens
      radius = size * (size < 480 ? 0.36 : 0.42);
    };

    const render = () => {
      const cx = Math.cos(rotX);
      const sx = Math.sin(rotX);
      const cy = Math.cos(rotY);
      const sy = Math.sin(rotY);
      for (let i = 0; i < n; i++) {
        const el = labelRefs.current[i];
        const p = points[i];
        if (!el || !p) continue;
        // rotate around Y, then X
        const x1 = p.x * cy + p.z * sy;
        const z1 = -p.x * sy + p.z * cy;
        const y2 = p.y * cx - z1 * sx;
        const z2 = p.y * sx + z1 * cx;
        const depth = (z2 + 1) / 2; // 0 (back) → 1 (front)
        const scale = 0.55 + depth * 0.65;
        el.style.transform = `translate3d(${x1 * radius}px, ${y2 * radius}px, 0) translate(-50%, -50%) scale(${scale})`;
        el.style.opacity = String(0.18 + depth * 0.82);
        el.style.zIndex = String(Math.round(depth * 100));
        el.style.filter = depth < 0.35 ? `blur(${(0.35 - depth) * 4}px)` : 'none';
      }
    };

    const loop = () => {
      if (!dragging) {
        velX += (targetVX - velX) * 0.04;
        velY += (targetVY - velY) * 0.04;
      }
      rotX += velX;
      rotY += velY;
      render();
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduce) return;
      running = true;
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      if (dragging) {
        velY = (e.clientX - lastX) * 0.004;
        velX = -(e.clientY - lastY) * 0.004;
        lastX = e.clientX;
        lastY = e.clientY;
        return;
      }
      if (e.pointerType !== 'mouse') return;
      // steer: cursor offset from centre sets the spin direction & speed
      const ox = (e.clientX - rect.left) / rect.width - 0.5;
      const oy = (e.clientY - rect.top) / rect.height - 0.5;
      targetVY = ox * 0.03;
      targetVX = -oy * 0.03;
    };
    const onPointerLeave = () => {
      targetVX = 0.0012;
      targetVY = 0.0035;
    };
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return;
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      wrap.setPointerCapture(e.pointerId);
    };
    const onPointerUp = () => {
      dragging = false;
      targetVX = 0.0012;
      targetVY = 0.0035;
    };

    measure();
    render();

    const ro = new ResizeObserver(() => {
      measure();
      render();
    });
    const io = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) start();
      else stop();
    });
    ro.observe(wrap);
    io.observe(wrap);
    wrap.addEventListener('pointermove', onPointerMove);
    wrap.addEventListener('pointerleave', onPointerLeave);
    wrap.addEventListener('pointerdown', onPointerDown);
    wrap.addEventListener('pointerup', onPointerUp);
    wrap.addEventListener('pointercancel', onPointerUp);
    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', onPointerMove);
      wrap.removeEventListener('pointerleave', onPointerLeave);
      wrap.removeEventListener('pointerdown', onPointerDown);
      wrap.removeEventListener('pointerup', onPointerUp);
      wrap.removeEventListener('pointercancel', onPointerUp);
    };
  }, [items]);

  return (
    <div
      ref={wrapRef}
      className={cn('relative touch-pan-y select-none', className)}
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- composite of HTML labels, not an image file
      role="img"
      aria-label={`Technologies: ${items.map((i) => i.name).join(', ')}`}
    >
      {/* orbit rings */}
      <div aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
        <div className="absolute aspect-square w-[84%] max-w-full rounded-full border border-line" />
        <div className="absolute aspect-square w-[84%] max-w-full rotate-[70deg] scale-y-[0.28] rounded-full border border-violet/25" />
        <div className="absolute aspect-square w-[84%] max-w-full -rotate-[25deg] scale-y-[0.28] rounded-full border border-sky/20" />
        <div className="absolute aspect-square w-[30%] rounded-full bg-violet/25 blur-3xl" />
      </div>
      <div aria-hidden className="absolute top-1/2 left-1/2">
        {items.map((item, i) => (
          <span
            key={item.name}
            ref={(el) => {
              labelRefs.current[i] = el;
            }}
            className="absolute top-0 left-0 flex items-center gap-1.5 rounded-full border border-line bg-ink-900/70 px-2.5 py-1 text-[11px] font-medium sm:px-3 sm:py-1.5 sm:text-[13px] whitespace-nowrap backdrop-blur-sm will-change-transform"
          >
            <span className="size-1.5 rounded-full" style={{ background: item.color }} />
            {item.name}
          </span>
        ))}
      </div>
    </div>
  );
}
