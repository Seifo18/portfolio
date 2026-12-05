import React from 'react';
import { GraduationCap, Award, Briefcase, Code2, Users, Calendar } from 'lucide-react';
import SectionHead from './SectionHead';

const jobs = [
  { Icon: Code2, role: 'IT Infrastructure & Analytics Intern', org: 'Ezz Steel', date: 'Aug 2025 – Sep 2025',
    pts: ['Mastered Oracle ERP systems and business process optimization', 'Implemented network security protocols to safeguard critical infrastructure', 'Designed and deployed interactive Power BI dashboards'],
    tags: ['Oracle ERP', 'Network Security', 'Power BI'] },
  { Icon: Briefcase, role: 'Frontend Developer Intern', org: 'IT-BLOCKS | Professional Software Services', date: 'Feb 2025 – May 2025',
    pts: ['Built responsive components with HTML, CSS, JavaScript, and Umbraco CMS', 'Led UI/UX enhancements for the National Investment Bank (NIB) web platform', 'Collaborated with designers and backend engineers'],
    tags: ['HTML/CSS', 'JavaScript', 'Umbraco', 'UI/UX'] },
  { Icon: Users, role: 'Junior Teaching Assistant', org: 'German University in Cairo', date: 'Feb 2024 – Jun 2024',
    pts: ['Taught the CS2 course, introducing OOP principles using Java', 'Led interactive lab sessions on advanced programming techniques'],
    tags: ['Java', 'OOP', 'Teaching'] },
];

const Chip = ({ children }) => (
  <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-white/80 border border-white/25">{children}</span>
);

// Same look as the hero card: frosted glass, thin white border, 50px corners
const heroCard = 'backdrop-blur-[8px] bg-white/[0.16] border border-white/50 rounded-[50px] px-7 py-7 sm:px-9 sm:py-8';

const IconTile = ({ children, small }) => (
  <div className={`${small ? 'w-9 h-9' : 'w-12 h-12'} shrink-0 rounded-full bg-[#fc530a]/15 border border-[#fc530a]/50 flex items-center justify-center text-[#fc530a]`}>{children}</div>
);

const About = () => (
  <section id="about" className="space-y-6">
    <div className="grid md:grid-cols-2 gap-6 items-stretch">
      <div className={heroCard}>
        <div className="flex items-start gap-4">
          <IconTile><GraduationCap className="w-5 h-5" /></IconTile>
          <div className="flex-1">
            <p className="text-sm text-[#fc530a]">Education</p>
            <h3 className="text-2xl font-medium text-white">German University in Cairo</h3>
            <p className="text-base font-light text-white/80">B.Sc. Computer Science &amp; Engineering</p>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="rounded-3xl bg-white/10 p-4"><p className="text-xs text-white/60">GPA</p><p className="font-medium text-[#fc530a]">B+ / Very Good</p></div>
              <div className="rounded-3xl bg-white/10 p-4"><p className="text-xs text-white/60">Duration</p><p className="font-medium text-[#fc530a]">2021 – 2026</p></div>
            </div>
            <p className="text-sm font-light text-white/60 mt-3">Specializing in AI, Machine Learning, and Full-Stack Development</p>
          </div>
        </div>
      </div>

      <div className={heroCard}>
        <div className="flex items-start gap-4">
          <IconTile><Award className="w-5 h-5" /></IconTile>
          <div className="flex-1">
            <p className="text-sm text-[#fc530a]">Bachelor thesis, grade A</p>
            <h3 className="text-2xl font-medium text-white leading-snug">Vision-Language Models for Medical Image Analysis</h3>
            <p className="text-base font-light text-white/80 mt-2">
              Achieved <span className="text-[#fc530a] font-medium">92% classification accuracy</span> for Atelectasis detection in chest X-ray images.
            </p>
            <div className="flex flex-wrap gap-1.5 mt-4"><Chip>Computer Vision</Chip><Chip>NLP</Chip><Chip>Medical AI</Chip></div>
          </div>
        </div>
      </div>
    </div>

    <div className="glass-card p-6 sm:p-8">
      <SectionHead title="Career Journey"  />
      <div className="relative pl-6 sm:pl-8 space-y-5 before:absolute before:left-[7px] sm:before:left-[9px] before:top-1 before:bottom-1 before:w-px before:bg-gradient-to-b before:from-[#fc530a] before:to-[#fc530a]/10">
        {jobs.map(({ Icon, role, org, date, pts, tags }) => (
          <div key={role} className="relative">
            <span className="absolute -left-6 sm:-left-8 top-6 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-black border-2 border-[#fc530a] shadow-[0_0_10px_rgba(252,83,10,.6)]" />
            <div className="glass-subcard p-5">
              <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-3">
                  <IconTile small><Icon className="w-4 h-4" /></IconTile>
                  <div><h3 className="text-base font-medium text-white">{role}</h3><p className="text-sm text-[#fc530a]">{org}</p></div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs text-white/80 px-3 py-1 rounded-full border border-[#c68313]">
                  <Calendar className="w-3 h-3 text-[#c68313]" />{date}
                </span>
              </div>
              <ul className="space-y-1.5 text-sm text-white/80 font-light">
                {pts.map((p) => <li key={p} className="flex gap-2"><span className="text-[#fc530a]">▹</span>{p}</li>)}
              </ul>
              <div className="flex flex-wrap gap-1.5 mt-3">{tags.map((t) => <Chip key={t}>{t}</Chip>)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default About;