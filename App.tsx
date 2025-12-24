
import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import { ChefHat, Phone, Menu, X, Instagram, Linkedin, Mail, MapPin } from 'lucide-react';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const hotelLogos = [
    { name: "Old Palace Resort", url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=400" },
    { name: "Jaz Aquamarine", url: "https://images.unsplash.com/photo-1544124499-58912cbddaad?auto=format&fit=crop&q=80&w=400" },
    { name: "Holiday Inn", url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=400" },
    { name: "Sahl Hasheesh", url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&q=80&w=400" },
    { name: "Red Sea Hotels", url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=400" },
  ];

  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#d4af37] selection:text-black">
      {/* Premium Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/10 py-3' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gold-gradient rounded-xl flex items-center justify-center shadow-lg">
              <ChefHat size={24} className="text-black" />
            </div>
            <span className="text-2xl font-black font-serif gold-text tracking-tighter">Mohamed Moharram</span>
          </div>

          <div className="hidden md:flex items-center gap-10">
            <a href="mailto:hmed434or@gmail.com" className="bg-gold-gradient text-black px-8 py-3 rounded-xl font-black text-sm hover:scale-105 transition-all shadow-xl animate-pulse-gold">
              CONTACT ME
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-white" onClick={() => setMobileMenu(!mobileMenu)}>
            {mobileMenu ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 z-[110] bg-black/95 backdrop-blur-2xl transition-transform duration-500 md:hidden ${mobileMenu ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col items-center justify-center h-full gap-10">
          <button className="absolute top-8 right-8" onClick={() => setMobileMenu(false)}><X size={32}/></button>
          <div className="w-20 h-20 bg-gold-gradient rounded-3xl flex items-center justify-center mb-4">
             <ChefHat size={40} className="text-black" />
          </div>
          <a href="mailto:hmed434or@gmail.com" className="text-3xl font-serif gold-text font-black" onClick={() => setMobileMenu(false)}>Contact Me</a>
          <a href="tel:+201003967644" className="text-xl text-gray-400 font-bold" onClick={() => setMobileMenu(false)}>+201003967644</a>
          <p className="text-gray-500 text-sm">hmed434or@gmail.com</p>
        </div>
      </div>

      <main>
        <Hero />
        
        {/* Luxury Hotel Visual Marquee */}
        <div className="py-16 bg-white/5 border-y border-white/10 overflow-hidden relative">
           <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black z-10 pointer-events-none" />
           <div className="flex animate-marquee gap-8 whitespace-nowrap">
             {[...hotelLogos, ...hotelLogos].map((hotel, i) => (
               <div key={i} className="inline-block relative group">
                 <div className="w-80 h-48 rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black">
                   <img 
                    src={hotel.url} 
                    alt={hotel.name} 
                    className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" 
                   />
                   <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-white font-bold text-lg bg-black/60 px-4 py-2 rounded-full backdrop-blur-sm border border-[#d4af37]/30">{hotel.name}</span>
                   </div>
                 </div>
               </div>
             ))}
           </div>
        </div>

        <Experience />
        <Skills />

        {/* Philosophy */}
        <section className="py-32 relative">
          <div className="container mx-auto px-6 text-center">
            <div className="max-w-4xl mx-auto glass-card p-10 md:p-16 rounded-[4rem] border-t-2 border-t-[#d4af37] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4af37] opacity-5 rounded-full blur-[100px]" />
              <span className="text-6xl gold-text mb-8 block font-serif leading-none">"</span>
              <h3 className="text-2xl md:text-5xl font-serif font-bold italic mb-10 leading-relaxed px-4">
                Culinary art is not just about preparing meals, it's about <span className="gold-text">creating memories</span> through the balance of flavor and presentation.
              </h3>
              <div className="w-20 h-1 bg-[#d4af37] mx-auto mb-8 shadow-[0_0_10px_#d4af37]" />
              <p className="text-[#d4af37] font-bold text-xl uppercase tracking-widest">Mohamed Moharram</p>
              <p className="text-gray-500 text-sm mt-1 uppercase tracking-widest">Senior Sous Chef • Culinary Expert</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#050505] pt-24 pb-32 md:pb-12 border-t border-white/10">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="text-left">
             <div className="flex items-center justify-start gap-3 mb-6">
                <ChefHat className="text-[#d4af37]" size={32} />
                <h4 className="text-2xl font-black gold-text font-serif">Moharram</h4>
             </div>
             <p className="text-gray-500 leading-loose">
               Over two decades serving elite Egyptian resorts. Specialized in large-scale kitchen management, HACCP standards, and global menu development.
             </p>
          </div>
          
          <div className="flex flex-col items-start gap-6">
             <h5 className="text-xl font-bold mb-4 gold-text">Contact Information</h5>
             <a href="tel:+201003967644" className="group flex items-center gap-3 text-gray-400 hover:text-[#d4af37] transition-all">
               <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-[#d4af37] group-hover:text-black transition-all">
                <Phone size={18} />
               </div>
               <span className="font-medium">+201003967644</span>
             </a>
             <a href="mailto:hmed434or@gmail.com" className="group flex items-center gap-3 text-gray-400 hover:text-[#d4af37] transition-all">
               <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-[#d4af37] group-hover:text-black transition-all">
                <Mail size={18} />
               </div>
               <span className="font-medium">hmed434or@gmail.com</span>
             </a>
             <div className="flex items-center gap-3 text-gray-400">
               <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                <MapPin size={18} className="text-[#d4af37]" />
               </div>
               <span className="font-medium">Hurghada / Assiut, Egypt</span>
             </div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-8">
             <h5 className="text-xl font-bold gold-text">Connect</h5>
             <div className="flex gap-4">
                <a href="#" className="w-14 h-14 rounded-2xl glass-card flex items-center justify-center hover:bg-[#d4af37] hover:text-black transition-all shadow-xl">
                    <Instagram size={24} />
                </a>
                <a href="#" className="w-14 h-14 rounded-2xl glass-card flex items-center justify-center hover:bg-[#d4af37] hover:text-black transition-all shadow-xl">
                    <Linkedin size={24} />
                </a>
             </div>
             <button 
              onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
              className="text-xs uppercase tracking-widest text-gray-500 hover:text-[#d4af37] transition-colors"
             >
              Back to top ↑
             </button>
          </div>
        </div>
        
        <div className="container mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
          <p className="font-medium tracking-widest uppercase">Senior Sous Chef Portfolio • 2024</p>
          <p className="mt-4 md:mt-0 opacity-50">All Rights Reserved © Mohamed Moharram</p>
        </div>
      </footer>

      {/* Floating Action Button for Mobile Contact */}
      <div className="fixed bottom-6 right-6 z-[90] md:hidden">
        <a 
          href="mailto:hmed434or@gmail.com" 
          className="w-14 h-14 bg-gold-gradient text-black rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(212,175,55,0.5)]"
        >
          <Mail size={24} />
        </a>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 50s linear infinite;
        }
        ::selection {
          background: #d4af37;
          color: black;
        }
      `}</style>
    </div>
  );
};

export default App;
