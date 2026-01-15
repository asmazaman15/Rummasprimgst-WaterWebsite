import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Faria Javaid',
    role: 'Café Owner',
    location: 'Islamabad',
    image: '👩‍💼',
    rating: 5,
    content: "Rummasprimgst truly lives up to its promise — pure and refreshing anywhere, anytime! Mujhe sab se zyada pasand aaya unka commitment towards hygiene. Main apni choti si cafe ke liye unse bottled water leta hoon, aur mere customers bhi taste ko appreciate karte hain. Professionalism, timing aur quality sab kuch perfect hai.",
  },
  {
    id: 2,
    name: 'Ahmed Hassan',
    role: 'Restaurant Manager',
    location: 'Rawalpindi',
    image: '👨‍💼',
    rating: 5,
    content: "Our restaurant has been using Rummasprimgst for over a year now. The consistency in quality is remarkable. Our customers always appreciate the fresh, clean taste. Highly recommended for any food business!",
  },
  {
    id: 3,
    name: 'Sarah Khan',
    role: 'Home Customer',
    location: 'Ghauri Town',
    image: '👩',
    rating: 5,
    content: "As a mother, I'm very particular about water quality for my family. Rummasprimgst gives me peace of mind. The delivery is always on time, and the water tastes incredibly fresh. Best decision we made for our home!",
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-3 xs:px-4 sm:px-6 relative bg-background overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 left-10 w-48 sm:w-72 h-48 sm:h-72 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-20 right-10 w-48 sm:w-72 h-48 sm:h-72 rounded-full bg-primary/5 blur-3xl" />

      <div className="container mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <span className="text-primary uppercase tracking-widest text-xs sm:text-sm font-medium">
            Testimonials
          </span>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-serif font-bold mt-3 sm:mt-4 mb-4 sm:mb-6">
            What Our <span className="text-gradient-gold">Clients Say</span>
          </h2>
          <div className="gold-divider" />
        </motion.div>

        {/* Testimonial Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative p-4 xs:p-6 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl border-gradient-gold">
            {/* Quote Icon */}
            <div className="absolute -top-4 sm:-top-6 left-1/2 -translate-x-1/2 w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-primary flex items-center justify-center">
              <Quote className="w-4 h-4 sm:w-6 sm:h-6 text-primary-foreground" />
            </div>

            {/* Content */}
            <div className="text-center pt-2 sm:pt-4">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{
                    opacity: currentIndex === index ? 1 : 0,
                    x: currentIndex === index ? 0 : 50,
                    display: currentIndex === index ? 'block' : 'none',
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {/* Rating */}
                  <div className="flex justify-center gap-0.5 sm:gap-1 mb-4 sm:mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-primary text-primary" />
                    ))}
                  </div>

                  {/* Quote Text */}
                  <p className="text-sm sm:text-base md:text-lg lg:text-xl text-foreground/90 leading-relaxed italic mb-4 sm:mb-6 md:mb-8 px-2">
                    "{testimonial.content}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center justify-center gap-3 sm:gap-4">
                    <div className="text-2xl sm:text-3xl md:text-4xl">{testimonial.image}</div>
                    <div className="text-left">
                      <h4 className="font-serif text-base sm:text-lg md:text-xl font-semibold text-foreground">
                        {testimonial.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        {testimonial.role} • {testimonial.location}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-3 sm:gap-4 mt-6 sm:mt-8 md:mt-10">
              <button
                onClick={prevTestimonial}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              
              {/* Dots */}
              <div className="flex gap-1.5 sm:gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all ${
                      currentIndex === index 
                        ? 'bg-primary w-6 sm:w-8' 
                        : 'bg-primary/30 hover:bg-primary/50'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
