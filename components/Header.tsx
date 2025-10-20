import React, { useState, useEffect } from 'react';

const Logo: React.FC = () => (
  <a href="#home" className="text-2xl font-bold font-serif text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 rounded-lg">
    Cee<span className="text-amber-500">Tech</span>
  </a>
);

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('#home');

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About Us' },
    { href: '#services', label: 'Services' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#contact', label: 'Contact' },
  ];
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      
      const sections = document.querySelectorAll('section[id]');
      let currentSectionId = '';
      
      sections.forEach(section => {
        const sectionElement = section as HTMLElement;
        const sectionTop = sectionElement.offsetTop;
        if (window.scrollY >= sectionTop - 150) { // 150px offset for better timing
          currentSectionId = `#${section.getAttribute('id')}`;
        }
      });

      // A special check for the bottom of the page to ensure 'Contact' is highlighted.
      if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 2) {
        currentSectionId = '#contact';
      }
      
      setActiveLink(currentSectionId || '#home');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Set initial active link on load
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 shadow-md backdrop-blur-sm' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Logo />
        <nav className="hidden md:flex items-center space-x-8" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a 
              key={link.href} 
              href={link.href} 
              className={`font-medium transition-colors duration-300 ${
                activeLink === link.href 
                  ? 'text-amber-500 font-semibold' 
                  : 'text-slate-700 hover:text-amber-500'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="hidden md:inline-block bg-slate-800 text-white py-2 px-6 rounded-full hover:bg-amber-500 transition-colors duration-300 font-semibold">
          Get a Quote
        </a>
        <div className="md:hidden">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 rounded"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>
      </div>
      {isOpen && (
        <div id="mobile-menu" className="md:hidden bg-white shadow-lg">
          <nav className="flex flex-col items-center space-y-4 py-4" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a 
                key={link.href} 
                href={link.href} 
                className={`font-medium transition-colors duration-300 ${
                  activeLink === link.href 
                    ? 'text-amber-500 font-semibold' 
                    : 'text-slate-700 hover:text-amber-500'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" className="bg-slate-800 text-white py-2 px-6 rounded-full hover:bg-amber-500 transition-colors duration-300 font-semibold" onClick={() => setIsOpen(false)}>
              Get a Quote
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;