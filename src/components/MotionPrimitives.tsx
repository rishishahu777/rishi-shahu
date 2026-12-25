import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

/**
 * Calm, deliberate sword-stroke easing curve: decisive acceleration, quiet settle.
 */
export const KATANA_EASE = [0.22, 1, 0.36, 1] as const;

interface InkRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function InkReveal({ children, className, delay = 0, y = 20 }: InkRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.62, delay, ease: KATANA_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface BrushLineProps {
  className?: string;
  delay?: number;
}

export function BrushLine({ className = '', delay = 0 }: BrushLineProps) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0.25 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.85, delay, ease: KATANA_EASE }}
      style={{ transformOrigin: 'left center' }}
      className={`h-px w-full bg-light-outline-variant dark:bg-dark-outline-variant ${className}`}
      aria-hidden="true"
    />
  );
}

interface SealStampProps {
  kanji: string;
  label: string;
  className?: string;
  delay?: number;
}

export function SealStamp({ kanji, label, className = '', delay = 0.45 }: SealStampProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.35, rotate: -6 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.52, delay, ease: KATANA_EASE }}
      whileHover={{ scale: 1.08, rotate: -2 }}
      className={`w-9 h-9 rounded-sm bg-ember-deep border border-light-on-primary flex items-center justify-center shadow-lg shadow-ember-deep/30 select-none ${className}`}
      aria-label={label}
      title={label}
    >
      <span className="font-label text-[14px] font-medium text-light-on-primary leading-none">
        {kanji}
      </span>
    </motion.div>
  );
}
