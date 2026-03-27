'use client';

import { motion } from 'framer-motion';
import { containerVariants, itemVariants } from '@/lib/animations';

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  stagger?: boolean;   // wrap children in staggered container
  delay?: number;
}

/** Single element fade-in */
export function FadeIn({ children, className, style, delay = 0 }: FadeInProps) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y: 10, filter: 'blur(2px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94], delay }}
    >
      {children}
    </motion.div>
  );
}

/** Container that staggers its direct children */
export function StaggerContainer({ children, className, style }: Omit<FadeInProps, 'delay' | 'stagger'>) {
  return (
    <motion.div
      className={className}
      style={style}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {children}
    </motion.div>
  );
}

/** Child item inside a StaggerContainer */
export function StaggerItem({ children, className, style }: Omit<FadeInProps, 'delay' | 'stagger'>) {
  return (
    <motion.div className={className} style={style} variants={itemVariants}>
      {children}
    </motion.div>
  );
}
