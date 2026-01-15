import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Bubble {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

const WaterBubbles = () => {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);

  useEffect(() => {
    const createBubbles = () => {
      const newBubbles: Bubble[] = [];
      for (let i = 0; i < 25; i++) {
        newBubbles.push({
          id: i,
          x: Math.random() * 100,
          size: Math.random() * 20 + 8,
          duration: Math.random() * 8 + 6,
          delay: Math.random() * 5,
          opacity: Math.random() * 0.4 + 0.2,
        });
      }
      setBubbles(newBubbles);
    };

    createBubbles();
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {bubbles.map((bubble) => (
        <motion.div
          key={bubble.id}
          className="absolute rounded-full"
          style={{
            left: `${bubble.x}%`,
            width: bubble.size,
            height: bubble.size,
            background: `radial-gradient(circle at 30% 30%, 
              hsl(43 74% 70% / ${bubble.opacity}), 
              hsl(43 74% 49% / ${bubble.opacity * 0.5}), 
              transparent)`,
            boxShadow: `inset -2px -2px 4px hsl(43 74% 30% / 0.3), 
                        inset 2px 2px 4px hsl(43 74% 80% / 0.3)`,
          }}
          initial={{ y: '100vh', scale: 0 }}
          animate={{
            y: '-100px',
            scale: [0, 1, 1, 0.8],
            x: [0, 10, -10, 5, 0],
          }}
          transition={{
            duration: bubble.duration,
            delay: bubble.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
      
      {/* Larger floating orbs */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`orb-${i}`}
          className="absolute rounded-full"
          style={{
            left: `${15 + i * 18}%`,
            bottom: '20%',
            width: 60 + i * 15,
            height: 60 + i * 15,
            background: `radial-gradient(circle at 35% 35%, 
              hsl(43 74% 60% / 0.15), 
              hsl(43 74% 49% / 0.05), 
              transparent)`,
            border: '1px solid hsl(43 74% 49% / 0.1)',
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 8 + i * 2,
            delay: i * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

export default WaterBubbles;
