import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Microscope, FlaskConical, Filter, Award, Eye, Target, Heart } from 'lucide-react';

const features = [
  {
    icon: Microscope,
    title: 'Laboratory Control',
    description: 'Rigorous testing at every stage',
  },
  {
    icon: FlaskConical,
    title: 'Great Composition',
    description: 'Perfect mineral balance',
  },
  {
    icon: Filter,
    title: 'Nano Filtration',
    description: 'Multi-step RO purification',
  },
  {
    icon: Award,
    title: 'Quality Certified',
    description: 'Meets highest standards',
  },
];

const tabs = [
  {
    id: 'vision',
    label: 'Vision',
    icon: Eye,
    content: 'To become Pakistan\'s most trusted and beloved water brand, setting new standards in purity, quality, and customer satisfaction. We envision a future where every Pakistani has access to premium quality drinking water.',
  },
  {
    id: 'mission',
    label: 'Mission',
    icon: Target,
    content: 'To deliver the purest, healthiest, and most refreshing drinking water to every doorstep. We are committed to maintaining the highest standards of quality while making premium hydration accessible to all.',
  },
  {
    id: 'values',
    label: 'Core Values',
    icon: Heart,
    content: 'Integrity in every drop. Quality without compromise. Customer satisfaction as our priority. Environmental responsibility. Innovation in purification. Building lasting relationships with our hydration partners.',
  },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeTab, setActiveTab] = useState('vision');

  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 lg:py-24 px-3 xs:px-4 sm:px-6 relative bg-background overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-48 sm:w-72 md:w-96 h-48 sm:h-72 md:h-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-48 sm:w-72 md:w-96 h-48 sm:h-72 md:h-96 rounded-full bg-primary/5 blur-3xl" />

      <div className="container mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <span className="text-primary uppercase tracking-widest text-xs sm:text-sm font-medium">
            Who We Are
          </span>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-serif font-bold mt-3 sm:mt-4 mb-4 sm:mb-6">
            Our <span className="text-gradient-gold">Story</span>
          </h2>
          <div className="gold-divider" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-start lg:items-center">
          {/* Left - Story */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-4 sm:space-y-6 text-muted-foreground leading-relaxed text-sm sm:text-base">
              <p className="text-base sm:text-lg">
                <span className="text-primary font-serif text-xl sm:text-2xl">R</span>ummasprimgst was born from a simple 
                yet powerful idea: to provide access to clean, pure, and refreshing drinking water — 
                <span className="text-primary"> anywhere, anytime</span> for our valued hydration partners.
              </p>
              <p>
                It all started when the Rumma.T family witnessed the urge of Pakistani people for their own 
                national premium water brands. With a deep passion for health and hygiene, we launched in 
                the Twin Cities with the vision: <em className="text-primary">"Borders are not the limits."</em>
              </p>
              <p className="hidden sm:block">
                Each bottle goes through rigorous filtration and quality checks to ensure it's safe for you 
                and your loved ones. What began as a small local delivery service has now grown into a 
                trusted name in hydration.
              </p>
            </div>

            {/* Feature Icons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6 sm:mt-10">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="text-center p-3 sm:p-4 rounded-xl border border-primary/20 hover:border-primary/50 hover:bg-primary/5 transition-all group"
                >
                  <feature.icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary mx-auto mb-1.5 sm:mb-2 group-hover:scale-110 transition-transform" />
                  <h4 className="text-xs sm:text-sm font-medium text-foreground leading-tight">{feature.title}</h4>
                  <p className="text-[10px] sm:text-xs text-muted-foreground mt-0.5 sm:mt-1 hidden xs:block">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Tabs */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {/* Tab Headers */}
            <div className="flex flex-wrap gap-2 mb-4 sm:mb-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-3 rounded-full font-medium transition-all text-xs sm:text-sm ${
                    activeTab === tab.id
                      ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  <tab.icon className="w-3 h-3 sm:w-4 sm:h-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border-gradient-gold min-h-[150px] sm:min-h-[200px]">
              {tabs.map((tab) => (
                <motion.div
                  key={tab.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ 
                    opacity: activeTab === tab.id ? 1 : 0,
                    y: activeTab === tab.id ? 0 : 10,
                    display: activeTab === tab.id ? 'block' : 'none'
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-xl sm:text-2xl font-serif text-gradient-gold mb-3 sm:mb-4">{tab.label}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm sm:text-base md:text-lg">
                    {tab.content}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Decorative Quote */}
            <div className="mt-4 sm:mt-6 md:mt-8 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-primary/10 border border-primary/20">
              <p className="text-sm sm:text-base md:text-lg italic text-foreground/90 text-center">
                "Whether you're at home, at work, or on the go — 
                <span className="text-primary font-semibold"> Rummasprimgst</span> is your partner in keeping you 
                refreshed, healthy, and hydrated."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
