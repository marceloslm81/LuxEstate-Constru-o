
import React from 'react';
import { Facebook, Instagram, Linkedin, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-950 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <a href="#home" className="text-3xl font-serif font-bold tracking-tighter mb-8 block">
              LUX<span className="text-amber-600">ESTATE</span>
            </a>
            <p className="text-stone-400 text-sm leading-relaxed mb-8">
              Sua parceira estratégica em investimentos imobiliários de alto padrão e engenharia civil de vanguarda.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-amber-600 transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-amber-600 transition-all">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-amber-600 transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-stone-200">Menu Rápido</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-stone-400 hover:text-amber-500 transition-colors text-sm">Página Inicial</a></li>
              <li><a href="#featured" className="text-stone-400 hover:text-amber-500 transition-colors text-sm">Nossos Imóveis</a></li>
              <li><a href="#segments" className="text-stone-400 hover:text-amber-500 transition-colors text-sm">Segmentos de Atuação</a></li>
              <li><a href="#about" className="text-stone-400 hover:text-amber-500 transition-colors text-sm">Sobre o Grupo</a></li>
              <li><a href="#contact" className="text-stone-400 hover:text-amber-500 transition-colors text-sm">Fale Conosco</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-stone-200">Segmentos</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-stone-400 hover:text-amber-500 transition-colors text-sm">Construtora</a></li>
              <li><a href="#" className="text-stone-400 hover:text-amber-500 transition-colors text-sm">Incorporação</a></li>
              <li><a href="#" className="text-stone-400 hover:text-amber-500 transition-colors text-sm">Interiores</a></li>
              <li><a href="#" className="text-stone-400 hover:text-amber-500 transition-colors text-sm">Gestão de Condomínios</a></li>
              <li><a href="#" className="text-stone-400 hover:text-amber-500 transition-colors text-sm">Curadoria de Arte</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-stone-200">Newsletter</h4>
            <p className="text-stone-400 text-sm mb-6">Receba oportunidades exclusivas em primeira mão.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Seu melhor e-mail" 
                className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-6 pr-12 text-sm focus:outline-none focus:border-amber-600 transition-colors"
              />
              <button className="absolute right-2 top-2 bg-amber-600 p-2 rounded-full hover:bg-amber-700 transition-colors">
                <ArrowUp size={16} className="rotate-90" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-stone-500 text-[10px] uppercase tracking-widest font-bold">
          <p>© 2024 LUXESTATE GROUP. TODOS OS DIREITOS RESERVADOS.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-amber-500">Política de Privacidade</a>
            <a href="#" className="hover:text-amber-500">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
