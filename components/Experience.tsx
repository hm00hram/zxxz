
import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCES } from '../constants';
import { Award, Hotel, MapPin, ExternalLink } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-block px-6 py-2 bg-white/5 border border-white/10 rounded-full mb-6"
          >
            <span className="text-[#d4af37] text-sm font-bold tracking-widest uppercase">Professional Path in Elite Resorts</span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-4">Milestones of <span className="gold-text">Excellence</span></h2>
          <p className="text-gray-500 max-w-2xl mx-auto font-light">A career dedicated to the highest standards of international hospitality chains in Egypt.</p>
        </div>

        <div className="max-w-6xl mx-auto space-y-32 relative">
          <div className="absolute top-0 bottom-0 left-[20px] md:left-1/2 w-[2px] bg-gradient-to-b from-transparent via-[#d4af37] to-transparent opacity-30" />

          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`relative flex flex-col md:flex-row items-center gap-12 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="flex-1 w-full pl-12 md:pl-0">
                <div className="glass-card p-8 md:p-12 rounded-[3rem] border-l-4 md:border-l-0 md:border-r-4 border-[#d4af37] group hover:bg-white/5 transition-all duration-500 shadow-2xl relative overflow-hidden">
                  <div className="flex flex-col gap-1 mb-6">
                    <span className="text-[#d4af37] font-black text-sm tracking-[0.2em]">{exp.period}</span>
                    <h3 className="text-3xl md:text-4xl font-bold group-hover:text-[#d4af37] transition-colors font-serif">{exp.title}</h3>
                    <div className="flex flex-wrap items-center gap-3 text-gray-400 text-sm mt-3 font-medium">
                      <div className="flex items-center gap-2 bg-white/5 px-3 py-1 rounded-full">
                        <Hotel size={14} className="text-[#d4af37]" />
                        <span className="text-gray-200">{exp.hotel}</span>
                      </div>
                      <div className="flex items-center gap-2 bg-white/5 px-3 py-1 rounded-full">
                        <MapPin size={14} className="text-[#d4af37]" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>
                  
                  <ul className="space-y-4 mb-8">
                    {exp.details.map((detail, idx) => (
                      <li key={idx} className="text-gray-400 text-sm md:text-base leading-relaxed flex items-start gap-3">
                        <span className="w-1.5 h-1.5 bg-[#d4af37] rounded-full mt-2.5 flex-shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  <a 
                    href={`https://www.google.com/search?q=${encodeURIComponent(exp.hotel)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#d4af37] hover:text-white transition-colors text-sm font-bold border-b border-[#d4af37]/30 pb-1"
                  >
                    View Hotel Details <ExternalLink size={14} />
                  </a>
                </div>
              </div>

              <div className="absolute left-[20px] md:left-1/2 top-0 -translate-x-1/2 w-12 h-12 bg-black border-2 border-[#d4af37] rounded-full z-10 flex items-center justify-center">
                 <div className="w-4 h-4 bg-[#d4af37] rounded-full animate-pulse shadow-[0_0_15px_#d4af37]" />
              </div>

              <div className="flex-1 w-full pl-12 md:pl-0">
                <div className="group relative h-[400px] rounded-[3rem] overflow-hidden shadow-2xl border border-white/10">
                  <img src={exp.imageUrl} alt={exp.hotel} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-8 left-8">
                    <Award className="text-[#d4af37]" size={48} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
