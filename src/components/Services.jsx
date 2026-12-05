import React, { useState } from 'react';
import { Brain, GitMerge, Database, ArrowUpRight } from 'lucide-react';
import SectionHead from './SectionHead';

const services = [
  { Icon: Brain, title: 'AI & Deep Learning', desc: 'Supervised learning, CNN medical imaging classification, and graph neural network modeling.', stack: ['PyTorch', 'Scikit-Learn'] },
  { Icon: GitMerge, title: 'Full-Stack Dev', desc: 'MERN applications, secure REST APIs, role-based workflows, and scalable architectures.', stack: ['React', 'Node', 'Express'] },
  { Icon: Database, title: 'Data Engineering', desc: 'Building reliable data pipelines, from ingestion and cleaning to storage and modeling, so raw data becomes ready for analysis.', stack: ['Python', 'PostgreSQL', 'MongoDB'] },
];

const num = (i) => String(i + 1).padStart(2, '0');

const ServiceStyles = () => (
  <style>{`
    @keyframes svc-in { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
    @keyframes svc-spin { to { transform: rotate(360deg); } }
    .svc-in   { animation: svc-in .55s cubic-bezier(.4, 0, .2, 1) both; }
    .svc-ring { animation: svc-spin 30s linear infinite; }
    .svc-pill { display: inline-block; animation: svc-spin 30s linear infinite reverse; }
    @media (prefers-reduced-motion: reduce) { .svc-in, .svc-ring, .svc-pill { animation: none; } }
  `}</style>
);

/* The stack items orbit around the service icon, like the rings in the hero */
const OrbitVisual = ({ Icon, stack }) => (
  <div className="relative mx-auto w-[260px] h-[260px] sm:w-[300px] sm:h-[300px]" aria-hidden="true">
    <div className="absolute inset-0 rounded-full border border-white/25" />
    <div className="absolute inset-[16%] rounded-full border border-dashed border-white/15" />

    <div className="absolute inset-0 svc-ring">
      {stack.map((t, i) => {
        const a = (-90 + (360 / stack.length) * i) * (Math.PI / 180);
        return (
          <div key={t} className="absolute" style={{ left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%`, transform: 'translate(-50%, -50%)' }}>
            <span className="svc-pill whitespace-nowrap rounded-full bg-black/70 border border-[#fc530a]/60 px-3 py-1 text-xs text-white backdrop-blur">{t}</span>
          </div>
        );
      })}
    </div>

    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-24 h-24 rounded-full bg-[#fc530a]/15 border border-[#fc530a]/50 flex items-center justify-center text-[#fc530a] shadow-[0_0_50px_rgba(252,83,10,0.35)]">
        <Icon className="w-10 h-10" strokeWidth={1.5} />
      </div>
    </div>
  </div>
);

const Services = () => {
  const [active, setActive] = useState(0);
  const s = services[active];

  return (
    <section id="services" className="glass-card p-6 sm:p-8">
      <ServiceStyles />
      <SectionHead title="Services" />

      <div className="grid lg:grid-cols-[300px_1fr] gap-5">
        {/* menu */}
        <div role="tablist" aria-label="Services" className="grid sm:grid-cols-3 lg:grid-cols-1 gap-2 content-start">
          {services.map(({ title }, i) => {
            const on = active === i;
            return (
              <button key={title} role="tab" aria-selected={on}
                onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}
                className={`group flex items-center gap-4 rounded-[28px] border px-5 py-4 text-left transition-colors duration-300 ${
                  on ? 'bg-white/[0.14] border-white/40' : 'bg-transparent border-transparent hover:bg-white/5'
                }`}>
                <span className={`text-sm transition-colors ${on ? 'text-[#fc530a]' : 'text-white/40'}`}>{num(i)}</span>
                <span className={`flex-1 text-lg transition-colors ${on ? 'text-white font-medium' : 'text-white/60 font-light'}`}>{title}</span>
                <ArrowUpRight className={`w-5 h-5 transition-all duration-300 ${on ? 'text-[#fc530a] opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'}`} />
              </button>
            );
          })}
        </div>

        {/* preview */}
        <div role="tabpanel" className="relative overflow-hidden rounded-[40px] border border-white/30 bg-white/[0.08] backdrop-blur-[8px] min-h-[340px]">
          <div key={active} className="svc-in grid md:grid-cols-[1.1fr_.9fr] items-center gap-8 p-7 sm:p-10">
            <div className="space-y-4">
              <span className="block text-7xl font-light leading-none text-[#fc530a]/90">{num(active)}</span>
              <h3 className="text-3xl font-light text-white">{s.title}</h3>
              <p className="text-base text-white/75 font-light leading-relaxed max-w-md">{s.desc}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                {s.stack.map((t) => (
                  <span key={t} className="text-xs px-3 py-1 rounded-full bg-white/10 text-white/85 border border-white/25">{t}</span>
                ))}
              </div>
            </div>
            <OrbitVisual Icon={s.Icon} stack={s.stack} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;