import React, { useState } from 'react';
import { ExternalLink, Github, Wallet, ShieldAlert } from 'lucide-react';
import SectionHead from './SectionHead';
import FPL from '../assets/fpl.png';
import Trip from '../assets/trip.png';
import Donation from '../assets/donation.png';
import Advising from '../assets/advising.png';
// import Finance from '../assets/finance.png';  // add a screenshot later, then set img: Finance below
// import Fraud from '../assets/fraud.png';      // same for the fraud detection project

const GITHUB = 'https://github.com/Seifo18';

const projects = [
  { title: 'Finance Tracker', cat: 'Backend & Docker', period: 'Feb 2026 – Jun 2026', img: null, Icon: Wallet, stat: 'Event-Driven API',
    desc: 'A personal finance app with a secure REST API, user login and event tracking, with all services running together in Docker.',
    tech: ['Spring Boot', 'PostgreSQL', 'Docker', 'Maven', 'RabbitMQ'],
    github: 'https://github.com/MarwanSiSi/Finance-Tracker' },
  { title: 'Fraud Detection', cat: 'AI & Security', period: 'Dec 2025 – Feb 2026', img: null, Icon: ShieldAlert, stat: 'Hackathon 3rd Place',
    desc: 'An AI system that spots phishing and fraud messages in English and Arabic, checks links and attachments, and works in real time through Gmail and a Chrome extension.',
    tech: ['Python', 'FastAPI', 'Docker', 'Redis', 'XLM-RoBERTa'],
    github: 'https://github.com/omarabushanab/fraud-detection' },
  { title: 'FPL Predictive Model', cat: 'Graph ML & XAI', period: 'Sep 2025 – Dec 2025', img: FPL, stat: '50K+ Records Modeled',
    desc: 'Machine learning system analyzing 50,000+ Fantasy Premier League player records. Explainable AI with SHAP and LIME, a Neo4j graph architecture, and an end-to-end pipeline with LLM-powered reasoning for performance predictions.',
    tech: ['Neo4j', 'PyTorch', 'SHAP', 'LIME', 'Python'],
    github: 'https://github.com/omarabushanab/FPL-Predictive-Model' },
  { title: 'Virtual Trip Planner', cat: 'Full-stack & MERN', period: 'Sep 2024 – Dec 2024', img: Trip, stat: 'Production MERN',
    desc: 'Full-stack MERN application for personalized vacation planning: itinerary customization, booking integration, real-time budget tracking, push notifications, and a gift marketplace for travelers.',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'REST API'],
    github: 'https://github.com/Seifo18/Trip-Saviour' },
  { title: 'Donation System', cat: 'Secure platform, RBAC', period: 'Feb 2024 – Jun 2024', img: Donation, stat: '3 Access Roles',
    desc: 'Web platform connecting donors with organizations in need. Role-based access for donors, organizations, and administrators, with real-time donation tracking and transparent fund allocation.',
    tech: ['React', 'TypeScript', 'Redux', 'UI/UX', 'Auth'],
    github: 'https://github.com/AbdelrahmanTamer21/SE-Team-Pioneers-83' },
  { title: 'Advising Students System', cat: 'Database optimization', period: 'Sep 2023 – Jan 2024', img: Advising, stat: '-68% Query Latency',
    desc: 'Academic advising platform with an optimized SQL Server design: indexed high-performance queries, a RESTful C# API, and an interface for student-advisor interactions.',
    tech: ['SQL Server', 'C#', '.NET', 'Indexing', 'REST API'],
    github: 'https://github.com/AbdelrahmanTamer21/Database1Project' },
];

const num = (i) => String(i + 1).padStart(2, '0');

/* How much wider the open panel is than a closed one. Scales with the number of projects so the
   open panel keeps about the same share of the row (3.4 for 4 projects, 4.6 for 6). */
const GROW = 1 + projects.length * 0.6;

const Chip = ({ children }) => (
  <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-white/85 border border-white/25">{children}</span>
);

