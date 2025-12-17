
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROPERTIES } from '../constants';
import { Bed, Bath, Maximize, MapPin, Search } from 'lucide-react';
import { Property } from '../types';

const FeaturedProperties: React.FC = () => {
  const [filter, setFilter] = useState<'Todos' | 'Venda' | 'Locação'>('Todos');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter(p => {
      const matchesType = filter === 'Todos' || p.type === filter;
      const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.location.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesType && matchesSearch;
    });
  }, [filter, searchQuery]);

  return (
    <section id="featured" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-stone-900">Imóveis em Destaque</h2>
            <p className="text-stone-500">Selecione entre as melhores opções do mercado imobiliário premium.</p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Buscar localização..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-stone-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 w-full sm:w-64"
              />
            </div>
            <div className="flex p-1 bg-stone-100 rounded-full">
              {(['Todos', 'Venda', 'Locação'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${filter === type ? 'bg-amber-600 text-white shadow-md' : 'text-stone-600 hover:text-stone-900'}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProperties.map((property) => (
              <motion.div
                key={property.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group bg-white rounded-3xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-2xl transition-all"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={property.image} 
                    alt={property.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white shadow-lg ${property.type === 'Venda' ? 'bg-amber-600' : 'bg-stone-900'}`}>
                      {property.type}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center text-stone-400 text-xs mb-2">
                    <MapPin className="w-3 h-3 mr-1" />
                    {property.location}
                  </div>
                  <h3 className="text-lg font-bold text-stone-900 mb-4 group-hover:text-amber-600 transition-colors">{property.title}</h3>
                  
                  <div className="grid grid-cols-3 gap-4 py-4 border-y border-stone-100 mb-4">
                    <div className="text-center">
                      <Bed className="w-4 h-4 mx-auto text-amber-600 mb-1" />
                      <span className="text-[10px] text-stone-500 font-bold">{property.bedrooms} Quartos</span>
                    </div>
                    <div className="text-center">
                      <Bath className="w-4 h-4 mx-auto text-amber-600 mb-1" />
                      <span className="text-[10px] text-stone-500 font-bold">{property.bathrooms} Banh.</span>
                    </div>
                    <div className="text-center">
                      <Maximize className="w-4 h-4 mx-auto text-amber-600 mb-1" />
                      <span className="text-[10px] text-stone-500 font-bold">{property.area} m²</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-stone-400 block uppercase tracking-tighter">Valor</span>
                      <span className="text-xl font-bold text-stone-900">
                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(property.price)}
                        {property.type === 'Locação' && <span className="text-sm font-normal text-stone-500"> /mês</span>}
                      </span>
                    </div>
                    <button className="bg-stone-50 hover:bg-amber-600 hover:text-white p-3 rounded-full transition-all group-hover:translate-x-1">
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        {filteredProperties.length === 0 && (
          <div className="text-center py-20 text-stone-400">
            Nenhum imóvel encontrado com esses critérios.
          </div>
        )}
      </div>
    </section>
  );
};

const ChevronRight: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
);

export default FeaturedProperties;
