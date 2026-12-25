import { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { PROFILE, type PageId, type ProjectItem } from './data/portfolio';
import { TRACKS } from './data/tracks';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import {
  FloatingMusicPlayer,
  type MusicPlayerControls,
} from './components/FloatingMusicPlayer';
import { EmberParticles } from './components/EmberParticles';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { BookCallModal } from './components/BookCallModal';
import { KATANA_EASE } from './components/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { AboutPage } from './pages/AboutPage';

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'work' || hash === 'about' || hash === 'home') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => getPageFromHash());
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem('theme');
      if (saved === 'light') return false;
      return true;
    } catch {
      return true;
    }
  });
  const [resumeOpen, setResumeOpen] = useState(false);
  const [bookCallOpen, setBookCallOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const musicTimeGetterRef = useRef<(() => number) | null>(null);
  const musicToggleRef = useRef<(() => void) | null>(null);
  const musicControlsRef = useRef<MusicPlayerControls | null>(null);

  const currentTrack = TRACKS[currentTrackIndex] ?? TRACKS[0];

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2600);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const titles: Record<PageId, string> = {
      home: 'Rishi Shahu — AI, ML, IoT & Blockchain Engineer',
      work: 'Work — Rishi Shahu',
      about: 'About — Rishi Shahu',
    };
    document.title = titles[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const card = target?.closest('.ink-card') as HTMLElement | null;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleNavigate = useCallback((page: PageId) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', page === 'home' ? '#home' : `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCopyEmail = useCallback(() => {
    const fallbackCopy = () => {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } catch {
        // Ignore fallback copy failure
      }
      document.body.removeChild(textarea);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(PROFILE.email).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }

    setEmailCopied(true);
    showToast(`Copied ${PROFILE.email}`);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setEmailCopied(false), 1800);
  }, [showToast]);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const handleSelectTrack = useCallback((index: number, autoPlay = true) => {
    const safeIndex = ((index % TRACKS.length) + TRACKS.length) % TRACKS.length;
    setCurrentTrackIndex(safeIndex);
    const nextTrack = TRACKS[safeIndex];
    if (autoPlay) {
      musicControlsRef.current?.playVideo(nextTrack.videoId);
    }
  }, []);

  const handleNextTrack = useCallback(() => {
    if (isShuffle && TRACKS.length > 1) {
      const nextIndex = (currentTrackIndex + 1 + Math.floor(Math.random() * (TRACKS.length - 1))) % TRACKS.length;
      handleSelectTrack(nextIndex, true);
      return;
    }
    handleSelectTrack(currentTrackIndex + 1, true);
  }, [currentTrackIndex, isShuffle, handleSelectTrack]);

  const handlePrevTrack = useCallback(() => {
    handleSelectTrack(currentTrackIndex - 1, true);
  }, [currentTrackIndex, handleSelectTrack]);

  const handleTrackEnded = useCallback(() => {
    if (isRepeat) {
      handleNextTrack();
    } else if (currentTrackIndex < TRACKS.length - 1) {
      handleSelectTrack(currentTrackIndex + 1, true);
    } else {
      setIsMusicPlaying(false);
    }
  }, [currentTrackIndex, isRepeat, handleNextTrack, handleSelectTrack]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col justify-between bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface transition-colors duration-200">
        <EmberParticles isDark={isDark} />
        <div className="relative z-10 flex flex-col flex-1 justify-between">
        <Header
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onOpenResume={() => setResumeOpen(true)}
          onOpenBookCall={() => setBookCallOpen(true)}
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
        />

        <div className="flex-1 flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: KATANA_EASE }}
              className="flex-1"
            >
              {currentPage === 'home' && (
                <HomePage
                  onNavigate={handleNavigate}
                  onSelectProject={setSelectedProject}
                  isMusicPlaying={isMusicPlaying}
                  currentTrack={currentTrack}
                  currentTrackIndex={currentTrackIndex}
                  trackCount={TRACKS.length}
                  isShuffle={isShuffle}
                  isRepeat={isRepeat}
                  onToggleShuffle={() => setIsShuffle((prev) => !prev)}
                  onToggleRepeat={() => {
                    setIsRepeat((prev) => {
                      const next = !prev;
                      musicControlsRef.current?.setLoop(next);
                      return next;
                    });
                  }}
                  onNextTrack={handleNextTrack}
                  onPrevTrack={handlePrevTrack}
                  onSelectTrack={handleSelectTrack}
                  musicTimeGetterRef={musicTimeGetterRef}
                  musicControlsRef={musicControlsRef}
                  onToggleMusic={() => musicToggleRef.current?.()}
                />
              )}
              {currentPage === 'work' && (
                <WorkPage onSelectProject={setSelectedProject} />
              )}
              {currentPage === 'about' && (
                <AboutPage
                  onCopyEmail={handleCopyEmail}
                  emailCopied={emailCopied}
                  isMusicPlaying={isMusicPlaying}
                  musicBpm={currentTrack.bpm}
                  musicDurationSec={currentTrack.durationSec}
                  musicTimeGetterRef={musicTimeGetterRef}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <Footer
          onNavigate={handleNavigate}
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
        />
        </div>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
        <ResumeModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
          onCopyEmail={handleCopyEmail}
        />
        <BookCallModal
          open={bookCallOpen}
          onClose={() => setBookCallOpen(false)}
          onSuccess={showToast}
        />
        <FloatingMusicPlayer
          videoId={currentTrack.videoId}
          onPlayingChange={setIsMusicPlaying}
          onTrackEnded={handleTrackEnded}
          timeGetterRef={musicTimeGetterRef}
          toggleRef={musicToggleRef}
          controlsRef={musicControlsRef}
        />
        <Toast message={toastMessage} />
      </div>
    </MotionConfig>
  );
}
