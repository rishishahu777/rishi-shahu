import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { KATANA_EASE } from './MotionPrimitives';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.97 }}
          transition={{ duration: 0.24, ease: KATANA_EASE }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-sm border border-ember/50 bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface shadow-xl shadow-black/25"
        >
          <span className="w-5 h-5 rounded-sm bg-ember-deep text-light-on-primary inline-flex items-center justify-center shrink-0">
            <Check className="w-3 h-3" aria-hidden="true" />
          </span>
          <span className="font-label text-[12px] tracking-[0.4px] font-medium whitespace-nowrap">
            {message}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
