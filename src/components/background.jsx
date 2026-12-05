import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Bolt from './Bolt';
import boltLeft from '../assets/image1.png';   // left lightning
import boltRight from '../assets/image.png';   // right lightning

/* ---- tweak these ---- */
const SPACING = 30;        // distance between dots (px)
const RADIUS = 150;        // how far the cursor reaches (px)
const STRENGTH = 2.6;      // how hard the cursor pushes the dots away
const DOT = 'rgba(252, 83, 10, A)'; // dot colour, A = alpha
const STEP = 1000;         // vertical distance between bolts down the page
const START = 380;         // how far below the hero the first bolt starts (was 80), bigger = lower

/* Site-wide background, rendered behind everything:
   1. a fixed canvas of small dots that the cursor pushes around (they spring back)
   2. a page-long layer of orange glows + lightning bolts (bolts spin when touched) */
const Background = () => {
  const canvasRef = useRef(null);
  const [dims, setDims] = useState({ h: 0, hero: 0 });

  // page height (bolts reach the bottom) and hero height (bolts start below it)
  useEffect(() => {
    const measure = () => {
      const hero = document.getElementById('home');
      setDims({ h: document.body.offsetHeight, hero: hero ? hero.offsetHeight : 0 });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener('load', measure);
    return () => { ro.disconnect(); window.removeEventListener('load', measure); };
  }, []);

  // The background is painted BEHIND the page. If any wrapper around the sections has a solid
  // background (e.g. bg-obsidian), it would hide the dots and bolts everywhere but the hero,
  // so clear the background of every ancestor of the sections.
  useEffect(() => {
    const clear = () => {
      ['home', 'about', 'projects', 'services', 'contact'].forEach((id) => {
        let el = document.getElementById(id)?.parentElement;
        while (el && el !== document.documentElement) {
          const cs = getComputedStyle(el);
          const solid = cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent';
          if (solid || cs.backgroundImage !== 'none') el.style.setProperty('background', 'transparent', 'important');
          el = el.parentElement;
        }
      });
    };
    clear();
    const t = setTimeout(clear, 600);
    window.addEventListener('load', clear);
    return () => { clearTimeout(t); window.removeEventListener('load', clear); };
  }, []);

  // the dot field
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let W = 0, H = 0, n = 0;
    let hx, hy, x, y, vx, vy;           // home position, position, velocity
    let mx = -9999, my = -9999;         // cursor
    let raf = 0, last = performance.now();

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = `${W}px`; canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(W / SPACING) + 1;
      const rows = Math.ceil(H / SPACING) + 1;
      n = cols * rows;
      hx = new Float32Array(n); hy = new Float32Array(n);
      x = new Float32Array(n); y = new Float32Array(n);
      vx = new Float32Array(n); vy = new Float32Array(n);
      const ox = (W - (cols - 1) * SPACING) / 2;
      const oy = (H - (rows - 1) * SPACING) / 2;
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const i = r * cols + c;
          hx[i] = x[i] = ox + c * SPACING;
          hy[i] = y[i] = oy + r * SPACING;
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = DOT.replace('A', '0.3'); // constant colour: no glow near the cursor
      for (let i = 0; i < n; i += 1) {
        ctx.beginPath();
        ctx.arc(x[i], y[i], 1.3, 0, 6.2832);
        ctx.fill();
      }
    };

    const tick = (t) => {
      const s = Math.min(0.05, (t - last) / 1000) * 60; // 1 = one 60fps frame
      last = t;
      const R2 = RADIUS * RADIUS;
      for (let i = 0; i < n; i += 1) {
        const dx = x[i] - mx, dy = y[i] - my;
        const d2 = dx * dx + dy * dy;
        if (d2 < R2) {
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / RADIUS) ** 2 * STRENGTH * s;
          vx[i] += (dx / d) * f; vy[i] += (dy / d) * f;
        }
        vx[i] += (hx[i] - x[i]) * 0.05 * s;   // spring back home
        vy[i] += (hy[i] - y[i]) * 0.05 * s;
        const damp = 0.86 ** s;
        vx[i] *= damp; vy[i] *= damp;
        x[i] += vx[i] * s; y[i] += vy[i] * s;
      }
      draw();
      raf = requestAnimationFrame(tick);
    };

    const move = (e) => { mx = e.clientX; my = e.clientY; };
    const leave = () => { mx = -9999; my = -9999; };

    build();
    draw();
    window.addEventListener('resize', build);
    if (!reduce) {
      window.addEventListener('pointermove', move, { passive: true });
      window.addEventListener('pointerdown', move, { passive: true });
      document.addEventListener('pointerleave', leave);
      window.addEventListener('blur', leave);
      raf = requestAnimationFrame(tick);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', build);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', move);
      document.removeEventListener('pointerleave', leave);
      window.removeEventListener('blur', leave);
    };
  }, []);

  if (typeof document === 'undefined') return null;

  const items = [];
  for (let y = dims.hero + START, i = 0; y < dims.h - 300; y += STEP, i += 1) items.push({ y, left: i % 2 === 0 });

  return createPortal(
    <>
      {/* fixed: soft orange ambient gradient + the interactive dots */}
      <div aria-hidden="true" style={{ position: 'fixed', inset: 0, zIndex: -1, pointerEvents: 'none',
        background: 'radial-gradient(900px 700px at 88% 8%, rgba(252,83,10,0.16), transparent 70%), radial-gradient(800px 800px at 6% 96%, rgba(252,83,10,0.12), transparent 70%)' }} />
      <canvas ref={canvasRef} aria-hidden="true" style={{ position: 'fixed', left: 0, top: 0, zIndex: -1, pointerEvents: 'none' }} />

      {/* page-long: orange glows + lightning bolts (bolts spin smoothly when touched) */}
      <div aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: dims.h, zIndex: -1, pointerEvents: 'none', overflow: 'hidden' }}>
        {items.map(({ y, left }) => (
          <React.Fragment key={y}>
            <div style={{ position: 'absolute', top: y - 260, [left ? 'left' : 'right']: -420, width: 1100, height: 1100, borderRadius: '50%',
              background: 'radial-gradient(closest-side, rgba(252,83,10,0.22), rgba(120,40,5,0.10) 55%, transparent)' }} />
            {left ? (
              <Bolt src={boltLeft} style={{ left: -110, top: y, width: 280, height: 416 }} />
            ) : (
              <Bolt src={boltRight} base={-6.47} style={{ right: -90, top: y, width: 240, height: 330 }} />
            )}
          </React.Fragment>
        ))}
      </div>
    </>,
    document.body
  );
};

export default Background;