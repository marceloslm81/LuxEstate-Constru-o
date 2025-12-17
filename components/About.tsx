
import React from 'react';
import { motion } from 'framer-history';
import { motion as m } from 'framer-motion';

const TimelineEvent: React.FC<{ year: string; title: string; desc: string; index: number }> = ({ year, title, desc, index }) => (
  <m.div 
    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="relative flex items-center mb-12 last:mb-0"
  >
    <div className={`w-1/2 ${index % 2 === 0 ? 'text-right pr-12' : 'order-last text-left pl-12'}`}>
      <span className="text-amber-600 font-bold text-2xl font-serif mb-1 block">{year}</span>
      <h4 className="text-stone-900 font-bold mb-2">{title}</h4>
      <p className="text-stone-500 text-sm leading-relaxed">{desc}</p>
    </div>
    <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-amber-600 border-4 border-stone-50 z-10" />
    <div className="w-1/2" />
  </m.div>
);

const About: React.FC = () => {
  const events = [
    { year: '2010', title: 'Fundação', desc: 'Início como boutique imobiliária focada em bairros nobres.' },
    { year: '2015', title: 'Expansão Civil', desc: 'Lançamento da primeira incorporadora do grupo.' },
    { year: '2020', title: 'Prêmios de Design', desc: 'Reconhecimento internacional por arquitetura sustentável.' },
    { year: '2024', title: 'Modernização', desc: 'Integração de inteligência de dados na busca de ativos.' },
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-24">
          <m.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-serif font-bold text-stone-900 mb-8 leading-tight">Uma história de paixão pelo extraordinário</h2>
            <div className="space-y-6 text-stone-600 leading-relaxed text-lg">
              <p>
                A LuxEstate nasceu da necessidade de um atendimento consultivo de verdade no mercado imobiliário. Não vendemos apenas metros quadrados; entregamos sonhos estruturados com concreto e design.
              </p>
              <p>
                Nossa equipe multidisciplinar une arquitetos renomados, corretores especializados e engenheiros de elite para garantir que sua jornada conosco seja tão impecável quanto o acabamento de nossas obras.
              </p>
            </div>
          </m.div>
          <m.div 
            initial={{ opacity: 0, scale: 1.1 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <img src="https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&q=80&w=600" className="rounded-2xl w-full h-80 object-cover shadow-lg" alt="Luxury Interior" />
              <img src="https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80&w=600" className="rounded-2xl w-full h-48 object-cover shadow-lg" alt="Building detail" />
            </div>
            <div className="space-y-4 pt-8">
              <img src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=600" className="rounded-2xl w-full h-48 object-cover shadow-lg" alt="Facade" />
              <img src="https://images.unsplash.com/photo-1600607687940-47a0f9259d47?auto=format&fit=crop&q=80&w=600" className="rounded-2xl w-full h-80 object-cover shadow-lg" alt="Team at work" />
            </div>
          </m.div>
        </div>

        <div className="relative pt-10">
          <h3 className="text-3xl font-serif font-bold text-center mb-20 text-stone-900">Linha do Tempo</h3>
          <div className="absolute left-1/2 -translate-x-1/2 top-[180px] bottom-0 w-[1px] bg-stone-100" />
          <div className="relative">
            {events.map((event, idx) => (
              <TimelineEvent key={idx} {...event} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
