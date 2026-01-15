import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const minerals = [
  {
    name: 'Calcium',
    symbol: 'Ca²⁺',
    value: '48 mg/L',
    description: 'Helps build strong bones and teeth. Ideal range: 30–70 mg/L.',
    color: 'from-amber-500 to-yellow-400',
  },
  {
    name: 'Sodium',
    symbol: 'Na⁺',
    value: '12 mg/L',
    description: 'Supports muscle and nerve function. Ideal range: 5–20 mg/L.',
    color: 'from-amber-400 to-orange-400',
  },
  {
    name: 'Potassium',
    symbol: 'K⁺',
    value: '3.5 mg/L',
    description: 'Maintains fluid balance and heart health. Ideal range: 2–4 mg/L.',
    color: 'from-yellow-400 to-amber-500',
  },
  {
    name: 'Magnesium',
    symbol: 'Mg²⁺',
    value: '10 mg/L',
    description: 'Essential for energy production. Ideal range: 5–15 mg/L.',
    color: 'from-orange-400 to-amber-400',
  },
  {
    name: 'Chloride',
    symbol: 'Cl⁻',
    value: '52 mg/L',
    description: 'Helps maintain pH balance. Ideal range: 20–70 mg/L.',
    color: 'from-amber-500 to-yellow-500',
  },
  {
    name: 'Sulfate',
    symbol: 'SO₄²⁻',
    value: '45 mg/L',
    description: 'Supports digestion and metabolism. Ideal range: 10–60 mg/L.',
    color: 'from-yellow-500 to-amber-400',
  },
];

const CompositionSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-3 xs:px-4 sm:px-6 relative overflow-hidden bg-card">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, hsl(43 74% 49%) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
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
            What's Inside
          </span>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-serif font-bold mt-3 sm:mt-4 mb-4 sm:mb-6">
            <span className="text-gradient-gold">Water</span> Composition
          </h2>
          <div className="gold-divider" />
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground mt-4 sm:mt-6 max-w-3xl mx-auto px-2">
            Our water is sourced from deep underground, purified through Multi-stepped Reverse Osmosis (RO) 
            and enriched with essential minerals for the healthiest hydration experience.
          </p>
        </motion.div>

        {/* Minerals Grid */}
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {minerals.map((mineral, index) => (
            <motion.div
              key={mineral.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-4 sm:p-6 rounded-2xl border-gradient-gold hover:glow-gold transition-all duration-500"
            >
              {/* Mineral Symbol */}
              <div className="flex items-start justify-between mb-3 sm:mb-4 gap-2">
                <div>
                  <h3 className="text-base sm:text-lg md:text-xl font-serif font-semibold text-foreground group-hover:text-primary transition-colors">
                    {mineral.name}
                  </h3>
                  <span className="text-primary text-lg sm:text-xl md:text-2xl font-serif italic">{mineral.symbol}</span>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="text-lg sm:text-xl md:text-2xl font-semibold text-gradient-gold">{mineral.value}</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="h-1 w-full bg-muted rounded-full mb-3 sm:mb-4 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: '75%' } : {}}
                  transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                  className="h-full bg-primary rounded-full"
                />
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {mineral.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Quality Promise */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-10 sm:mt-12 md:mt-16 text-center p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl glass-gold"
        >
          <p className="text-sm sm:text-base md:text-lg italic text-foreground/90">
            "Quality is the reason to opt for <span className="text-primary font-semibold">MM Beverages</span> products. 
            We believe hydration is essential for a vibrant and healthy life."
          </p>
          <p className="text-primary mt-3 sm:mt-4 font-serif text-lg sm:text-xl">— Rumma.T</p>
        </motion.div>
      </div>
    </section>
  );
};

export default CompositionSection;
