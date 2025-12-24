
import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS, CERTIFICATIONS } from '../constants';
import { Award, CheckCircle2 } from 'lucide-react';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-4xl font-serif font-bold mb-8 flex items-center gap-4">
              <Award className="text-[#d4af37]" size={32} />
              Culinary <span className="gold-gradient">Mastery</span>
            </h2>
            <div className="space-y-8">
              {SKILLS.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-gray-200">{skill.name}</span>
                    <span className="text-[#d4af37]">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="h-full bg-gold-gradient rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 p-10 rounded-4xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Award size={150} />
            </div>
            <h2 className="text-3xl font-serif font-bold mb-10">Expertise & <span className="gold-gradient">Certifications</span></h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {CERTIFICATIONS.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10 hover:border-[#d4af37]/20 transition-all"
                >
                  <CheckCircle2 className="text-[#d4af37]" size={20} />
                  <span className="text-gray-300 font-medium">{cert}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 pt-12 border-t border-white/10">
              <h3 className="text-xl font-bold mb-4">Languages</h3>
              <div className="flex gap-4">
                <div className="bg-[#d4af37] text-black px-4 py-2 rounded-full font-bold">Arabic - Native</div>
                <div className="bg-white/10 text-white px-4 py-2 rounded-full border border-white/20">English - Conversational</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
