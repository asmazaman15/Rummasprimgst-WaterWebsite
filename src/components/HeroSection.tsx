import { motion } from 'framer-motion';
import { ArrowRight, Droplets } from 'lucide-react';
import WaterBubbles from './WaterBubbles';

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-card" />
      
      {/* Radial Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] md:w-[800px] h-[400px] sm:h-[600px] md:h-[800px] rounded-full opacity-30"
        style={{
          background: 'radial-gradient(circle, hsl(43 74% 49% / 0.15) 0%, transparent 70%)',
        }}
      />

      {/* Water Bubbles Effect */}
      <WaterBubbles />

      <div className="container mx-auto px-3 xs:px-4 md:px-8 relative z-10 pt-24 sm:pt-32">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-primary/30 bg-primary/10 mb-4 sm:mb-8"
            >
              <Droplets className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
              <span className="text-xs sm:text-sm text-primary font-medium">Premium Quality Since 2023</span>
            </motion.div>

            {/* Main Heading */}
            <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight mb-4 sm:mb-6">
              <span className="text-foreground">Pure &</span>
              <br />
              <span className="text-gradient-gold">Refreshing</span>
              <br />
              <span className="text-foreground italic font-normal text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl">Anywhere, Anytime</span>
            </h1>

            {/* Subtext */}
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-6 sm:mb-8 max-w-xl mx-auto lg:mx-0 px-2 sm:px-0">
              We bring you the purest form of mineral water, crafted for your health and well-being. 
              Experience hydration like never before with <span className="text-primary">Rummasprimgst</span>.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 justify-center lg:justify-start px-4 xs:px-0">
              <motion.a
                href="#products"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-primary text-primary-foreground font-semibold rounded-full shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all group text-sm sm:text-base"
              >
                Order Now
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                href="#about"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 border-2 border-primary/50 text-primary font-semibold rounded-full hover:bg-primary/10 transition-all text-sm sm:text-base"
              >
                Learn More
              </motion.a>
            </div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-8 sm:mt-12 flex flex-wrap items-center gap-4 sm:gap-8 justify-center lg:justify-start text-muted-foreground"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-primary/30 flex items-center justify-center">
                  <span className="text-primary text-sm sm:text-lg">✓</span>
                </div>
                <span className="text-xs sm:text-sm">Lab Tested</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-primary/30 flex items-center justify-center">
                  <span className="text-primary text-sm sm:text-lg">✓</span>
                </div>
                <span className="text-xs sm:text-sm">RO Purified</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-primary/30 flex items-center justify-center">
                  <span className="text-primary text-sm sm:text-lg">✓</span>
                </div>
                <span className="text-xs sm:text-sm">Mineral Rich</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Water Glass Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative flex justify-center items-center mt-8 lg:mt-0"
          >
            {/* Glowing Ring */}
            <div className="absolute w-48 h-48 xs:w-56 xs:h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full border border-primary/20 animate-pulse" />
            <div className="absolute w-40 h-40 xs:w-48 xs:h-48 sm:w-60 sm:h-60 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full border border-primary/30" />
            
            {/* Central Circle */}
            <motion.div
              animate={{ 
                rotate: 360,
                scale: [1, 1.02, 1],
              }}
              transition={{ 
                rotate: { duration: 30, repeat: Infinity, ease: 'linear' },
                scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
              }}
              className="relative w-32 h-32 xs:w-40 xs:h-40 sm:w-52 sm:h-52 md:w-60 md:h-60 lg:w-72 lg:h-72 rounded-full glow-gold"
              style={{
                background: 'radial-gradient(circle at 30% 30%, hsl(43 74% 60% / 0.3), hsl(43 74% 40% / 0.1), transparent)',
                border: '2px solid hsl(43 74% 49% / 0.5)',
              }}
            >
              {/* Water Drop Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Droplets className="w-12 h-12 xs:w-16 xs:h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 text-primary opacity-80" />
              </div>
            </motion.div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-2 sm:-top-4 right-4 sm:right-8 px-2 sm:px-4 py-1 sm:py-2 glass-gold rounded-full"
            >
              <span className="text-xs sm:text-sm text-primary">100% Pure</span>
            </motion.div>
            
            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-2 sm:-bottom-4 left-4 sm:left-8 px-2 sm:px-4 py-1 sm:py-2 glass-gold rounded-full"
            >
              <span className="text-xs sm:text-sm text-primary">Natural Minerals</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 hidden sm:block"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-primary/50 flex justify-center pt-2"
        >
          <div className="w-1.5 h-3 bg-primary rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
