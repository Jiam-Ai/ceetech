
import React from 'react';

const Logo: React.FC = () => (
    <div className="text-3xl font-bold font-serif text-white">
      Cee<span className="text-amber-400">Tech</span>
      <p className="text-sm font-sans font-light tracking-wider">PRINTING SOLUTION</p>
    </div>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-gray-300 py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs">Elevating brands through the art and science of print excellence.</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#about" className="hover:text-amber-400 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-amber-400 transition-colors">Portfolio</a></li>
              <li><a href="#contact" className="hover:text-amber-400 transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Connect With Us</h3>
            <p className="mb-4">123 Print Avenue, Tech City, 10101</p>
            <p>contact@ceetechprinting.com</p>
            <p>(555) 123-4567</p>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-700 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Cee Tech and Printing Solution. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
