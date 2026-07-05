import { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-surface shadow-md py-3 border-b border-accent/20' 
          : 'bg-transparent py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img 
              src="/logo.png" 
              alt="Beresta Logo" 
              className="w-12 h-12 object-contain rounded-full shadow-md border border-accent/30"
              onError={(e) => {
                // Fallback to SVG if logo.png is not uploaded yet
                (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%235A0F1D' rx='50'/%3E%3Ccircle cx='50' cy='50' r='45' fill='none' stroke='%23D4AF37' stroke-width='2' stroke-dasharray='2 4'/%3E%3Ccircle cx='50' cy='50' r='40' fill='none' stroke='%23D4AF37' stroke-width='1'/%3E%3Ctext x='50' y='65' font-family='Georgia, serif' font-size='40' fill='%23D4AF37' text-anchor='middle'%3EB%3C/text%3E%3C/svg%3E";
              }}
            />
            <div className="flex flex-col items-start">
              <span className={`text-xl font-bold tracking-tight font-playfair ${isScrolled ? 'text-primary' : 'text-white'}`}>
                BERESTA <span className="text-accent">BIRIYANI</span>
              </span>
              <span className={`text-[10px] uppercase tracking-[0.2em] opacity-80 ${isScrolled ? 'text-primary-light' : 'text-accent'}`}>
                The Legacy of Royal Kolkata
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className={`text-xs font-semibold uppercase tracking-widest transition-colors ${
                  isScrolled ? 'text-primary hover:text-accent' : 'text-white hover:text-accent'
                }`}
              >
                {link.name}
              </a>
            ))}
            <button className="maroon-gradient text-accent px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest border border-accent shadow-lg hover:shadow-xl transition-all">
              Order Now
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`${isScrolled ? 'text-primary' : 'text-white'} hover:text-accent focus:outline-none`}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-primary shadow-xl border-t border-white/10"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-4 text-center text-white hover:text-accent hover:bg-white/5 font-medium border-b border-white/10 uppercase tracking-wider last:border-0"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 px-3 flex justify-center">
                <button className="w-full max-w-xs bg-accent text-primary font-bold py-3 px-6 text-center inline-flex justify-center items-center gap-2 hover:bg-accent-dark transition-colors">
                  <ShoppingBag size={18} />
                  ORDER NOW
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
