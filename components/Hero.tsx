
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChefHat, MapPin, Phone, Calendar, ArrowDown, Mail } from 'lucide-react';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const yImage = useTransform(scrollY, [0, 500], [0, -50]);
  const yText = useTransform(scrollY, [0, 500], [0, 100]);
  const rotate = useTransform(scrollY, [0, 500], [0, 10]);

  // Using the filename specified by the user
  const profileImage = "g.jpeg";

  return (
    <section className="relative min-h-[100vh] flex items-center justify-center pt-24 pb-12 px-6 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#d4af37] blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900 blur-[150px] rounded-full" />
      </div>

      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          style={{ y: yText }}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="text-left"
        >
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '100px' }}
            className="h-1 bg-[#d4af37] mb-6 hidden lg:block"
          />
          <h2 className="text-[#d4af37] font-bold tracking-[0.2em] mb-4 text-sm md:text-base uppercase">Global Culinary Expert</h2>
          <h1 className="text-6xl md:text-9xl font-serif font-black mb-6 leading-[0.9]">
            Mohamed <br />
            <span className="gold-text">Moharram</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-xl leading-relaxed font-light">
            Over 25 years of culinary mastery in Egypt's premier resorts. A prestigious journey from Commis Chef to Senior Sous Chef at world-class luxury institutions.
          </p>

          <div className="flex flex-wrap justify-start gap-3 mb-12">
            {[
              { icon: MapPin, text: 'Hurghada / Assiut, Egypt' },
              { icon: Phone, text: '+201003967644' },
              { icon: Calendar, text: 'Oct 12, 1976' }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 bg-white/5 border border-white/10 px-5 py-3 rounded-2xl glass-card">
                <item.icon size={16} className="text-[#d4af37]" />
                <span className="text-xs md:text-sm text-gray-200">{item.text}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-start">
            <motion.a 
              href="mailto:hmed434or@gmail.com"
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(212,175,55,0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="bg-gold-gradient text-black px-12 py-6 rounded-2xl font-black text-xl flex items-center justify-center gap-3 animate-pulse-gold shadow-2xl"
            >
              CONTACT NOW <Mail size={24} />
            </motion.a>
            <motion.button
              onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
              whileHover={{ backgroundColor: 'rgba(212,175,55,0.1)' }}
              className="border-2 border-[#d4af37] text-[#d4af37] px-12 py-6 rounded-2xl font-bold text-xl text-center"
            >
              VIEW EXPERIENCE
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          style={{ y: yImage, rotateY: rotate }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative px-4 lg:px-0 flex justify-center lg:justify-end"
        >
          {/* Main Profile Image Container */}
          <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.8)] border-4 border-[#d4af37]/30 aspect-[3/4] w-full max-w-md bg-[#1a1a1a]">
            <img 
              src={profileImage} 
              alt="Senior Sous Chef Mohamed Moharram"
              className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
              onError={(e) => {
                e.currentTarget.src = "https://ui-avatars.com/api/?name=Mohamed+Moharram&background=d4af37&color=000&size=512";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-10 left-10 right-10 text-left">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#d4af37] rounded-full mb-4 shadow-[0_0_20px_#d4af37]">
                <ChefHat className="text-black" size={32} />
              </div>
              <h3 className="text-3xl font-serif font-bold mb-1 text-white">Mohamed Moharram</h3>
              <p className="text-[#d4af37] font-medium tracking-widest uppercase text-xs">Senior Sous Chef • Professional</p>
            </div>
          </div>
          
          {/* 3D Decorative Badges */}
          <motion.div 
            animate={{ y: [0, -15, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -top-6 -right-6 bg-white/5 backdrop-blur-2xl border border-white/10 p-6 rounded-3xl shadow-2xl hidden md:block z-20"
          >
             <p className="text-4xl font-black gold-text">25+</p>
             <p className="text-[10px] text-gray-400 uppercase tracking-widest">Years Expertise</p>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 15, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            className="absolute -bottom-6 -left-6 bg-white/5 backdrop-blur-2xl border border-white/10 p-5 rounded-3xl shadow-2xl hidden md:block z-20"
          >
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <p className="text-xs font-bold text-gray-300">AVAILABLE FOR HIRE</p>
             </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer opacity-50 hover:opacity-100 transition-opacity"
        onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <ArrowDown className="text-[#d4af37]" />
      </motion.div>
    </section>
  );
};

export default Hero;
