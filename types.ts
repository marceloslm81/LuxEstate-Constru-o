
export interface Property {
  id: number;
  title: string;
  location: string;
  price: number;
  type: 'Venda' | 'Locação';
  category: 'Apartamento' | 'Casa' | 'Cobertura' | 'Terreno';
  image: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Project {
  id: number;
  title: string;
  image: string;
  category: string;
}
