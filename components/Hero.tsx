import React, { useState, useEffect } from 'react';

const Hero: React.FC = () => {
  const [offsetY, setOffsetY] = useState(0);
  const handleScroll = () => setOffsetY(window.pageYOffset);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-white overflow-hidden">
      <img 
        src="https://picsum.photos/1920/1080?random=1" 
        alt="High-end printing machinery" 
        className="absolute inset-0 w-full h-full object-cover"
        style={{ transform: `translateY(${offsetY * 0.5}px)` }}
      />
      <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
      <div className="relative z-20 text-center px-6">
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-4 tracking-tight leading-tight">Precision Meets Print</h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto font-sans font-light">Elevating Brands Through Print Excellence.</p>
        <a href="#contact" className="bg-amber-500 text-slate-900 py-3 px-8 rounded-full text-lg font-semibold hover:bg-amber-400 transition-all duration-300 transform hover:scale-105">
          Request a Consultation
        </a>
      </div>
    </section>
  );
};

export default Hero;