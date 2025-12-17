
import React from 'react';
import { Home, Key, Building2, Landmark, Briefcase, Users, Palette, Leaf, MapPin, Bed, Bath, Maximize } from 'lucide-react';
import { Property, Service, Project } from './types';

export const SERVICES: Service[] = [
  { id: 'venda', title: 'Venda de Imóveis', description: 'Curadoria exclusiva de residências de luxo.', icon: <Home className="w-8 h-8" /> },
  { id: 'locacao', title: 'Locação', description: 'Contratos flexíveis para imóveis corporativos e residenciais.', icon: <Key className="w-8 h-8" /> },
  { id: 'construtora', title: 'Construtora', description: 'Execução técnica de alto padrão e precisão.', icon: <Building2 className="w-8 h-8" /> },
  { id: 'incorporadora', title: 'Incorporadora', description: 'Projetos inovadores que valorizam o skyline.', icon: <Landmark className="w-8 h-8" /> },
  { id: 'corretora', title: 'Corretoras', description: 'Assessoria jurídica e comercial especializada.', icon: <Briefcase className="w-8 h-8" /> },
  { id: 'condominios', title: 'Condomínios', description: 'Gestão patrimonial eficiente e moderna.', icon: <Users className="w-8 h-8" /> },
  { id: 'decoracao', title: 'Decoração', description: 'Interiores que refletem sua personalidade.', icon: <Palette className="w-8 h-8" /> },
  { id: 'paisagismo', title: 'Paisagismo', description: 'Harmonia entre arquitetura e natureza.', icon: <Leaf className="w-8 h-8" /> },
];

export const PROPERTIES: Property[] = [
  {
    id: 1,
    title: 'Mansão Sunset Hills',
    location: 'Alphaville, Barueri - SP',
    price: 12500000,
    type: 'Venda',
    category: 'Casa',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1000',
    bedrooms: 5,
    bathrooms: 7,
    area: 850
  },
  {
    id: 2,
    title: 'Apartamento Golden View',
    location: 'Vila Nova Conceição, SP',
    price: 45000,
    type: 'Locação',
    category: 'Apartamento',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000',
    bedrooms: 4,
    bathrooms: 5,
    area: 320
  },
  {
    id: 3,
    title: 'Cobertura Penthouse Platinum',
    location: 'Itaim Bibi, SP',
    price: 28000000,
    type: 'Venda',
    category: 'Cobertura',
    image: 'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&q=80&w=1000',
    bedrooms: 6,
    bathrooms: 8,
    area: 1200
  },
  {
    id: 4,
    title: 'Casa Contemporânea Green',
    location: 'Jardins, SP',
    price: 8500000,
    type: 'Venda',
    category: 'Casa',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000',
    bedrooms: 4,
    bathrooms: 4,
    area: 450
  }
];

export const PROJECTS: Project[] = [
  { id: 1, title: 'Residência Origami', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800', category: 'Interiores' },
  { id: 2, title: 'Jardim Suspenso Aurora', image: 'https://images.unsplash.com/photo-1558603668-6570496b66f8?auto=format&fit=crop&q=80&w=800', category: 'Paisagismo' },
  { id: 3, title: 'Minimalist Loft', image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&q=80&w=800', category: 'Interiores' },
  { id: 4, title: 'Terraço Zen', image: 'https://images.unsplash.com/photo-1590059132213-f91575ee437b?auto=format&fit=crop&q=80&w=800', category: 'Paisagismo' },
  { id: 5, title: 'Living Clássico', image: 'https://images.unsplash.com/photo-1616489953149-75a143732e70?auto=format&fit=crop&q=80&w=800', category: 'Interiores' },
  { id: 6, title: 'Oásis Urbano', image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=800', category: 'Paisagismo' },
];
