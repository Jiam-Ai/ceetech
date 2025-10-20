// Fix: Import ReactNode to resolve the JSX namespace issue.
import type { ReactNode } from 'react';

export interface Service {
  icon: ReactNode;
  title: string;
  description: string;
}

export interface PortfolioItem {
  id: number;
  imageUrl: string;
  category: string;
  title: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  company: string;
}