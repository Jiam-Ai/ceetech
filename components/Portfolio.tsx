import React from 'react';
import type { PortfolioItem } from '../types';

const portfolioData: PortfolioItem[] = [
  { id: 1, imageUrl: 'https://picsum.photos/600/400?random=10', category: 'Packaging', title: 'Luxury Brand Box' },
  { id: 2, imageUrl: 'https://picsum.photos/600/400?random=11', category: 'Branding', title: 'Embossed Business Cards' },
  { id: 3, imageUrl: 'https://picsum.photos/600/400?random=12', category: 'Publication', title: 'Art Gallery Catalog' },
  { id: 4, imageUrl: 'https://picsum.photos/600/400?random=13', category: 'Large Format', title: 'Exhibition Banner' },
  { id: 5, imageUrl: 'https://picsum.photos/600/400?random=14', category: 'Branding', title: 'Corporate Brochure' },
  { id: 6, imageUrl: 'https://picsum.photos/600/400?random=15', category: 'Packaging', title: 'Boutique Shopping Bag' },
];

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-serif text-slate-800 mb-4">Our Work</h2>
        <div className="w-24 h-1 bg-amber-500 mx-auto mb-12"></div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioData.map((item) => (
            <a href="#portfolio" key={item.id} className="group relative block overflow-hidden rounded-lg shadow-lg focus:outline-none focus:ring-4 focus:ring-amber-500 focus:ring-offset-2">
              <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"/>
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-70 transition-all duration-500 flex items-end p-6">
                <div className="text-white transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-amber-400 text-sm font-semibold">{item.category}</p>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;