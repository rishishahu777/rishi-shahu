import { useState, useEffect, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Mail, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { KATANA_EASE } from './MotionPrimitives';

interface BookCallModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: (message: string) => void;
}

export function BookCallModal({ open, onClose, onSuccess }: BookCallModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setError(null);
    }, 250);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    if (!note.trim()) {
      setError('Please write a short message before sending.');
      return;
    }
    setError(null);
    setSubmitted(true);
    onSuccess(`Email drafted for ${PROFILE.email}`);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    subject.trim() || `Inquiry from ${name.trim() || 'Portfolio'}`
  )}&body=${encodeURIComponent(
    `Hi Rishi,\n\n${note}\n\nBest,\n${name}\n${email}`
  )}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="email-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: KATANA_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-light-outline-variant dark:border-dark-outline-variant flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-[11px] tracking-[0.6px] font-medium text-ember-glow">
                  Direct Email
                </span>
                <h2
                  id="email-modal-title"
                  className="font-display text-[28px] leading-tight text-light-on-surface dark:text-dark-on-surface"
                >
                  Send an Email
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close email dialog"
                className="w-9 h-9 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-ember hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="p-6 sm:p-8 flex flex-col items-center text-center gap-4">
                <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4, ease: KATANA_EASE }}
                  className="w-12 h-12 rounded-sm bg-ember-deep/15 border border-ember/50 flex items-center justify-center text-ember-glow"
                >
                  <CheckCircle2 className="w-6 h-6" />
                </motion.div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-title text-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    Your email is ready
                  </h3>
                  <p className="font-body text-[14px] leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-sm">
                    Open your email app below to send this message directly to{' '}
                    <span className="text-light-on-surface dark:text-dark-on-surface font-medium">
                      {PROFILE.email}
                    </span>
                    .
                  </p>
                </div>
                <div className="w-full pt-3 flex flex-col sm:flex-row gap-2.5">
                  <a
                    href={mailtoHref}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm bg-ember-deep text-light-on-primary font-label text-[13px] tracking-[0.4px] font-medium hover:bg-ember transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Open Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="px-4 py-2.5 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant font-label text-[13px] tracking-[0.4px] font-medium text-light-on-surface dark:text-dark-on-surface hover:border-ember transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5" noValidate>
                {/* Custom Subject input */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] tracking-[0.4px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Subject
                  </span>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Write your subject..."
                    className="w-full px-3 py-2 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body text-[14px] placeholder:text-light-outline/70 dark:placeholder:text-dark-outline focus:outline-none focus:border-ember transition-colors"
                  />
                </label>

                {/* Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[12px] tracking-[0.4px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Your Name
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3 py-2 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body text-[14px] placeholder:text-light-outline/70 dark:placeholder:text-dark-outline focus:outline-none focus:border-ember transition-colors"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[12px] tracking-[0.4px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Your Email
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-3 py-2 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body text-[14px] placeholder:text-light-outline/70 dark:placeholder:text-dark-outline focus:outline-none focus:border-ember transition-colors"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] tracking-[0.4px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Message
                  </span>
                  <textarea
                    rows={4}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={`Write your message to ${PROFILE.email}...`}
                    className="w-full px-3 py-2 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body text-[14px] placeholder:text-light-outline/70 dark:placeholder:text-dark-outline focus:outline-none focus:border-ember transition-colors resize-none"
                  />
                </label>

                {error && (
                  <p className="font-label text-[12px] text-light-error dark:text-dark-error">
                    {error}
                  </p>
                )}

                <div className="pt-1 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="font-label text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-ember-deep text-light-on-primary font-label text-[13px] tracking-[0.4px] font-medium hover:bg-ember active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Send Email</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
