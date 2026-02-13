import React from 'react';
import Hero from './components/Hero';
import SkillMatrix from './components/SkillMatrix';
import Projects from './components/Projects';
import About from './components/About';
import Footer from './components/Footer';
import AIChatWidget from './components/AIChatWidget';

const App: React.FC = () => {
  return (
    <div className="bg-background text-slate-300 min-h-screen font-sans selection:bg-blue-500/30 selection:text-white">
      {/* Navigation - Simple Sticky */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-slate-900/80 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
          <div className="font-display font-bold text-xl text-white tracking-widest">
            TAHA<span className="text-blue-500">.</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Home</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#projects" className="hover:text-white transition-colors">Work</a>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <About />
        <SkillMatrix />
        <Projects />
      </main>

      <Footer />
      
      {/* Chat Widget Floating Action Button */}
      <AIChatWidget />
    </div>
  );
};

export default App;
