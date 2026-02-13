import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_DATA } from '../constants';

const SkillMatrix: React.FC = () => {
  return (
    <section id="skills" className="py-24 relative bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Skill Matrix
          </h2>
          <div className="w-20 h-1 bg-blue-600 rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {SKILL_DATA.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="text-xl font-bold text-slate-300 mb-6 flex items-center gap-3">
                <span className="w-2 h-8 bg-gradient-to-b from-blue-500 to-transparent rounded-full" />
                {category.title}
              </h3>
              
              <div className="grid grid-cols-1 gap-4">
                {category.skills.map((skill, sIdx) => (
                  <motion.div
                    key={sIdx}
                    whileHover={{ scale: 1.02, backgroundColor: 'rgba(30, 41, 59, 0.8)' }}
                    className="flex items-center gap-4 p-4 bg-slate-800/40 border border-slate-700/50 rounded-xl transition-colors group"
                  >
                    <div className={`p-3 rounded-lg bg-slate-900 ${skill.color}`}>
                      <skill.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-200 group-hover:text-blue-400 transition-colors">{skill.name}</h4>
                      <p className="text-sm text-slate-500">{skill.level}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillMatrix;
