import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import RESUME_URL from '../assets/resume.pdf'

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];


/* Background strength (0 = invisible, 1 = fully black) */
const ALPHA_TOP = 0.6;      // at the top of the page (same as the original look)
const ALPHA_SCROLLED = 0.2; // after scrolling: more transparent
const ALPHA_HOVER = 0.85;   // while hovering: solid again
const FADE_DISTANCE = 250;  // px of scrolling over which the fade happens

// File-download icon (white document with a down arrow), like the Figma one
const DownloadIcon = ({ size = 38 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" fill="#fff" />
    <path d="M14 2l5 5h-3a2 2 0 0 1-2-2V2Z" fill="#d9d9d9" />
    <path d="M12 10.5v6m0 0-2.4-2.4M12 16.5l2.4-2.4" stroke="#000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* Flat liquid-glass indicator: a soft translucent capsule that slides smoothly
   under the active / hovered link. No heavy bevels, shadows or squish. */
const LiquidStyles = () => (
  <style>{`
    .liquid-glass {
      position: absolute; top: 6px; bottom: 6px; left: 0; pointer-events: none;
      transition: transform .5s cubic-bezier(.4, 0, .2, 1), width .5s cubic-bezier(.4, 0, .2, 1);
    }
    .liquid-glass-inner {
      position: absolute; inset: 0; border-radius: 9999px;
      background: rgba(255, 255, 255, .13);
      border: 1px solid rgba(255, 255, 255, .22);
      -webkit-backdrop-filter: blur(6px) saturate(1.4);
      backdrop-filter: blur(6px) saturate(1.4);
    }
    .nav-fade { transition: background-color .4s ease, border-color .4s ease; }
    @media (prefers-reduced-motion: reduce) {
      .liquid-glass, .nav-fade { transition: none; }
    }
  `}</style>
);

const Navbar = () => {
  const [active, setActive] = useState('home');
  const [hovered, setHovered] = useState(null);      // which nav link the glass sits under
  const [hoverEl, setHoverEl] = useState(null);      // which element is hovered: 'logo' | 'nav' | 'resume' | 'menu'
  const [open, setOpen] = useState(false);
  const [rect, setRect] = useState(null);
  const [progress, setProgress] = useState(0);       // 0 at the top, 1 after FADE_DISTANCE of scrolling
  const itemRefs = useRef({});

  const target = hovered ?? active; // glass sits under the hovered link, else the active section

  useEffect(() => {
    const onScroll = () => {
      setProgress(Math.min(window.scrollY / FADE_DISTANCE, 1));

      const line = 150;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;

      // At the very bottom of the page, always select the last section (Contact)
      if (atBottom) {
        setActive(navItems[navItems.length - 1].id);
        return;
      }

      // Otherwise pick the LAST section whose top has passed the line
      let current = navItems[0].id;
      for (const { id } of navItems) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };

    onScroll(); // set the right state on first load
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useLayoutEffect(() => {
    const measure = () => {
      const el = itemRefs.current[target];
      if (el) setRect({ left: el.offsetLeft, width: el.offsetWidth });
    };
    measure();
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener('resize', measure);
  }, [target]);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  /* Background colour of an element: solid on hover, otherwise fades with scroll */
  const bgFor = (key) => {
    const a = hoverEl === key
      ? ALPHA_HOVER
      : ALPHA_TOP + (ALPHA_SCROLLED - ALPHA_TOP) * progress;
    return `rgba(0, 0, 0, ${a})`;
  };

  /* Border of the white-outlined elements: fades a little with scroll, full on hover */
  const borderFor = (key) => {
    const a = hoverEl === key ? 0.35 : 0.3 - 0.12 * progress;
    return `rgba(255, 255, 255, ${a})`;
  };

  const hoverProps = (key) => ({
    onMouseEnter: () => setHoverEl(key),
    onMouseLeave: () => setHoverEl(null),
  });

  return (
    <header className="fixed top-5 sm:top-8 inset-x-0 z-50">
      <LiquidStyles />
      {/* 3 columns on desktop: logo | centred nav | resume */}
      <div className="flex md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-between gap-4 px-5 sm:px-10 lg:px-[8%]">
        <button onClick={() => go('home')} {...hoverProps('logo')}
          className="nav-fade justify-self-start px-4 py-2 rounded-full border border-transparent backdrop-blur-md text-[34px] sm:text-[40px] font-semibold text-white leading-none"
          style={{
            backgroundColor: hoverEl === 'logo' ? `rgba(0, 0, 0, ${ALPHA_HOVER})` : 'rgba(0, 0, 0, 0)',
            borderColor: hoverEl === 'logo' ? borderFor('logo') : 'rgba(255, 255, 255, 0)',
          }}>
          SK
        </button>

        <nav aria-label="Primary" {...hoverProps('nav')} onMouseLeave={() => { setHovered(null); setHoverEl(null); }}
          className="relative hidden md:flex items-center p-1.5 rounded-full text-[17px] lg:text-xl justify-self-center">
          <span aria-hidden="true"
            className="nav-fade absolute inset-0 rounded-full border backdrop-blur-md pointer-events-none"
            style={{ backgroundColor: bgFor('nav'), borderColor: borderFor('nav') }} />
          {rect && (
            <span aria-hidden="true" className="liquid-glass" style={{ transform: `translateX(${rect.left}px)`, width: rect.width }}>
              <span className="liquid-glass-inner" />
            </span>
          )}
          {navItems.map(({ id, label }) => (
            <button key={id} ref={(el) => (itemRefs.current[id] = el)}
              onClick={() => go(id)}
              onMouseEnter={() => setHovered(id)}
              onFocus={() => setHovered(id)}
              onBlur={() => setHovered(null)}
              aria-current={active === id ? 'page' : undefined}
              className={`relative z-10 px-4 lg:px-6 py-2.5 rounded-full transition-colors ${
                active === id ? 'text-[#c68313]' : hovered === id ? 'text-white' : 'text-white/70'
              }`}>
              {label}
            </button>
          ))}
        </nav>

        <div className="justify-self-end flex items-center">
          <a href={RESUME_URL} download="Seifeldin-Khaled-Resume.pdf" {...hoverProps('resume')}
            className="nav-fade hidden lg:flex items-center gap-[10px] w-[170px] px-[22px] py-[11px] rounded-[32px] border border-[#c68313] backdrop-blur-md text-white"
            style={{ backgroundColor: bgFor('resume') }}>
            <DownloadIcon />
            <span className="w-[109px] text-[16px] leading-[normal]">Download Resume</span>
          </a>
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu" {...hoverProps('menu')}
            className="nav-fade md:hidden w-11 h-11 rounded-full flex items-center justify-center border text-white backdrop-blur-md"
            style={{ backgroundColor: bgFor('menu'), borderColor: borderFor('menu') }}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden glass-card !bg-black/90 mx-5 sm:mx-10 mt-3 p-3 space-y-1">
          {navItems.map(({ id, label }) => (
            <button key={id} onClick={() => go(id)}
              className={`w-full text-left px-5 py-3 rounded-full text-base ${active === id ? 'text-[#c68313] bg-white/10' : 'text-white/70 hover:bg-white/10'}`}>
              {label}
            </button>
          ))}
          <a href={RESUME_URL} download="Seifeldin-Khaled-Resume.pdf" className="flex items-center gap-2 px-5 py-3 rounded-full border border-[#c68313] text-sm text-white">
            <DownloadIcon size={24} /> Download Resume
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;