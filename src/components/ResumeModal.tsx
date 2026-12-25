import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Copy, FileText, X } from 'lucide-react';
import {
  EXPERIENCE_TIMELINE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolio';
import { KATANA_EASE } from './MotionPrimitives';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
}

export function ResumeModal({ open, onClose, onCopyEmail }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.32, ease: KATANA_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low shadow-2xl overflow-hidden"
          >
            {/* Sticky Modal Header */}
            <div className="px-6 sm:px-8 py-5 border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest flex items-center justify-between gap-4 shrink-0">
              <div className="flex flex-col">
                <span className="font-label text-[11px] tracking-[0.6px] font-medium text-ember-glow">
                  Curriculum Vitae
                </span>
                <h2
                  id="resume-modal-title"
                  className="font-display text-[26px] leading-tight text-light-on-surface dark:text-dark-on-surface"
                >
                  {PROFILE.name}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href="/assets/aistudio/Rishi_Shahu_7058521637_be8bd4a2.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-label text-[12px] tracking-[0.4px] font-medium text-light-on-surface dark:text-dark-on-surface hover:border-ember transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-ember" aria-hidden="true" />
                  <span className="hidden sm:inline">Open PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume"
                  className="w-9 h-9 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-ember hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 sm:p-8 overflow-y-auto flex flex-col gap-7">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-light-outline-variant dark:border-dark-outline-variant">
                <div className="flex flex-col gap-1">
                  <p className="font-title text-[15px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {PROFILE.subtitle} Engineer
                  </p>
                  <p className="font-label text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {PROFILE.location} · {PROFILE.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="inline-flex items-center gap-1.5 font-label text-[12px] text-ember-glow hover:underline cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Email</span>
                </button>
              </div>

              {/* Experience & Education */}
              <section className="flex flex-col gap-3">
                <h3 className="font-label text-[12px] tracking-[0.5px] font-medium text-ember-glow">
                  Experience &amp; Education
                </h3>
                <div className="flex flex-col divide-y divide-light-outline-variant dark:divide-dark-outline-variant border border-light-outline-variant dark:border-dark-outline-variant rounded-sm">
                  {EXPERIENCE_TIMELINE.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-2"
                    >
                      <div className="flex flex-col gap-1">
                        <span className="font-title text-[15px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                          {item.title}
                        </span>
                        <span className="font-body text-[13px] leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {item.summary}
                        </span>
                      </div>
                      <span className="font-label text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums shrink-0">
                        {item.period}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Selected Systems */}
              <section className="flex flex-col gap-3">
                <h3 className="font-label text-[12px] tracking-[0.5px] font-medium text-ember-glow">
                  Selected Projects
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PROJECTS.map((project) => (
                    <a
                      key={project.id}
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3.5 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant hover:border-ember transition-colors flex flex-col gap-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-title text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                          {project.title}
                        </span>
                        <span className="font-label text-[11px] text-ember-glow">
                          {project.category}
                        </span>
                      </div>
                      <span className="font-body text-[12px] leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {project.description}
                      </span>
                    </a>
                  ))}
                </div>
              </section>

              {/* Skills Summary */}
              <section className="flex flex-col gap-3">
                <h3 className="font-label text-[12px] tracking-[0.5px] font-medium text-ember-glow">
                  Technical Skills
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SKILL_GROUPS.map((group) => (
                    <div key={group.id} className="flex flex-col gap-1">
                      <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                        {group.title}
                      </span>
                      <span className="font-body text-[12px] leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {group.skills.map((s) => s.name).join(' · ')}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
