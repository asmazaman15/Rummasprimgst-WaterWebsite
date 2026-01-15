import { motion } from 'framer-motion';
import { Droplets, Facebook, Instagram, Twitter, ArrowUp } from 'lucide-react';
import { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    alert('Thank you for subscribing!');
    setEmail('');
  };

  return (
    <footer className="relative bg-background border-t border-primary/20 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 sm:w-72 md:w-96 h-48 sm:h-72 md:h-96 rounded-full bg-primary/5 blur-3xl" />

      <div className="container mx-auto px-3 xs:px-4 sm:px-6 py-8 sm:py-12 md:py-16 relative z-10">
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 md:gap-12">
          {/* Brand */}
          <div className="xs:col-span-2 lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-primary flex items-center justify-center flex-shrink-0">
                <Droplets className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              </div>
              <span className="font-serif text-lg sm:text-xl font-semibold text-gradient-gold">
                Rummasprimgst
              </span>
            </a>
            <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
              Premium mineral water crafted for your health and well-being. 
              A proud product of MM Beverages.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-base sm:text-lg font-semibold text-foreground mb-4 sm:mb-6">Menu</h4>
            <ul className="space-y-2 sm:space-y-3">
              {['Home', 'About Us', 'Products', 'Gallery', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(' ', '-')}`}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm sm:text-base"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-base sm:text-lg font-semibold text-foreground mb-4 sm:mb-6">Contact Us</h4>
            <ul className="space-y-2 sm:space-y-3 text-muted-foreground text-sm sm:text-base">
              <li>
                <span className="text-foreground">Address:</span>
                <br />St #13, Plot 36, Ghauri Garden, Islamabad
              </li>
              <li>
                <span className="text-foreground">Phone:</span>
                <br />
                <a href="tel:+923091115497" className="hover:text-primary transition-colors">
                  +92 309 1115497
                </a>
              </li>
              <li>
                <span className="text-foreground">Email:</span>
                <br />
                <a href="mailto:support@rummasprimgst.com" className="hover:text-primary transition-colors break-all">
                  support@rummasprimgst.com
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-base sm:text-lg font-semibold text-foreground mb-4 sm:mb-6">
              Subscribe to Newsletter
            </h4>
            <p className="text-muted-foreground mb-3 sm:mb-4 text-sm sm:text-base">
              Get updates on special offers.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col xs:flex-row gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your e-mail"
                className="flex-1 px-3 sm:px-4 py-2 rounded-full bg-card border border-primary/20 focus:border-primary outline-none text-foreground placeholder:text-muted-foreground text-xs sm:text-sm min-w-0"
              />
              <button
                type="submit"
                className="px-3 sm:px-4 py-2 bg-primary text-primary-foreground rounded-full font-medium hover:shadow-lg hover:shadow-primary/30 transition-all text-xs sm:text-sm whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>

            {/* Social Links */}
            <div className="flex gap-3 sm:gap-4 mt-4 sm:mt-6">
              <a
                href="#"
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-3 h-3 sm:w-4 sm:h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-3 h-3 sm:w-4 sm:h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                aria-label="Twitter"
              >
                <Twitter className="w-3 h-3 sm:w-4 sm:h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-primary/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs sm:text-sm text-center sm:text-left">
            Copyright ©{new Date().getFullYear()} Rummasprimgst. All rights reserved. 
            <span className="text-primary"> A Product of MM Beverages</span>
          </p>
          
          {/* Scroll to Top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/30"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
