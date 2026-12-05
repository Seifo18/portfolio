import React, { useState } from 'react';
import { MapPin, Send } from 'lucide-react';
import SectionHead from './SectionHead';

const EMAIL = 'sksoliman18@gmail.com';

const GITHUB = 'https://github.com/Seifo18';
const LINKEDIN = 'https://www.linkedin.com/in/seifeldin-khaled-b5a630264/';
const INSTAGRAM = 'https://www.instagram.com/seifkhaleeddd/';
const FACEBOOK = 'https://www.facebook.com/seif.khaled.3591';

const field = 'w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/30 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#fc530a] focus:ring-1 focus:ring-[#fc530a] transition-all';

/* Brand logos as inline SVGs */
const GithubIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const LinkedinIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const InstagramIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const socials = [
  { Icon: GithubIcon, label: 'GitHub', href: GITHUB },
  { Icon: LinkedinIcon, label: 'LinkedIn', href: LINKEDIN },
  { Icon: InstagramIcon, label: 'Instagram', href: INSTAGRAM },
  { Icon: FacebookIcon, label: 'Facebook', href: FACEBOOK },
];

const Contact = () => {
  const [f, setF] = useState({ name: '', email: '', subject: '', message: '' });
  const on = (k) => (e) => setF({ ...f, [k]: e.target.value });

  // Opens the visitor's mail app with the message pre-filled (no backend needed)
  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(f.subject.trim() || `Portfolio inquiry from ${f.name}`);
    const body = encodeURIComponent(`${f.message}\n\n— ${f.name} (${f.email})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="space-y-6">
      <div className="glass-card w-full p-8 sm:p-12 min-h-[520px]">
        <SectionHead title="Contact" />
        <form onSubmit={submit} className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="c-name" className="block text-sm text-white/60 mb-1.5">Name</label>
              <input id="c-name" required value={f.name} onChange={on('name')} placeholder="Your name" className={field} />
            </div>
            <div>
              <label htmlFor="c-email" className="block text-sm text-white/60 mb-1.5">Email</label>
              <input id="c-email" type="email" required value={f.email} onChange={on('email')} placeholder="you@domain.com" className={field} />
            </div>
          </div>
          <div>
            <label htmlFor="c-subject" className="block text-sm text-white/60 mb-1.5">Subject</label>
            <input id="c-subject" required value={f.subject} onChange={on('subject')} placeholder="What is this about?" className={field} />
          </div>
          <div>
            <label htmlFor="c-msg" className="block text-sm text-white/60 mb-1.5">Message</label>
            <textarea id="c-msg" rows={8} required value={f.message} onChange={on('message')} placeholder="Tell me about your project, role, or research idea..." className={`${field} resize-none`} />
          </div>
          <button type="submit" className="btn-neon w-full py-3.5 text-lg">
            <Send className="w-4 h-4" /> Send message
          </button>
        </form>
      </div>

      <footer className="glass-card !rounded-full px-8 py-4 flex flex-col sm:flex-row items-center justify-between text-sm text-white/60 gap-3">
        <div className="flex items-center gap-3">
          {socials.map(({ Icon, label, href }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}
              className="w-9 h-9 rounded-full border border-white/30 bg-white/10 flex items-center justify-center text-white/80 hover:text-[#fc530a] hover:border-[#fc530a]/70 hover:bg-[#fc530a]/10 transition-colors">
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <a href="#home" className="hover:text-[#c68313] transition-colors">Back to top</a>
          <span className="text-white/20">|</span>
          <span className="text-[#c68313] flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> Cairo, Egypt</span>
        </div>
      </footer>
    </section>
  );
};

export default Contact;