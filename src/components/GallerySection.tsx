import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Droplets, Sparkles, Waves } from 'lucide-react';

const galleryItems = [
  {
    id: 1,
    icon: Droplets,
    title: 'Pure Source',
    description: 'Deep underground spring water',
  },
  {
    id: 2,
    icon: Sparkles,
    title: 'Premium Quality',
    description: 'Multi-step RO purification',
  },
  {
    id: 3,
    icon: Waves,
    title: 'Fresh Delivery',
    description: 'Direct to your doorstep',
  },
];

const GallerySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="gallery" className="py-12 sm:py-16 md:py-20 lg:py-24 px-3 xs:px-4 sm:px-6 relative bg-background overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>

      <div className="container mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <span className="text-primary uppercase tracking-widest text-xs sm:text-sm font-medium">
            Gallery
          </span>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-serif font-bold mt-3 sm:mt-4 mb-4 sm:mb-6">
            Our <span className="text-gradient-gold">Process</span>
          </h2>
          <div className="gold-divider" />
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group"
            >
              <div className="relative aspect-square rounded-2xl sm:rounded-3xl border-gradient-gold overflow-hidden hover:glow-gold transition-all duration-500">
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5" />
                
                {/* Icon */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 text-center">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{ 
                      duration: 4, 
                      repeat: Infinity,
                      ease: 'easeInOut' 
                    }}
                    className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full border-2 border-primary/30 flex items-center justify-center mb-3 sm:mb-4 md:mb-6 group-hover:border-primary transition-colors"
                  >
                    <item.icon className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-primary" />
                  </motion.div>
                  <h3 className="font-serif text-lg sm:text-xl md:text-2xl font-semibold text-foreground mb-1 sm:mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-xs sm:text-sm md:text-base">{item.description}</p>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 sm:mt-12 md:mt-16 p-4 sm:p-6 md:p-8 lg:p-12 rounded-2xl sm:rounded-3xl border-gradient-gold text-center"
        >
          <h3 className="font-serif text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-foreground mb-2 sm:mb-4">
            Experience the <span className="text-gradient-gold">Difference</span>
          </h3>
          <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            From source to bottle, every step of our process is designed to deliver the purest, 
            most refreshing water possible. Quality you can taste, purity you can trust.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default GallerySection;
