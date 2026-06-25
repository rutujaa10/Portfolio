import React from 'react';
import { motion } from 'motion/react';

interface OrbitingDotsProps {
  radius: number;
  count?: number;
  color?: string;
  duration?: number;
}

export const OrbitingDots: React.FC<OrbitingDotsProps> = ({ 
  radius, 
  count = 3, 
  color = "#a855f7", 
  duration = 10 
}) => {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: 6 + Math.random() * 4,
            height: 6 + Math.random() * 4,
            backgroundColor: color,
            boxShadow: `0 0 10px ${color}`,
            left: '50%',
            top: '50%',
          }}
          animate={{
            rotate: [i * (360 / count), i * (360 / count) + 360],
          }}
          transition={{
            duration: duration + Math.random() * 5,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <div 
            style={{ 
              transform: `translateX(${radius}px)`,
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              backgroundColor: 'inherit',
              boxShadow: 'inherit'
            }} 
          />
        </motion.div>
      ))}
    </div>
  );
};
