'use client';

import { useEffect, useRef, useState } from 'react';

const tau = Math.PI * 2;
// Store the angles once. Each frame rotates the cross section of the torus.
const samples = Array.from({ length: 241 }, (_, j) => {
  const u = tau * j / 240;
  const b = 2 * u + .45 * Math.sin(3 * u);
  return { x: Math.cos(u), y: Math.sin(u), cb: Math.cos(b), sb: Math.sin(b),
    c3: Math.cos(3 * u), s3: Math.sin(3 * u) };
});

export default function OrbitRing() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const phase = useRef(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const frozen = paused || reduced;

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(preference.matches);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const surface = canvas.current;
    const hero = surface?.parentElement;
    const ctx = surface?.getContext('2d');
    if (!ctx || !hero || !surface) return;

    let frame = 0, last = 0, time = reduced ? 0 : phase.current, visible = false;
    let x = 0, y = 0, aimX = 0, aimY = 0, surge = 0;

    function paint() {
      if (!ctx || !surface) return;
      const scale = surface.width / 1600;
      ctx.setTransform(scale, 0, 0, scale, surface.width / 2, surface.height / 2);
      ctx.clearRect(-800, -800, 1600, 1600);
      ctx.rotate(-.55 + .10 * Math.sin(time * .5) + x * .29);
      const tilt = .64 + .09 * Math.sin(time * .7) + y * .32;
      const cos = Math.cos(tilt), sin = Math.sin(tilt);
      const glow = ctx.createRadialGradient(0, 0, 170, 0, 0, 790);
      glow.addColorStop(0, '#ff470000');
      glow.addColorStop(.55, '#ff490024');
      glow.addColorStop(1, '#ff490000');
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = glow;
      ctx.fillRect(-800, -800, 1600, 1600);
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineWidth = 2.05;
      const count = 112;
      for (let i = 0; i < count; i++) {
        const v = tau * i / count;
        const a = v + time * .56;
        const cv = Math.cos(a), sv = Math.sin(a);
        const c3 = Math.cos(v - time * .37), s3 = Math.sin(v - time * .37);
        ctx.beginPath();
        for (const p of samples) {
          const radius = 465 + (150 + surge * 42) * (p.cb * cv - p.sb * sv)
            + 45 * (p.c3 * c3 - p.s3 * s3);
          const depth = 195 * (p.sb * cv + p.cb * sv);
          ctx.lineTo(radius * p.x, radius * p.y * cos + depth * sin);
        }
        ctx.strokeStyle = `rgba(255,${48 + 28 * cv},6,${.4 + .25 * Math.sin(v)})`;
        ctx.stroke();
      }
    }

    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      if (now - last < 1000 / 32) return;
      const dt = Math.min(.065, (now - last) / 1000);
      last = now;
      time += dt * (1 + 5 * surge);
      phase.current = time;
      surge *= Math.exp(-3.5 * dt);
      x += (aimX - x) * (1 - Math.exp(-5 * dt));
      y += (aimY - y) * (1 - Math.exp(-5 * dt));
      paint();
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden && !frozen) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    const resize = new ResizeObserver(() => {
      const px = Math.min(1500, Math.round(surface.clientWidth * Math.max(1.5, window.devicePixelRatio)));
      if (!px || (surface.width === px && paused && !reduced)) return;
      surface.width = surface.height = px;
      paint();
    });
    const visibility = new IntersectionObserver(([item]) => {
      visible = item.isIntersecting;
      sync();
    });
    const steer = (event: PointerEvent) => {
      const rect = surface.getBoundingClientRect();
      aimX = Math.max(-1, Math.min(1, 2 * (event.clientX - rect.left) / rect.width - 1));
      aimY = Math.max(-1, Math.min(1, 2 * (event.clientY - rect.top) / rect.height - 1));
    };
    const pulse = (event: PointerEvent) => {
      if (event.target !== surface) return;
      steer(event);
      surge = 1;
    };
    const reset = () => { aimX = aimY = 0; };
    resize.observe(surface);
    visibility.observe(surface);
    document.addEventListener('visibilitychange', sync);
    hero.addEventListener('pointermove', steer);
    hero.addEventListener('pointerdown', pulse);
    hero.addEventListener('pointerleave', reset);
    hero.addEventListener('pointercancel', reset);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      document.removeEventListener('visibilitychange', sync);
      hero.removeEventListener('pointermove', steer);
      hero.removeEventListener('pointerdown', pulse);
      hero.removeEventListener('pointerleave', reset);
      hero.removeEventListener('pointercancel', reset);
    };
  }, [frozen, paused, reduced]);

  return (
    <>
      <canvas ref={canvas} width={1200} height={1200} aria-hidden="true"/>
      {!reduced && <button className="orbit-toggle" type="button"
        aria-label={paused ? 'Play orbit animation' : 'Pause orbit animation'}
        onClick={() => setPaused(value => !value)}>
        <svg viewBox="0 0 20 20" aria-hidden="true">
          {paused ? <path d="M6 3l10 7-10 7z" fill="currentColor"/> : <path d="M7 4v12m6-12v12" strokeWidth="3"/>}
        </svg>
      </button>}
    </>
  );
}
