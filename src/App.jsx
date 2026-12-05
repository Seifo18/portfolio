import React from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
import Services from './components/Services';
import Contact from './components/Contact';

const App = () => (
  <div className="relative min-h-screen bg-obsidian text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
    {/* Ambient glow + floating glass shapes */}
    <div className="fixed inset-0 bg-mesh-glow pointer-events-none -z-10" />
    <div className="fixed top-1/4 -left-32 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />
    <div className="fixed top-2/3 -right-32 w-96 h-96 bg-sky-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
    <div className="hidden lg:block fixed top-24 right-16 cube-3d opacity-60 animate-pulse pointer-events-none -z-10" />
    <div className="hidden lg:block fixed top-1/2 right-12 cube-diamond opacity-60 pointer-events-none -z-10" />
    <div className="hidden lg:block fixed bottom-44 left-10 cube-diamond opacity-50 pointer-events-none -z-10" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <Navbar />
      <Home />
      <About />
      <Projects />
      <Services />
      <Contact />
    </div>
  </div>
);

export default App;