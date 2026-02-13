import React from 'react';
import { Github, Mail, Linkedin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 py-12 border-t border-slate-900">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h3 className="text-2xl font-display font-bold text-white tracking-tighter">TAHA.</h3>
          <p className="text-slate-500 text-sm mt-2">© {new Date().getFullYear()} All rights reserved.</p>
        </div>
        
        <div className="flex gap-6">
          <a href="#" className="text-slate-400 hover:text-white transition-colors">
            <Github className="w-5 h-5" />
          </a>
          <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="#" className="text-slate-400 hover:text-pink-400 transition-colors">
            <Instagram className="w-5 h-5" />
          </a>
          <a href="mailto:contact@taha.dev" className="text-slate-400 hover:text-emerald-400 transition-colors">
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
