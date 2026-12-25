import { useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  MORE_GITHUB_REPOS,
  PROJECTS,
  WORK_FILTER_TABS,
  type ProjectDomain,
  type ProjectItem,
} from '../data/portfolio';
import { BrushLine, InkReveal, KATANA_EASE } from '../components/MotionPrimitives';

interface WorkPageProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function WorkPage({ onSelectProject }: WorkPageProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectDomain>('all');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.domains.includes(activeFilter));
  }, [activeFilter]);

  return (
    <main className="w-full px-5 sm:px-page-margin lg:px-12 py-8 sm:py-section flex flex-col gap-12 sm:gap-section sumi-grain">
      {/* Page Header & Filter Tabs */}
      <section className="flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: KATANA_EASE }}
            className="font-label text-[12px] tracking-[0.5px] font-medium text-ember-glow"
          >
            Selected Work
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.06, ease: KATANA_EASE }}
            className="font-display text-[38px] sm:text-[48px] md:text-[56px] leading-[1.08] tracking-[-1px] font-bold text-light-on-surface dark:text-dark-on-surface text-balance"
          >
            Projects &amp; Systems
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.14, ease: KATANA_EASE }}
            className="font-body text-[16px] leading-[1.6] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty"
          >
            Production work across edge AI, connected IoT devices, and verifiable
            blockchain software.
          </motion.p>
        </div>

        {/* Horizontal Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: KATANA_EASE }}
          role="tablist"
          aria-label="Project domains"
          className="flex flex-wrap items-center gap-6 sm:gap-gutter-lg border-b border-light-outline-variant dark:border-dark-outline-variant"
        >
          {WORK_FILTER_TABS.map((tab) => {
            const isSelected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(tab.id)}
                className={`relative pb-gutter-sm font-label text-[13px] tracking-[0.4px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember-glow ${
                  isSelected
                    ? 'text-light-on-surface dark:text-dark-on-surface'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                {tab.label}
                {isSelected && (
                  <motion.span
                    layoutId="work-filter-underline"
                    transition={{ duration: 0.3, ease: KATANA_EASE }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-ember"
                  />
                )}
              </button>
            );
          })}
        </motion.div>
      </section>

      {/* Project Grid */}
      <section aria-live="polite" className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{
                duration: 0.36,
                delay: idx * 0.04,
                ease: KATANA_EASE,
                layout: { duration: 0.32, ease: KATANA_EASE },
              }}
              onClick={() => onSelectProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              className="ink-card h-full p-gutter-lg rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low flex flex-col justify-between gap-gutter-lg cursor-pointer group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-glow"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-[12px] tracking-[0.6px] font-medium text-ember-glow">
                    {project.category}
                  </span>
                  <span
                    className="font-label text-[12px] text-light-outline dark:text-dark-outline group-hover:text-ember-glow transition-colors"
                    aria-hidden="true"
                  >
                    {project.kanji}
                  </span>
                </div>
                <h2 className="font-title text-[20px] leading-[28px] font-semibold text-light-on-surface dark:text-dark-on-surface group-hover:text-ember-glow transition-colors">
                  {project.title}
                </h2>
                <p className="font-body text-[14px] leading-[1.6] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {project.description}
                </p>
              </div>

              <footer className="pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-4">
                <span className="font-label text-[12px] tracking-[0.5px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {project.stackLabel}
                </span>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-gutter-xs font-label text-[12px] tracking-[0.5px] font-medium text-ember-glow hover:underline shrink-0"
                >
                  <span>View Code</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </footer>
            </motion.article>
          ))}
        </AnimatePresence>
      </section>

      {/* More on GitHub */}
      <section className="flex flex-col gap-gutter-md pt-gutter-lg">
        <BrushLine />

        <InkReveal>
          <span className="font-label text-[12px] tracking-[0.5px] font-medium text-ember-glow block pt-gutter-sm">
            More on GitHub
          </span>
        </InkReveal>

        <InkReveal delay={0.08}>
          <div className="flex flex-col divide-y divide-light-outline-variant dark:divide-dark-outline-variant border border-light-outline-variant dark:border-dark-outline-variant rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low overflow-hidden">
            {MORE_GITHUB_REPOS.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-gutter-md hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors duration-150"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 min-w-0">
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface group-hover:text-ember-glow transition-colors whitespace-nowrap">
                      {repo.name}
                    </span>
                    <span className="font-label text-[12px] tracking-[0.4px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {repo.language}
                    </span>
                  </div>
                  <span className="font-body text-[14px] leading-[1.55] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {repo.description}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 font-label text-[12px] tracking-[0.5px] font-medium text-ember-glow shrink-0">
                  <span>{repo.visibility}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </InkReveal>
      </section>
    </main>
  );
}
