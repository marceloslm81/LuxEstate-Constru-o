
import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Counter: React.FC<{ end: number; duration: number; suffix?: string }> = ({ end, duration, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let startTime: number | null = null;
      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const ConstructionSection: React.FC = () => {
  return (
    <section id="construction" className="relative py-24 overflow-hidden">
      {/* Background Parallax Simulation */}
      <div 
        className="absolute inset-0 bg-fixed bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=2000)' }}
      />
      <div className="absolute inset-0 bg-stone-900/80 backdrop-blur-sm" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-4 block">Engenharia de Precisão</span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8">Construímos o futuro <br />com bases sólidas</h2>
          <p className="text-stone-300 text-lg leading-relaxed mb-10">
            Nossa divisão de construção civil foca em inovação tecnológica e sustentabilidade. 
            Cada projeto é uma obra de arte única, entregue com o rigor técnico que sua confiança merece.
          </p>
          
          <div className="grid grid-cols-3 gap-8 text-white">
            <div className="text-center">
              <h4 className="text-4xl font-bold text-amber-500 mb-2">
                <Counter end={15} duration={2000} suffix="+" />
              </h4>
              <p className="text-stone-400 text-xs uppercase tracking-tighter">Anos de Histórias</p>
            </div>
            <div className="text-center">
              <h4 className="text-4xl font-bold text-amber-500 mb-2">
                <Counter end={85} duration={2000} suffix="" />
              </h4>
              <p className="text-stone-400 text-xs uppercase tracking-tighter">Obras Entregues</p>
            </div>
            <div className="text-center">
              <h4 className="text-4xl font-bold text-amber-500 mb-2">
                <Counter end={300} duration={2000} suffix="+" />
              </h4>
              <p className="text-stone-400 text-xs uppercase tracking-tighter">Clientes Felizes</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl rotate-3">
            <img 
              src="https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=80&w=1000" 
              alt="Construction detail" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-amber-600 rounded-2xl flex flex-col items-center justify-center shadow-xl -rotate-6">
            <span className="text-white text-5xl font-bold">100%</span>
            <span className="text-amber-100 text-[10px] font-bold uppercase tracking-widest">Qualidade Premium</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ConstructionSection;
