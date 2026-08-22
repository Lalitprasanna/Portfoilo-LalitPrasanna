import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  /** Slightly different entrance for cards vs. text blocks */
  variant?: 'up' | 'scale';
  as?: 'div' | 'li' | 'section' | 'article';
};

export function Reveal({
  children,
  delay = 0,
  className,
  variant = 'up',
  as = 'div'
}: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial={variant === 'up' ? { opacity: 0, y: 18 } : { opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.28,
        delay,
        ease: [0.23, 1, 0.32, 1]
      }}>
      
      {children}
    </MotionTag>);

}