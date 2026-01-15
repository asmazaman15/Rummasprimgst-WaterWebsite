import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, MapPin } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About Us', href: '#about' },
  { name: 'Products', href: '#products' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact Us', href: '#contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleNavClick = (id: string) => {
    setIsOpen(false);

    setTimeout(() => {
      const element = document.getElementById(id);
      element?.scrollIntoView({ behavior: "smooth" });
    }, 200);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div className="hidden lg:block bg-primary/10 border-b border-primary/20">
        <div className="container mx-auto px-4 sm:px-6 py-2 flex justify-between items-center text-sm">
          <div className="flex items-center gap-4 lg:gap-6 text-muted-foreground">
            <span className="flex items-center gap-1.5 lg:gap-2 text-xs lg:text-sm">
              <MapPin className="w-3 h-3 lg:w-4 lg:h-4 text-primary flex-shrink-0" />
              <span className="truncate">St #13, Plot 36, Ghauri Garden, Islamabad</span>
            </span>
            <span className="flex items-center gap-1.5 lg:gap-2 text-xs lg:text-sm">
              <Phone className="w-3 h-3 lg:w-4 lg:h-4 text-primary flex-shrink-0" />
              +92 309 1115497
            </span>
          </div>
          <span className="text-primary font-medium text-xs lg:text-sm">A Product of MM Beverages</span>
        </div>
      </div>

      {/* Main Navbar */}
      <motion.nav
        className={`fixed top-0 lg:top-10 left-0 right-0 z-50 transition-all duration-500 ${scrolled
            ? 'glass-gold shadow-lg'
            : 'bg-transparent'
          }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-3 xs:px-4 md:px-6">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-2 sm:gap-3 group">
              <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full border-2 border-primary flex items-center justify-center group-hover:glow-gold transition-all duration-300 flex-shrink-0">
                <span className="text-lg sm:text-xl font-serif font-bold text-primary">R</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-base xs:text-lg sm:text-xl font-semibold text-gradient-gold tracking-wide leading-tight">
                  Rummasprimgst
                </span>
                <span className="text-[10px] xs:text-xs text-muted-foreground tracking-widest uppercase hidden xs:block">
                  Premium Water
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative px-3 xl:px-4 py-2 text-sm xl:text-base text-foreground/80 hover:text-primary transition-colors duration-300 group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary group-hover:w-3/4 transition-all duration-300" />
                </a>
              ))}
            </div>

            {/* Order Button */}
            <a
              href="#products"
              className="hidden lg:block px-4 xl:px-6 py-2 xl:py-2.5 bg-primary text-primary-foreground font-medium rounded-full hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 hover:scale-105 text-sm xl:text-base"
            >
              Order Now
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-foreground"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden glass-gold border-t border-primary/20"
            >
              <div className="container mx-auto px-3 xs:px-4 py-4 sm:py-6 flex flex-col gap-1 sm:gap-2">
                {navLinks.map((link, index) => (
                  <motion.button
                    key={link.name}
                    onClick={() => handleNavClick(link.href.replace("#", ""))}
                    className="text-left py-2.5 sm:py-3 px-3 sm:px-4 text-sm sm:text-base text-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-all"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {link.name}
                  </motion.button>
                ))}
                <button
                  onClick={() => handleNavClick("products")}
                  className="mt-2 sm:mt-4 py-2.5 sm:py-3 px-3 sm:px-4 bg-primary text-primary-foreground text-center font-medium rounded-full text-sm sm:text-base"
                >
                  Order Now
                </button>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;