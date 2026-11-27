export type ProjectCategory = 'Все' | 'Веб-дизайн' | 'Брендинг';

export interface Project {
  id: number;
  title: string;
  category: Exclude<ProjectCategory, 'Все'>;
  type: string;
  year: string;
  cover: string;
  description: string;
  challenge: string;
  solution: string;
  result: string;
  gallery: string[];
}

export interface ServiceItem {
  id: number;
  number: string;
  name: string;
  description: string;
  price: string;
  duration: string;
  features: string[];
  featured?: boolean;
}

export interface StepItem {
  id: number;
  number: string;
  title: string;
  description: string;
}