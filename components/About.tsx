import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#0B1120] relative overflow-hidden">
      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
      
      <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-block p-1 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 mb-8"
        >
          <div className="bg-slate-900 rounded-full px-6 py-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-bold tracking-wider text-sm uppercase">
              The Persona
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
            "I don't just write code.<br />
            I direct the logic."
          </h2>
          
          <div className="text-lg md:text-xl text-slate-400 leading-relaxed space-y-6">
            <p>
              I am <strong className="text-white">Taha</strong>, a 19-year-old technical artist based in Iran. 
              While most professionals choose a lane, I built a bridge.
            </p>
            <p>
              I combine the structural discipline of <span className="text-blue-400 font-mono">C#</span> and <span className="text-emerald-400 font-mono">SQL</span> with the fluid, 
              emotive power of <span className="text-purple-400">Video Production</span>. 
              Whether optimizing a database query or frame-blending a complex transition, 
              my goal remains the same: Precision, Performance, and Impact.
            </p>
          </div>
        </motion.div>

        {/* Stats / Quick Facts */}
        <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 border-t border-slate-800 pt-12"
        >
            <div>
                <h4 className="text-3xl font-bold text-white">3+</h4>
                <p className="text-slate-500 text-sm mt-1">Years Experience</p>
            </div>
            <div>
                <h4 className="text-3xl font-bold text-white">20+</h4>
                <p className="text-slate-500 text-sm mt-1">Projects Shipped</p>
            </div>
            <div>
                <h4 className="text-3xl font-bold text-white">C#</h4>
                <p className="text-slate-500 text-sm mt-1">Native Fluency</p>
            </div>
             <div>
                <h4 className="text-3xl font-bold text-white">4K</h4>
                <p className="text-slate-500 text-sm mt-1">Workflow Ready</p>
            </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
