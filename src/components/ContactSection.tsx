import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Send, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Create WhatsApp message
    const message = `Name: ${formData.name}%0AEmail: ${formData.email}%0ASubject: ${formData.subject}%0AMessage: ${formData.message}`;
    window.open(`https://wa.me/923091115497?text=${message}`, '_blank');
  };

  return (
    <section id="contact" className="py-10 sm:py-16 md:py-20 px-2 sm:px-6">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, hsl(43 74% 49%) 1px, transparent 0)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 px-1" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <span className="text-primary uppercase tracking-widest text-xs sm:text-sm font-medium">
            Get In Touch
          </span>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-serif font-bold mt-3 sm:mt-4 mb-4 sm:mb-6">
            <span className="text-gradient-gold">Contact</span> Us
          </h2>
          <div className="gold-divider" />
          <p className="text-muted-foreground mt-4 sm:mt-6 text-sm sm:text-base md:text-lg px-2">
            We'd love to hear from you! Reach out for orders or inquiries.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-20">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-foreground mb-1.5 sm:mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-2 sm:px-4 py-2 sm:py-3 rounded-md sm:rounded-xl bg-background border border-primary/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-xs sm:text-base"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-foreground mb-1.5 sm:mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-2 sm:px-4 py-2 sm:py-3 rounded-md sm:rounded-xl bg-background border border-primary/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-xs sm:text-base"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-medium text-foreground mb-1.5 sm:mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-2 sm:px-4 py-2 sm:py-3 rounded-md sm:rounded-xl bg-background border border-primary/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-xs sm:text-base"
                  placeholder="Order Inquiry"
                />
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-medium text-foreground mb-1.5 sm:mb-2">
                  Your Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-2 sm:px-4 py-2 sm:py-3 rounded-md sm:rounded-xl bg-background border border-primary/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-xs sm:text-base"
                  placeholder="I would like to order..."
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 sm:py-4 bg-primary text-primary-foreground font-semibold rounded-lg sm:rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all text-sm sm:text-base"
              >
                <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                Send via WhatsApp
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6 sm:space-y-8"
          >
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-gradient-gold mb-4 sm:mb-6">
                Reach Us
              </h3>
              <div className="space-y-3 sm:space-y-4">
                <a
                  href="mailto:support@rummasprimgst.com"
                  className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg sm:rounded-xl border border-primary/20 hover:border-primary/50 hover:bg-primary/5 transition-all group"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all flex-shrink-0">
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm text-muted-foreground">Email</p>
                    <p className="text-foreground font-medium text-sm sm:text-base truncate">support@rummasprimgst.com</p>
                  </div>
                </a>

                <a
                  href="tel:+923091115497"
                  className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg sm:rounded-xl border border-primary/20 hover:border-primary/50 hover:bg-primary/5 transition-all group"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all flex-shrink-0">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm text-muted-foreground">Phone</p>
                    <p className="text-foreground font-medium text-sm sm:text-base">+92 309 1115497</p>
                  </div>
                </a>

                <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg sm:rounded-xl border border-primary/20">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm text-muted-foreground">Address</p>
                    <p className="text-foreground font-medium text-sm sm:text-base">St #13, Plot 36, Ghauri Garden, Islamabad</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp */}
            <div className="p-4 sm:p-6 rounded-xl sm:rounded-2xl border-gradient-gold">
              <h4 className="font-serif text-lg sm:text-xl font-semibold text-foreground mb-2 sm:mb-4">
                Quick Order via WhatsApp
              </h4>
              <p className="text-muted-foreground mb-3 sm:mb-4 text-sm sm:text-base">
                For faster response, message us directly on WhatsApp!
              </p>
              <a
                href="https://wa.me/923091115497"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-green-600 text-white font-medium rounded-full hover:bg-green-700 transition-all text-sm sm:text-base"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
