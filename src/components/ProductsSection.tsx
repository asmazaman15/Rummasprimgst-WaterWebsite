import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Star, MessageCircle, Sparkles } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Pack of 12',
    size: '500ml bottles',
    image: '💧',
    sale: true,
    rating: 5,
    popular: true,
  },
  {
    id: 2,
    name: 'Pack of 6',
    size: '1.5Ltr bottles',
    image: '💧',
    sale: true,
    rating: 5,
    popular: false,
  },
  {
    id: 3,
    name: 'Single Bottle',
    size: '6Ltr',
    image: '💧',
    sale: false,
    rating: 5,
    popular: false,
  },
  {
    id: 4,
    name: 'Single Bottle',
    size: '12Ltr',
    image: '💧',
    sale: false,
    rating: 5,
    popular: false,
  },
  {
    id: 5,
    name: 'Single Bottle',
    size: '19Ltr',
    image: '💧',
    sale: false,
    rating: 5,
    popular: true,
  },
];

const ProductsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="products" className="py-12 sm:py-16 md:py-20 lg:py-24 px-3 xs:px-4 sm:px-6 relative bg-card overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4af37' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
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
            Our Collection
          </span>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-serif font-bold mt-3 sm:mt-4 mb-4 sm:mb-6">
            Choose Your <span className="text-gradient-gold">Water</span>
          </h2>
          <div className="gold-divider" />
          <p className="text-muted-foreground mt-4 sm:mt-6 text-sm sm:text-base md:text-lg px-2">
            Bottle delivery depends on the distance and quantity
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 xs:gap-4 sm:gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative p-3 xs:p-4 sm:p-6 rounded-2xl sm:rounded-3xl border-gradient-gold hover:glow-gold transition-all duration-500 bg-card overflow-hidden">
                {/* Sale Badge */}
                {product.sale && (
                  <div className="absolute top-2 sm:top-4 left-2 sm:left-4 px-2 sm:px-3 py-0.5 sm:py-1 bg-primary text-primary-foreground text-[10px] sm:text-xs font-bold rounded-full flex items-center gap-0.5 sm:gap-1">
                    <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    SALE
                  </div>
                )}

                {/* Popular Badge */}
                {product.popular && (
                  <div className="absolute top-2 sm:top-4 right-2 sm:right-4 px-2 sm:px-3 py-0.5 sm:py-1 bg-secondary text-secondary-foreground text-[10px] sm:text-xs font-medium rounded-full">
                    Popular
                  </div>
                )}

                {/* Product Visual */}
                <div className="relative h-20 xs:h-24 sm:h-32 flex items-center justify-center my-3 xs:my-4 sm:my-6">
                  <div className="text-4xl xs:text-5xl sm:text-6xl group-hover:scale-110 transition-transform duration-500">
                    {product.image}
                  </div>
                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-primary/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Product Info */}
                <div className="text-center">
                  <h3 className="font-serif text-sm xs:text-base sm:text-lg md:text-xl font-semibold text-foreground mb-0.5 sm:mb-1">
                    {product.name}
                  </h3>
                  <p className="text-primary font-medium text-xs xs:text-sm sm:text-base mb-2 sm:mb-3">{product.size}</p>

                  {/* Rating */}
                  <div className="flex justify-center gap-0.5 sm:gap-1 mb-2 sm:mb-4">
                    {[...Array(product.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 fill-primary text-primary" />
                    ))}
                  </div>

                  {/* WhatsApp Button */}
                  <a
                    href="https://wa.me/923091115497"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 sm:gap-2 w-full py-2 sm:py-3 rounded-full bg-primary/10 text-primary font-medium hover:bg-primary hover:text-primary-foreground transition-all group/btn text-xs sm:text-sm"
                  >
                    <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
