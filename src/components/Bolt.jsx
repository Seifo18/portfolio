import React, { useEffect, useRef } from 'react';

/* ---- tweak these ---- */
const PUSH = 0.6;      // degrees of rotation per pixel the cursor moves while touching (higher = more sensitive)
const MAX_STEP = 14;   // most the bolt can turn from a single mouse movement (degrees)
const MAX_TILT = 70;   // most the bolt can be turned away from its resting angle (degrees)

/* A lightning bolt that is pushed by the cursor.
   When the cursor touches it and moves, the bolt turns the way the cursor is pushing it,
   depending on which side was touched, and then stays at that angle (it does not spin or snap back).
   - touch the right side while moving down  -> turns clockwise
   - touch the right side while moving up    -> turns counter-clockwise
   - the same logic applies to the top, left and bottom sides. */
const Bolt = ({ src, base = 0, style, imgStyle }) => {
  const boxRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let tilt = 0;
    let last = null;

    const move = (e) => {
      const prev = last;
      last = { x: e.clientX, y: e.clientY };
      const box = boxRef.current;
      const img = imgRef.current;
      if (!prev || !box || !img) return;

      const r = box.getBoundingClientRect();
      const hw = r.width / 2;
      const hh = r.height / 2;
      if (!hw || !hh) return;

      // where the cursor touches the bolt, relative to its centre (-1 to 1 on each axis)
      const rx = (e.clientX - (r.left + hw)) / hw;
      const ry = (e.clientY - (r.top + hh)) / hh;
      if (rx * rx + ry * ry > 1) return; // outside the bolt's oval: no touch

      const dx = e.clientX - prev.x;
      const dy = e.clientY - prev.y;

      // torque: push direction crossed with the touch point (CSS: positive = clockwise)
      const step = Math.max(-MAX_STEP, Math.min(MAX_STEP, (rx * dy - ry * dx) * PUSH));
      if (!step) return;

      tilt = Math.max(-MAX_TILT, Math.min(MAX_TILT, tilt + step));
      img.style.transform = `rotate(${base + tilt}deg)`;
    };

    const leave = () => { last = null; };

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    window.addEventListener('blur', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      window.removeEventListener('blur', leave);
    };
  }, [base]);

  return (
    <div ref={boxRef} aria-hidden="true"
      style={{ position: 'absolute', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', ...style }}>
      <img ref={imgRef} src={src} alt="" draggable={false}
        style={{
          width: '100%', height: '100%', objectFit: 'contain',
          transform: `rotate(${base}deg)`,
          transition: 'transform .35s cubic-bezier(.2, .7, .2, 1)',
          willChange: 'transform',
          ...imgStyle,
        }} />
    </div>
  );
};

export default Bolt;