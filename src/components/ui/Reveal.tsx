'use client';
import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

/** Curva ease-out fuerte: arranca rápido y frena suave. */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

interface RevealProps {
  children: ReactNode;
  /** Retraso en segundos (útil para escalonar elementos hermanos). */
  delay?: number;
  className?: string;
  as?: 'div' | 'li' | 'figure' | 'article';
}

/**
 * Entrada sutil al aparecer en pantalla (una sola vez).
 * Sustituye los IntersectionObserver repetidos en cada sección.
 */
export default function Reveal({ children, delay = 0, className, as = 'div' }: RevealProps) {
  const reduce = useReducedMotion();
  const Component = motion[as];

  return (
    <Component
      className={className}
      initial={reduce ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.4, ease: EASE_OUT, delay }}
    >
      {children}
    </Component>
  );
}
