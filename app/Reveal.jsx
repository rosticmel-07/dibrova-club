'use client';
import { motion, useReducedMotion } from 'motion/react';

const EASE = [0.2, 0.7, 0.2, 1];

export default function Reveal({ children, delay = 0, as = 'div', className, y = 24 }) {
  const reduce = useReducedMotion();
  const M = motion[as];
  if (reduce) return <M className={className}>{children}</M>;
  return (
    <M className={className} initial={{ opacity: 0, y, filter: 'blur(6px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }} transition={{ duration: 0.9, ease: EASE, delay }}>
      {children}
    </M>
  );
}
