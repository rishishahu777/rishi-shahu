import { Moon, Sun } from 'lucide-react';
import { PROFILE, type PageId } from '../data/portfolio';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Footer({ onNavigate, isDark, onToggleTheme }: FooterProps) {
  return (
    <footer className="border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest">
      <div className="w-full px-5 sm:px-page-margin lg:px-12 py-6 md:py-gutter-lg flex flex-col items-center text-center gap-4 md:flex-row md:justify-between md:text-left md:gap-gutter-md">
        <div className="flex items-center justify-center md:justify-start gap-gutter-sm">
          <span className="inline-block w-2 h-2 rounded-full bg-ember shrink-0" aria-hidden="true" />
          <span className="font-label text-[12px] tracking-[0.5px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap">
            {PROFILE.name} · {PROFILE.locationShort}
          </span>
        </div>

        <nav
          aria-label="Footer"
          className="flex items-center justify-center gap-6 md:gap-gutter-lg w-full md:w-auto pt-3 md:pt-0 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/60 md:border-t-0"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-label text-[12px] tracking-[0.5px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors cursor-pointer"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('work')}
            className="font-label text-[12px] tracking-[0.5px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors cursor-pointer"
          >
            Work
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="font-label text-[12px] tracking-[0.5px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors cursor-pointer"
          >
            About
          </button>
        </nav>

        <div className="flex items-center justify-center md:justify-end gap-2">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-8 px-3 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-label text-[12px] tracking-[0.5px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-ember hover:text-ember-glow transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-8 px-3 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-label text-[12px] tracking-[0.5px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-ember hover:text-ember-glow transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-8 px-3 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-label text-[12px] tracking-[0.5px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-ember hover:text-ember-glow transition-colors"
          >
            X
          </a>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center justify-center w-8 h-8 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-ember hover:text-ember-glow transition-colors cursor-pointer shrink-0"
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </footer>
  );
}
