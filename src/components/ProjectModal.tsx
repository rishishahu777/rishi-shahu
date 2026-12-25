import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { KATANA_EASE } from './MotionPrimitives';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: KATANA_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 p-6 sm:p-8 border-b border-light-outline-variant dark:border-dark-outline-variant">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-3">
                  <span className="font-label text-[12px] tracking-[0.6px] font-medium text-ember-glow">
                    {project.category}
                  </span>
                  <span className="text-light-outline dark:text-dark-outline" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-label text-[12px] tracking-[0.5px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {project.stackLabel}
                  </span>
                </div>
                <h2
                  id="project-modal-title"
                  className="font-display text-[32px] leading-tight text-light-on-surface dark:text-dark-on-surface"
                >
                  {project.title}
                </h2>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div
                  className="w-9 h-9 rounded-sm bg-ember-deep/15 border border-ember/40 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <span className="font-label text-[14px] text-ember-glow">
                    {project.kanji}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="w-9 h-9 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-ember hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="font-label text-[12px] tracking-[0.5px] font-medium text-ember-glow">
                  Overview
                </span>
                <p className="font-body text-[15px] leading-relaxed text-light-on-surface dark:text-dark-on-surface">
                  {project.overview}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <span className="font-label text-[12px] tracking-[0.5px] font-medium text-ember-glow">
                  Engineering Highlights
                </span>
                <ul className="flex flex-col gap-2.5 border-t border-light-outline-variant dark:border-dark-outline-variant pt-3">
                  {project.highlights.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3 font-body text-[14px] leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant"
                    >
                      <span className="font-label text-[12px] text-ember-glow tabular-nums shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-label text-[12px] tracking-[0.5px] font-medium text-ember-glow">
                  Technologies
                </span>
                <p className="font-label text-[12px] tracking-[0.4px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {project.stackItems.join(' · ')}
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 sm:px-8 border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-lowest/70 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={onClose}
                className="font-label text-[13px] tracking-[0.4px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors cursor-pointer"
              >
                Close
              </button>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-ember-deep text-light-on-primary font-label text-[13px] tracking-[0.4px] font-medium hover:bg-ember transition-colors"
              >
                <span>Open on GitHub</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
