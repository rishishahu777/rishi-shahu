import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Mail, Menu, X } from 'lucide-react';
import { PROFILE, type PageId } from '../data/portfolio';
import { KATANA_EASE } from './MotionPrimitives';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenResume: () => void;
  onOpenBookCall: () => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
}

const NAV_ITEMS: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
];

export function Header({
  currentPage,
  onNavigate,
  onOpenResume,
  onOpenBookCall,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPage]);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-lowest/95 backdrop-blur-md">
      <div className="w-full px-5 sm:px-page-margin lg:px-12 py-3.5 md:py-gutter-md flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 md:gap-gutter-md group text-left shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember-glow rounded-sm"
        >
          <motion.svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
            whileHover={{ rotate: 90 }}
            transition={{ duration: 0.45, ease: KATANA_EASE }}
          >
            <circle
              cx="16"
              cy="16"
              r="14"
              className="stroke-light-on-surface dark:stroke-dark-on-surface"
              strokeWidth="1.5"
            />
            <path
              d="M8 24L24 8"
              stroke="#E03422"
              strokeWidth="2"
              strokeLinecap="square"
            />
            <circle
              cx="16"
              cy="16"
              r="3"
              className="fill-light-surface dark:fill-dark-surface stroke-light-on-surface dark:stroke-dark-on-surface"
              strokeWidth="1.5"
            />
          </motion.svg>
          <span className="flex flex-col leading-tight">
            <span className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
              {PROFILE.name}
            </span>
            <span className="hidden sm:inline font-label text-[12px] tracking-[0.6px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap">
              {PROFILE.subtitle}
            </span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-gutter-lg">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNavClick(item.id)}
                className={`relative pb-1.5 font-label text-[13px] tracking-[0.4px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember-glow ${
                  isActive
                    ? 'text-light-on-surface dark:text-dark-on-surface'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="header-nav-indicator"
                    transition={{ duration: 0.32, ease: KATANA_EASE }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-ember"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface font-label text-[13px] tracking-[0.4px] font-medium hover:border-ember hover:text-ember-glow transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-glow"
          >
            View Resume
          </button>
          <button
            type="button"
            onClick={onOpenBookCall}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2 rounded-sm bg-ember-deep text-light-on-primary font-label text-[13px] tracking-[0.4px] font-medium hover:bg-ember active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-glow"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Mail Me</span>
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenBookCall}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-sm bg-ember-deep text-light-on-primary font-label text-[12px] tracking-[0.3px] font-medium hover:bg-ember transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Mail Me</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface hover:border-ember transition-colors"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: KATANA_EASE }}
            className="md:hidden overflow-hidden border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest"
          >
            <div className="px-5 py-4 flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-sm font-label text-[13px] tracking-[0.4px] font-medium transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-ember" />}
                  </button>
                );
              })}
              <div className="pt-2 mt-1 border-t border-light-outline-variant dark:border-dark-outline-variant">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="w-full py-2.5 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface font-label text-[13px] tracking-[0.4px] font-medium hover:border-ember transition-colors"
                >
                  View Resume
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll progress ember hairline */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="h-[2px] w-full bg-gradient-to-r from-ember-deep via-ember to-ember-glow pointer-events-none"
        aria-hidden="true"
      />
    </header>
  );
}
