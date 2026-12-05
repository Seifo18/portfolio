import React, { useLayoutEffect, useRef, useState } from 'react';
import Profilepic from '../assets/emojiPfp.png';
import boltLeft from '../assets/image1.png';   // left lightning
import boltRight from '../assets/image.png';   // right lightning
import Bolt from './Bolt';
import Background from './background';
import { Mail } from 'lucide-react';

const EMAIL = 'sksoliman18@gmail.com';
const dev = (n) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${n}/${n}-original.svg`;

/* All coordinates below are Figma pixels in the 1440 x 1024 frame (border box). */

/* Scaled: draws the fixed Figma-size canvas and scales it to the width of its container.
   The size update runs in requestAnimationFrame so pinch-zooming / resizing can't trigger the
   "ResizeObserver loop" error. */
const Scaled = ({ w, h, x = 0, y = 0, fade = false, children }) => {
  const ref = useRef(null);
  const [s, setS] = useState(1);

  useLayoutEffect(() => {
    const el = ref.current;
    let raf = 0;
    const measure = () => {
      const width = el.clientWidth;
      if (width) setS(width / w);
    };
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    measure();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [w]);

  return (
    <div ref={ref} className="relative w-full overflow-hidden"
      style={{
        height: h * s,
        // soft bottom edge so the glow/character blend into the page
        ...(fade && { WebkitMaskImage: 'linear-gradient(to bottom, #000 97%, transparent 100%)', maskImage: 'linear-gradient(to bottom, #000 97%, transparent 100%)' }),
      }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: w, height: h, transform: `scale(${s})`, transformOrigin: 'top left' }}>
        <div style={{ position: 'absolute', left: -x, top: -y, width: 1440, height: 1024 }}>{children}</div>
      </div>
    </div>
  );
};

const abs = (o) => ({ position: 'absolute', ...o });

/* Orbit: the technical skills on the 3 Figma rings. Each ring turns slowly; every tile
   counter-rotates so its logo stays upright. */
const CX = 1082;
const CY = 856;

const ORBITS = [
  { r: 393, dur: 80, dir: 'normal', tile: 60, offset: -80,
    skills: [['Python', 'python'], ['React', 'react'], ['Node.js', 'nodejs'], ['PyTorch', 'pytorch'],
             ['TensorFlow', 'tensorflow'], ['MongoDB', 'mongodb'], ['Java', 'java']] },
  { r: 297, dur: 60, dir: 'reverse', tile: 56, offset: 20,
    skills: [['JavaScript', 'javascript'], ['HTML/CSS', 'html5'], ['Flask', 'flask'],
             ['PostgreSQL', 'postgresql'], ['scikit-learn', 'scikitlearn']] },
  { r: 220, dur: 45, dir: 'normal', tile: 52, offset: 45,
    skills: [['Neo4j', 'neo4j'], ['Express', 'express'], ['C++', 'cplusplus'], ['MySQL', 'mysql']] },
];

const Orbit = () => (
  <>
    {ORBITS.map(({ r, dur, dir, tile, offset, skills }) => (
      <div key={r} className="hero-orbit-ring"
        style={abs({ left: CX - r, top: CY - r, width: r * 2, height: r * 2, '--d': `${dur}s`, '--dir': dir, '--rdir': dir === 'normal' ? 'reverse' : 'normal' })}>
        {skills.map(([name, ic], i) => {
          const a = ((offset + (360 / skills.length) * i) * Math.PI) / 180;
          return (
            <div key={name} className="hero-orbit-tile" title={name}
              style={abs({
                left: r + r * Math.cos(a) - tile / 2, top: r + r * Math.sin(a) - tile / 2,
                width: tile, height: tile, padding: tile * 0.18, borderRadius: tile * 0.28,
                background: 'rgba(255,255,255,0.92)', boxShadow: '0 0 18px rgba(252,83,10,0.35)',
              })}>
              <img src={dev(ic)} alt={name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
          );
        })}
      </div>
    ))}
  </>
);

/* The orbit always spins. (The old prefers-reduced-motion rule froze it on phones that have
   "Reduce motion" / battery saver turned on.) */
const OrbitStyles = () => (
  <style>{`
    @keyframes hero-orbit { to { transform: rotate(360deg); } }
    .hero-orbit-ring { animation: hero-orbit var(--d) linear infinite; animation-direction: var(--dir); will-change: transform; }
    .hero-orbit-tile { animation: hero-orbit var(--d) linear infinite; animation-direction: var(--rdir); will-change: transform; }
  `}</style>
);

/* Art: every background object at its exact Figma position, in Figma layer order.
   `dy` shifts the whole artwork vertically (negative = up). */
const Art = ({ dy = 0 }) => (
  <div style={abs({ left: 0, top: dy, width: 1440, height: 1024 })}>
    {/* Adobe Express - file (6) 6: left bolt */}
    <Bolt src={boltLeft} style={{ left: -120, top: 640, width: 378, height: 562 }} />

    {/* right bolt: container 277.768 x 380.631, image 239.203 x 355.957 rotated -6.47deg */}
    <Bolt src={boltRight} base={-6.47}
      style={{ left: 1245, top: 106, width: 277.768, height: 380.631 }}
      imgStyle={{ width: 239.203, height: 355.957 }} />

    {/* Rings: Ellipse 9 / 10 / 11, all centred on 1082,856 */}
    {[[689, 463, 786], [785, 559, 594], [862, 636, 440]].map(([l, t, d]) => (
      <div key={d} style={abs({ left: l, top: t, width: d, height: d, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.24)' })} />
    ))}

    {/* Ellipse 8: the big orange-brown glow, centred bottom-right */}
    <div style={abs({
      left: 223, top: 7, width: 2364, height: 2364, borderRadius: '50%', pointerEvents: 'none',
      background: 'radial-gradient(closest-side, rgba(150,52,8,0.85) 0%, rgba(100,34,5,0.6) 45%, rgba(45,14,2,0.3) 75%, rgba(0,0,0,0) 100%)',
    })} />

    {/* Skills orbit, behind the character */}
    <Orbit />

    {/* Adobe Express - file (5) 3: character, 790.536px, bottom-right (overflows the frame) */}
    <img src={Profilepic} alt="Seifeldin Khaled"
      style={abs({ left: 700, top: 299, width: 790.536, height: 790.536, objectFit: 'cover' })} />
  </div>
);

/* Text + buttons (compact layout so everything fits in the first screen) */
const Copy = () => (
  <>
    <p style={abs({ left: 120, top: 150 })} className="text-[32px] font-medium leading-[normal] text-white/70 whitespace-nowrap">
      Hey, I am <span className="text-[#fc530a]">Seifeldin</span>
    </p>
    <h1 style={abs({ left: 121, top: 192 })} className="text-[96px] font-light leading-[1.05] text-white whitespace-nowrap">
      AI & Software<br />Engineer
    </h1>
    <p style={abs({ left: 121, top: 410 })} className="text-[22px] font-light leading-[normal] text-white whitespace-nowrap">
      Software engineer and researcher building explainable AI from Cairo.
    </p>
    <div style={abs({ left: 120, top: 470 })} className="flex items-center gap-[20px]">
      <a href="#contact" className="bg-[#fc530a] rounded-[50px] px-[24px] py-[16px] text-[32px] font-light leading-[normal] text-white hover:brightness-110 transition">
        Hire me now!
      </a>
      <a href={`mailto:${EMAIL}`} aria-label="Email Seifeldin"
        className="w-[72px] h-[72px] rounded-[50px] border-2 border-white bg-white/10 flex items-center justify-center text-white hover:bg-white/25 transition-colors">
        <Mail style={{ width: 30, height: 30 }} strokeWidth={1.5} />
      </a>
    </div>
    <div style={abs({ left: 120, top: 585, width: 534, height: 1 })} className="bg-white/20" />
  </>
);

/* The Figma glass card (360 x 260) holding About me */
const ABOUT_TEXT = "Computer Science graduate from the GUC building AI and full-stack systems.";

const AboutCardDesktop = () => (
  <div className="backdrop-blur-[8px] bg-white/[0.16] border border-white/50 rounded-[50px] overflow-hidden"
    style={abs({ left: 118, top: 625, width: 360, height: 260 })}>
    <p style={abs({ left: 34, top: 20 })} className="text-[32px] font-light leading-[normal] text-white whitespace-nowrap">About me</p>
    <p style={abs({ left: 34, top: 74, width: 305 })} className="text-[18px] font-normal leading-[normal] text-white">{ABOUT_TEXT}</p>
    <div style={abs({ left: 34, top: 183, width: 62, height: 62 })} className="rounded-full bg-[#9d774d] overflow-hidden">
      <img src={Profilepic} alt="" className="w-full h-full object-cover object-top" />
    </div>
    <div style={abs({ left: 110, top: 191 })} className="flex flex-col gap-px font-medium leading-[normal] whitespace-nowrap">
      <p className="text-[20px] text-white">Seifeldin Khaled</p>
      <p className="text-[16px] text-white/60">AI Software Engineer</p>
    </div>
  </div>
);

const AboutCardMobile = () => (
  <div className="backdrop-blur-[8px] bg-white/[0.16] border border-white/50 rounded-[36px] p-6">
    <p className="text-3xl font-light text-white">About me</p>
    <p className="mt-2 text-base text-white">{ABOUT_TEXT}</p>
    <div className="mt-4 flex items-center gap-4">
      <div className="w-14 h-14 rounded-full bg-[#9d774d] overflow-hidden shrink-0">
        <img src={Profilepic} alt="" className="w-full h-full object-cover object-top" />
      </div>
      <div className="leading-tight font-medium">
        <p className="text-lg text-white">Seifeldin Khaled</p>
        <p className="text-sm text-white/60">AI Software Engineer</p>
      </div>
    </div>
  </div>
);

const Home = () => (
  <section id="home" className="relative w-screen ml-[calc(50%-50vw)]">
    <OrbitStyles />
    <Background />

    {/* Desktop: the Figma layout at full screen width. The Navbar floats over the top strip.
        Frame is 900 tall (not 1024) and the art is shifted up 120px so the hero sits higher. */}
    <div className="hidden lg:block">
      <Scaled w={1440} h={900} fade>
        <Art dy={-120} />
        <Copy />
        <AboutCardDesktop />
      </Scaled>
    </div>

    {/* Mobile / tablet: stacked version using the same art */}
    <div className="lg:hidden relative overflow-hidden">
      <div className="relative z-10 p-6 pt-24 sm:p-10 sm:pt-28 space-y-5">
        <div>
          <p className="text-2xl sm:text-3xl font-medium text-white/70">
            Hey, I am <span className="text-[#fc530a]">Seifeldin</span>
          </p>
          <h1 className="text-5xl sm:text-7xl font-light leading-[1.05] text-white">
            AI & Software<br />Engineer
          </h1>
        </div>
        <p className="text-lg sm:text-xl font-light text-white">Software engineer and researcher building explainable AI from Cairo.</p>
        <div className="flex items-center gap-4">
          <a href="#contact" className="bg-[#fc530a] rounded-full px-6 py-3 text-2xl font-light text-white">Hire me</a>
          <a href={`mailto:${EMAIL}`} aria-label="Email Seifeldin"
            className="w-14 h-14 rounded-full border-2 border-white bg-white/10 flex items-center justify-center text-white">
            <Mail className="w-6 h-6" strokeWidth={1.5} />
          </a>
        </div>
        <AboutCardMobile />
      </div>
      {/* x = orbit centre (1082) - half the window width (900 / 2), so the orbit sits in the middle */}
      <Scaled w={900} h={724} x={632} y={300}>
        <Art />
      </Scaled>
    </div>
  </section>
);

export default Home;