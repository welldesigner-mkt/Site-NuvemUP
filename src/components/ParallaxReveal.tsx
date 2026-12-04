import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export type ParallaxDirection = 'up' | 'left' | 'right' | 'scale' | 'pricing';

interface ParallaxRevealProps {
  children: React.ReactNode;
  direction?: ParallaxDirection;
  scaleFrom?: number;
  distance?: number;
  className?: string;
}

export const ParallaxReveal: React.FC<ParallaxRevealProps> = ({
  children,
  direction = 'up',
  scaleFrom = 1,
  distance,
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const resolvedDistance =
    distance ??
    (direction === 'up'
      ? 44
      : direction === 'pricing'
        ? 120
        : direction === 'left' || direction === 'right'
          ? 90
          : 0);

  const initialX =
    direction === 'left'
      ? -resolvedDistance
      : direction === 'right' || direction === 'pricing'
        ? resolvedDistance
        : 0;
  const initialY = direction === 'up' ? resolvedDistance : 0;

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: initialX,
        y: initialY,
        scale: scaleFrom,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
      }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.85,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