const Actions = ({ github }) => (
  <div className="flex gap-2">
    <button aria-label="Live demo" className="btn-neon w-10 h-10"><ExternalLink className="w-4 h-4" /></button>
    <a href={github || GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub" className="btn-neon-ghost w-10 h-10 !border"><Github className="w-4 h-4" /></a>
  </div>
);

/* Placeholder shown when a project has no screenshot (uses the project's own icon) */
const NoShot = ({ Icon = Wallet, className = '' }) => (
  <div className={`flex items-center justify-center bg-gradient-to-br from-[#fc530a]/20 via-black/40 to-black/60 ${className}`}>
    <Icon className="w-14 h-14 text-[#fc530a]" strokeWidth={1.25} />
  </div>
);

/* The three macOS-style window buttons (close, minimise, zoom) */
const TrafficLights = () => (
  <div className="flex gap-1.5 px-3 py-2 border-b border-white/15">
    <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
    <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
    <span className="w-2 h-2 rounded-full bg-[#28c840]" />
  </div>
);

/* Width shared by the screenshot frame and the text. Viewport-based (not panel-based),
   so nothing reflows while a panel is animating. */
const W = 'clamp(324px, calc(34vw - 56px), 464px)';

/* Desktop: an accordion gallery. Hover (or focus / tap) a panel and it widens; the screenshot
   appears whole (never cropped) in a mini browser frame and the details slide in, while the
   others shrink into slim numbered strips. */
const Panel = ({ p, i, on, setActive }) => (
  <article
    tabIndex={0}
    aria-expanded={on}
    aria-label={p.title}
    onMouseEnter={() => setActive(i)}
    onFocus={() => setActive(i)}
    onClick={() => setActive(i)}
    style={{ flexGrow: on ? GROW : 1, flexBasis: 0 }}
    className={`relative h-full min-w-0 overflow-hidden rounded-[40px] border cursor-pointer outline-none bg-black
      transition-[flex-grow,border-color,box-shadow] duration-700 ease-[cubic-bezier(.4,0,.2,1)]
      focus-visible:ring-2 focus-visible:ring-white ${
        on ? 'border-[#fc530a]/60 shadow-[0_0_60px_rgba(252,83,10,0.22)]' : 'border-white/20'
      }`}
  >
    {/* blurred copy of the screenshot as a colour backdrop (the real one is shown whole below) */}
    {p.img ? (
      <img src={p.img} alt="" aria-hidden="true" draggable={false}
        className={`absolute inset-0 w-full h-full object-cover blur-2xl scale-125 transition-all duration-700 ${
          on ? 'brightness-[.45]' : 'brightness-[.28] grayscale'
        }`} />
    ) : (
      <div className={`absolute inset-0 bg-gradient-to-br from-[#fc530a]/30 to-black transition-opacity duration-700 ${on ? 'opacity-60' : 'opacity-30'}`} />
    )}
    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />

    {/* big number */}
    <span className={`absolute top-6 left-7 text-5xl font-light leading-none transition-colors duration-500 ${on ? 'text-[#fc530a]' : 'text-white/80'}`}>
      {num(i)}
    </span>

    {/* slim-strip title (collapsed) */}
    <span className={`absolute bottom-7 left-1/2 -translate-x-1/2 rotate-180 [writing-mode:vertical-rl] text-xl font-light text-white whitespace-nowrap transition-opacity duration-300 ${
      on ? 'opacity-0' : 'opacity-100 delay-300'
    }`}>
      {p.title}
    </span>

    {/* stat badge (expanded) */}
    {/* <span className={`absolute top-6 right-6 text-sm text-[#fc530a] bg-black/55 border border-[#fc530a]/40 rounded-full px-3 py-1 backdrop-blur transition-all duration-500 ${
      on ? 'opacity-100 delay-300' : 'opacity-0 pointer-events-none'
    }`}>
      {p.stat}
    </span> */}

    {/* The content is centred vertically in the area below the number / badge.
        The wrapper does the centring, the inner column does the fade-in animation. */}
    <div className="absolute inset-x-0 top-[80px] bottom-6 flex items-center justify-center pointer-events-none">
      <div style={{ width: W }}
        className={`flex flex-col gap-4 transition-all duration-500 ${
          on ? 'opacity-100 translate-y-0 delay-300 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}>
        <div className="overflow-hidden rounded-2xl border border-white/25 bg-black/50 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
          <TrafficLights />
          {p.img ? (
            <img src={p.img} alt={`${p.title} screenshot`} draggable={false} className="block w-full h-[170px] object-contain" />
          ) : (
            <NoShot Icon={p.Icon} className="w-full h-[170px]" />
          )}
        </div>

        <div className="space-y-3">
          <p className="text-sm text-[#fc530a]">{p.cat} <span className="text-white/50">· {p.period}</span></p>
          <h3 className="text-2xl font-light text-white leading-tight">{p.title}</h3>
          <p className="text-sm text-white/80 leading-relaxed font-light">{p.desc}</p>
          <div className="flex flex-wrap gap-1.5">{p.tech.map((t) => <Chip key={t}>{t}</Chip>)}</div>
          <div className="pt-1"><Actions github={p.github} /></div>
        </div>
      </div>
    </div>
  </article>
);

/* Mobile / tablet: simple stacked cards with everything visible (screenshot shown whole) */
const Card = ({ p, i }) => (
  <article className="overflow-hidden rounded-[32px] border border-white/30 bg-white/[0.12] backdrop-blur-[8px] flex flex-col">
    <div className="relative h-56 overflow-hidden bg-black">
      {p.img ? (
        <>
          <img src={p.img} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover blur-2xl scale-125 brightness-50" />
          <img src={p.img} alt={`${p.title} screenshot`} className="relative w-full h-full object-contain p-4 pt-14" />
        </>
      ) : (
        <NoShot Icon={p.Icon} className="absolute inset-0" />
      )}
      <span className="absolute top-4 left-5 text-4xl font-light text-[#fc530a] leading-none">{num(i)}</span>
      <span className="absolute top-4 right-4 text-xs text-[#fc530a] bg-black/55 border border-[#fc530a]/40 rounded-full px-3 py-1">{p.stat}</span>
    </div>
    <div className="p-5 space-y-3 flex-1 flex flex-col">
      <p className="text-sm text-[#fc530a]">{p.cat} <span className="text-white/50">· {p.period}</span></p>
      <h3 className="text-2xl font-light text-white">{p.title}</h3>
      <p className="text-sm text-white/80 leading-relaxed font-light">{p.desc}</p>
      <div className="flex flex-wrap gap-1.5">{p.tech.map((t) => <Chip key={t}>{t}</Chip>)}</div>
      <div className="pt-1 mt-auto"><Actions github={p.github} /></div>
    </div>
  </article>
);

const Projects = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="projects">
      <SectionHead title="My Projects" />

      <div className="hidden lg:flex gap-3 h-[650px]">
        {projects.map((p, i) => <Panel key={p.title} p={p} i={i} on={active === i} setActive={setActive} />)}
      </div>

      <div className="lg:hidden grid sm:grid-cols-2 gap-5">
        {projects.map((p, i) => <Card key={p.title} p={p} i={i} />)}
      </div>

      <div className="mt-8 text-center">
        <a href={GITHUB} target="_blank" rel="noreferrer" className="btn-neon px-7 py-3 text-lg">
          <Github className="w-5 h-5" /> View more on GitHub
        </a>
      </div>
    </section>
  );
};

export default Projects;