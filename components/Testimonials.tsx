import React from 'react';
import type { Testimonial } from '../types';

const testimonialsData: Testimonial[] = [
  {
    id: 1,
    quote: "The quality and attention to detail from Cee Tech are unparalleled. They transformed our brand's packaging into a work of art.",
    author: 'Sarah Jenkins',
    company: 'CEO, Luxe Cosmetics'
  },
  {
    id: 2,
    quote: "For our annual report, we needed absolute perfection. Cee Tech delivered on time, on budget, and exceeded our wildest expectations.",
    author: 'Michael Chen',
    company: 'CFO, Quantum Corp'
  },
  {
    id: 3,
    quote: "Working with their team is a dream. Their expertise and consultative approach ensure our creative vision is always realized beautifully.",
    author: 'Emily White',
    company: 'Creative Director, Archon Design'
  },
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-slate-800 text-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-serif mb-4">What Our Clients Say</h2>
        <div className="w-24 h-1 bg-amber-500 mx-auto mb-12"></div>
        <div className="grid lg:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial) => (
            <div key={testimonial.id} className="bg-slate-700 p-8 rounded-lg shadow-lg text-left flex flex-col justify-between">
              <figure className="flex-grow flex flex-col">
                <svg className="w-10 h-10 text-amber-500 mb-4 flex-shrink-0" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
                  <path d="M9.333 4C4.333 4 1 7.333 1 12.333c0 4.167 2.333 7.833 5.5 9.333l1.5-2.5C5.833 18.333 5 16.333 5 14.333 5 11 6.833 8.333 9.333 8h4.333V4H9.333zm13.334 0C17.667 4 14.333 7.333 14.333 12.333c0 4.167 2.333 7.833 5.5 9.333l1.5-2.5c-2.167-0.834-2.834-2.834-2.834-4.834 0-3.333 1.833-6.000 4.334-6.333h4.333V4h-4.333z" />
                </svg>
                <blockquote className="text-gray-300 italic text-lg mb-6 flex-grow">
                  <p>"{testimonial.quote}"</p>
                </blockquote>
                <figcaption className="mt-4">
                  <cite className="not-italic">
                    <span className="font-bold text-xl block">{testimonial.author}</span>
                    <span className="text-amber-400 font-medium">{testimonial.company}</span>
                  </cite>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;