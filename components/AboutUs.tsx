import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-4xl font-serif text-slate-800 mb-4">Our Legacy in Print</h2>
            <div className="w-24 h-1 bg-amber-500 mb-6"></div>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              Founded on the principles of craftsmanship and innovation, Cee Tech and Printing Solution has been a cornerstone of the premium printing industry for over two decades. Our journey began with a simple mission: to merge timeless printing techniques with cutting-edge technology.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Today, with a valuation exceeding $2 million, we are proud to be the trusted partner for corporate, commercial, and creative clients who demand nothing but the best. Our commitment to excellence is in every sheet of paper we handle and every project we deliver.
            </p>
            <a href="#services" className="text-slate-800 font-semibold hover:text-amber-500 transition-colors duration-300">
              Explore Our Services &rarr;
            </a>
          </div>
          <div className="order-1 md:order-2">
            <img src="https://picsum.photos/800/600?random=2" alt="A view of the Cee Tech workshop with modern, high-precision printing equipment." className="rounded-lg shadow-2xl w-full h-auto object-cover"/>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;