
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/40 z-10" />
      
      {/* Background Image/Video Placeholder */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-[10s] hover:scale-110"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600585154526-990dcea4d4d9?auto=format&fit=crop&q=80&w=2000)' }}
      />

      <div className="relative z-20 container mx-auto px-6 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block text-amber-500 font-medium tracking-[0.3em] uppercase mb-4 text-sm md:text-base">
            O Luxo Redefinido
          </span>
          <h1 className="text-5xl md:text-8xl font-serif font-bold leading-tight mb-8">
            Soluções completas em <br />
            <span className="italic">Imóveis e Construção</span>
          </h1>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <motion.a 
              href="#featured"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-amber-600 text-white px-10 py-5 rounded-full text-sm font-bold tracking-[0.2em] uppercase transition-all shadow-xl hover:bg-amber-700"
            >
              Ver Imóveis
            </motion.a>
            <motion.a 
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-10 py-5 rounded-full text-sm font-bold tracking-[0.2em] uppercase transition-all hover:bg-white/20"
            >
              Falar com Especialista
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white flex flex-col items-center opacity-70"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] mb-2 font-medium">Scroll</span>
        <ChevronDown size={20} />
      </motion.div>
    </section>
  );
};

export default Hero;
