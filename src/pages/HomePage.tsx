import { useEffect, useState, type MutableRefObject } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { MusicPlayerControls } from '../components/FloatingMusicPlayer';
import {
  EMBER_STRIP_LEVELS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type PageId,
  type ProjectItem,
} from '../data/portfolio';
import { BrushLine, InkReveal, KATANA_EASE, SealStamp } from '../components/MotionPrimitives';
import { SafeImage } from '../components/SafeImage';
import { GroupIcon, SkillIcon } from '../components/SkillIcons';
import { WarriorCenterpiece } from '../components/WarriorCenterpiece';
import { PortraitSoundWave } from '../components/PortraitSoundWave';

import type { TrackItem } from '../data/tracks';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectProject: (project: ProjectItem) => void;
  isMusicPlaying?: boolean;
  currentTrack: TrackItem;
  currentTrackIndex: number;
  trackCount: number;
  isShuffle: boolean;
  isRepeat: boolean;
  onToggleShuffle: () => void;
  onToggleRepeat: () => void;
  onNextTrack: () => void;
  onPrevTrack: () => void;
  onSelectTrack: (index: number, autoPlay?: boolean) => void;
  musicTimeGetterRef?: MutableRefObject<(() => number) | null>;
  musicControlsRef?: MutableRefObject<MusicPlayerControls | null>;
  onToggleMusic?: () => void;
}

const EMBER_LEVEL_CLASSES: Record<number, string> = {
  0: 'bg-light-surface-container-high dark:bg-dark-surface-container-high',
  1: 'bg-ember-deep',
  2: 'bg-ember',
  3: 'bg-ember-glow',
};

function formatTime(seconds: number, maxDuration: number): string {
  const clamped = Math.max(0, Math.min(maxDuration, Math.floor(seconds)));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function HomePage({
  onNavigate,
  onSelectProject,
  isMusicPlaying = false,
  currentTrack,
  currentTrackIndex,
  trackCount,
  isShuffle,
  isRepeat,
  onToggleShuffle,
  onToggleRepeat,
  onNextTrack,
  onPrevTrack,
  onSelectTrack,
  musicTimeGetterRef,
  musicControlsRef,
  onToggleMusic,
}: HomePageProps) {
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const [trackTime, setTrackTime] = useState(0);
  const [durationSec, setDurationSec] = useState(currentTrack.durationSec);
  const [isMuted, setIsMuted] = useState(false);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem('track-likes-map');
      if (saved) return JSON.parse(saved) as Record<string, boolean>;
      if (window.localStorage.getItem('track-liked') === 'true') {
        return { 'lose-my-mind': true };
      }
      return {};
    } catch {
      return {};
    }
  });

  const isLiked = Boolean(likedIds[currentTrack.id]);

  useEffect(() => {
    setTrackTime(0);
    setDurationSec(currentTrack.durationSec);
  }, [currentTrack.id, currentTrack.durationSec]);

  useEffect(() => {
    if (!isMusicPlaying) return;
    const id = window.setInterval(() => {
      const current = musicTimeGetterRef?.current?.();
      if (typeof current === 'number' && Number.isFinite(current)) {
        setTrackTime(current);
      }
      const liveDuration = musicControlsRef?.current?.getDuration?.();
      if (typeof liveDuration === 'number' && Number.isFinite(liveDuration) && liveDuration > 10) {
        setDurationSec(liveDuration);
      }
    }, 350);
    return () => window.clearInterval(id);
  }, [isMusicPlaying, musicTimeGetterRef, musicControlsRef]);

  const handleSeek = (seconds: number) => {
    const clamped = Math.max(0, Math.min(durationSec, seconds));
    setTrackTime(clamped);
    musicControlsRef?.current?.seekTo(clamped);
  };

  const handleSkipBack = () => {
    if (trackTime > 4) {
      handleSeek(0);
    } else {
      onPrevTrack();
    }
  };

  const handleSkipForward = () => {
    onNextTrack();
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      musicControlsRef?.current?.setMuted(next);
      return next;
    });
  };

  const handleToggleLike = () => {
    setLikedIds((prev) => {
      const next = { ...prev, [currentTrack.id]: !prev[currentTrack.id] };
      try {
        window.localStorage.setItem('track-likes-map', JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const progressPct = Math.min(100, Math.max(0, (trackTime / Math.max(1, durationSec)) * 100));

  const renderPlayerDeck = (variant: 'desktop' | 'mobile') => {
    const isMobile = variant === 'mobile';
    return (
      <div
        className={
          isMobile
            ? 'max-w-xs w-full mx-auto pt-2 flex flex-col gap-3'
            : 'max-w-md w-full pt-3 flex flex-col gap-2.5'
        }
      >
        {/* Interactive Scrubber */}
        <div className="flex items-center gap-2.5">
          <span className="font-label text-[10px] tracking-[0.04em] tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant w-7 text-right">
            {formatTime(trackTime, durationSec)}
          </span>
          <div className="relative flex-1 h-4 flex items-center group">
            <div className="w-full h-[3px] rounded-full bg-light-outline-variant/60 dark:bg-white/15 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-ember-deep via-ember to-ember-glow shadow-[0_0_8px_rgba(255,85,63,0.7)] transition-[width] duration-150"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute w-2.5 h-2.5 rounded-full bg-ember-glow shadow-[0_0_10px_rgba(255,85,63,0.9)] -translate-x-1/2 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity"
              style={{ left: `${progressPct}%` }}
            />
            <input
              type="range"
              min={0}
              max={Math.floor(durationSec)}
              step={1}
              value={Math.floor(trackTime)}
              onChange={(e) => handleSeek(Number(e.target.value))}
              aria-label="Seek track position"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
          <span className="font-label text-[10px] tracking-[0.04em] tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant w-7">
            {formatTime(durationSec, durationSec)}
          </span>
        </div>

        {/* Transport Buttons Row */}
        {isMobile ? (
          <div className="flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={handleSkipBack}
              aria-label="Previous track or restart"
              title="Previous track"
              className="w-9 h-9 rounded-full flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:text-ember-glow transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-glow"
            >
              <SkipBack className="w-5 h-5" fill="currentColor" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onToggleMusic}
              aria-label={isMusicPlaying ? 'Pause music' : 'Play music'}
              aria-pressed={isMusicPlaying}
              title={isMusicPlaying ? 'Pause' : 'Play'}
              className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-150 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-glow ${
                isMusicPlaying
                  ? 'bg-ember-glow text-white shadow-[0_0_18px_rgba(255,85,63,0.7)]'
                  : 'bg-ember text-white shadow-[0_0_14px_rgba(224,52,34,0.45)] hover:bg-ember-glow'
              }`}
            >
              {isMusicPlaying ? (
                <Pause className="w-4 h-4" fill="currentColor" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 translate-x-[1px]" fill="currentColor" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={handleSkipForward}
              aria-label="Next track"
              title="Next track"
              className="w-9 h-9 rounded-full flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:text-ember-glow transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-glow"
            >
              <SkipForward className="w-5 h-5" fill="currentColor" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
            <div aria-hidden="true" />
            <div className="flex items-center justify-center gap-2 justify-self-center">
              <button
                type="button"
                onClick={onToggleShuffle}
                aria-label="Toggle shuffle"
                aria-pressed={isShuffle}
                title="Shuffle"
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-glow ${
                  isShuffle
                    ? 'text-ember-glow'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-white'
                }`}
              >
                <Shuffle className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleSkipBack}
                aria-label="Previous track or restart"
                title="Previous track"
                className="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:text-ember-glow transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-glow"
              >
                <SkipBack className="w-4 h-4" fill="currentColor" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onToggleMusic}
                aria-label={isMusicPlaying ? 'Pause music' : 'Play music'}
                aria-pressed={isMusicPlaying}
                title={isMusicPlaying ? 'Pause' : 'Play'}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-150 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-glow ${
                  isMusicPlaying
                    ? 'bg-ember-glow text-white shadow-[0_0_18px_rgba(255,85,63,0.7)]'
                    : 'bg-ember text-white shadow-[0_0_14px_rgba(224,52,34,0.45)] hover:bg-ember-glow'
                }`}
              >
                {isMusicPlaying ? (
                  <Pause className="w-4 h-4" fill="currentColor" aria-hidden="true" />
                ) : (
                  <Play className="w-4 h-4 translate-x-[1px]" fill="currentColor" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={handleSkipForward}
                aria-label="Next track"
                title="Next track"
                className="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:text-ember-glow transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-glow"
              >
                <SkipForward className="w-4 h-4" fill="currentColor" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onToggleRepeat}
                aria-label="Toggle repeat"
                aria-pressed={isRepeat}
                title="Repeat"
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-glow ${
                  isRepeat
                    ? 'text-ember-glow'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-white'
                }`}
              >
                <Repeat className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Like & Volume Utility Controls */}
            <div className="flex items-center gap-1 justify-self-end">
              <button
                type="button"
                onClick={handleToggleLike}
                aria-label={isLiked ? 'Unlike track' : 'Like track'}
                aria-pressed={isLiked}
                title={isLiked ? 'Liked' : 'Save to Favorites'}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-150 active:scale-90 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-glow ${
                  isLiked
                    ? 'text-ember-glow'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-ember-glow'
                }`}
              >
                <Heart
                  className="w-4 h-4"
                  fill={isLiked ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                aria-pressed={isMuted}
                title={isMuted ? 'Unmute' : 'Mute'}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-glow ${
                  isMuted
                    ? 'text-ember-glow'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-white'
                }`}
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <main className="w-full px-5 sm:px-page-margin lg:px-12 py-8 sm:py-section flex flex-col gap-12 sm:gap-section sumi-grain">
      {/* Hero Section — Transparent Neon Ember Radio Frame */}
      <section
        aria-label="Hero showcase"
        className={`neon-radio-frame rounded-md border overflow-hidden flex flex-col justify-between min-h-[calc(100vh-156px)] ${
          isMusicPlaying ? 'is-playing' : ''
        }`}
      >
        {/* Main Hero Content */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center p-6 sm:p-10 lg:p-12">
          <div className="md:col-span-7 lg:col-span-8 flex flex-col gap-5 sm:gap-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: KATANA_EASE }}
              className="flex items-center gap-2.5"
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ember opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-ember-glow" />
              </span>
              <span className="font-label text-[12px] tracking-[0.06em] font-medium text-ember-glow">
                Open for 2027 roles
              </span>
            </motion.div>

            <div className="overflow-hidden py-1.5">
              <motion.h1
                initial={{ opacity: 0, y: '65%' }}
                animate={{ opacity: 1, y: '0%' }}
                transition={{ duration: 0.78, delay: 0.08, ease: KATANA_EASE }}
                className="font-hero text-[clamp(1.55rem,6.4vw,2.1rem)] md:text-[clamp(2.2rem,4vw,3.55rem)] font-semibold leading-[1.18] md:leading-[1.08] tracking-[-0.015em] md:tracking-[-0.02em] max-w-3xl text-light-on-surface dark:text-dark-on-surface text-balance"
              >
                {PROFILE.headline}
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.16, ease: KATANA_EASE }}
              className="font-label text-[13px] tracking-[0.14em] uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant"
            >
              {PROFILE.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.24, ease: KATANA_EASE }}
              className="flex flex-col gap-5 pt-1"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('work')}
                  className="ember-btn inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded-sm bg-ember-deep text-light-on-primary font-label text-[13px] tracking-[0.4px] font-medium hover:bg-ember active:scale-[0.98] transition-all duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-glow"
                >
                  <span className="relative z-10">Explore Work</span>
                </button>
              </div>

              {/* Spotify / Apple Music-Style Transparent Controls (Desktop) */}
              <div className="hidden md:block">
                {renderPlayerDeck('desktop')}
              </div>
            </motion.div>
          </div>

          {/* Portrait with Live Ember Sound Wave */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.78, delay: 0.16, ease: KATANA_EASE }}
            className="md:col-span-5 lg:col-span-4 max-w-xs sm:max-w-sm md:max-w-none w-full mx-auto"
          >
            <div className="relative">
              <PortraitSoundWave
                isPlaying={isMusicPlaying}
                bpm={currentTrack.bpm}
                durationSec={durationSec}
                timeGetterRef={musicTimeGetterRef}
              />
              <div
                className={`relative z-10 p-gutter-sm rounded-sm border bg-light-surface-container-low/65 dark:bg-black/35 backdrop-blur-sm group transition-all duration-500 ${
                  isMusicPlaying
                    ? 'border-ember-glow shadow-[0_0_28px_-4px_rgba(255,85,63,0.5)]'
                    : 'border-ember/45 hover:border-ember hover:shadow-[0_0_24px_-6px_rgba(224,52,34,0.4)]'
                }`}
              >
                <div className="aspect-square w-full overflow-hidden rounded-sm">
                  <SafeImage
                    src="/assets/aistudio/IMG_20260202_215127_5355d74e.jpg"
                    alt={`Portrait of ${PROFILE.name}`}
                    fallbackTitle={PROFILE.name}
                    fallbackKanji="侍"
                    className="w-full h-full object-cover object-[50%_38%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <SealStamp
                  kanji="侍"
                  label="Samurai seal"
                  className="absolute bottom-gutter-md right-gutter-md"
                  delay={0.55}
                />
              </div>
            </div>
          </motion.div>

          {/* Simplified Centered Player Controls Below Portrait (Mobile) */}
          <div className="md:hidden w-full flex justify-center">
            {renderPlayerDeck('mobile')}
          </div>
        </div>

        {/* Minimal Transparent Neon Music Info Bar */}
        <div className="relative border-t border-ember/35 px-5 sm:px-8 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">

            <div className="flex items-center gap-2.5 min-w-0">
              {isMusicPlaying && (
                <span className="flex items-end gap-[2px] h-3 shrink-0" aria-hidden="true">
                  <motion.span
                    animate={{ scaleY: [0.35, 1, 0.45] }}
                    transition={{ duration: 0.72, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transformOrigin: 'bottom' }}
                    className="w-[2px] h-full bg-ember-glow rounded-full"
                  />
                  <motion.span
                    animate={{ scaleY: [0.9, 0.3, 1] }}
                    transition={{ duration: 0.58, repeat: Infinity, ease: 'easeInOut', delay: 0.1 }}
                    style={{ transformOrigin: 'bottom' }}
                    className="w-[2px] h-full bg-ember rounded-full"
                  />
                  <motion.span
                    animate={{ scaleY: [0.4, 0.95, 0.35] }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
                    style={{ transformOrigin: 'bottom' }}
                    className="w-[2px] h-full bg-ember-glow rounded-full"
                  />
                </span>
              )}
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2 min-w-0">
                <span className="font-title text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface truncate">
                  {currentTrack.title}
                </span>
                <span className="font-label text-[11px] tracking-[0.04em] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                  {currentTrack.artist}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0 font-label text-[11px] tracking-[0.08em] tabular-nums">
            <button
              type="button"
              onClick={() => onSelectTrack(currentTrackIndex + 1, isMusicPlaying)}
              title="Switch track"
              className="px-1.5 py-0.5 rounded-sm border border-ember/40 text-ember-glow hover:border-ember-glow transition-colors cursor-pointer"
            >
              {currentTrackIndex + 1} / {trackCount}
            </button>
            <span className="hidden sm:inline text-ember-glow">
              {currentTrack.frequencyLabel}
            </span>
            <span className="hidden md:inline text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {currentTrack.bpm} BPM
            </span>
            <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {formatTime(trackTime, durationSec)} / {formatTime(durationSec, durationSec)}
            </span>
          </div>

          {/* Neon Ember Progress Hairline */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-ember/15">
            <div
              className="h-full bg-gradient-to-r from-ember-deep via-ember to-ember-glow shadow-[0_0_10px_rgba(255,85,63,0.9)] transition-[width] duration-300 ease-linear"
              style={{ width: `${isMusicPlaying || trackTime > 0 ? progressPct : 0}%` }}
            />
          </div>
        </div>
      </section>

      {/* Samurai Centerpiece & Philosophy */}
      <WarriorCenterpiece />

      {/* Selected Work */}
      <section className="flex flex-col gap-gutter-lg pt-gutter-lg">
        <BrushLine />

        <InkReveal>
          <div className="flex items-end justify-between gap-gutter-md flex-wrap">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-[12px] tracking-[0.5px] font-medium text-ember-glow">
                Selected Work
              </span>
              <h2 className="font-headline text-[30px] sm:text-[36px] leading-[1.15] tracking-[-0.5px] font-semibold text-light-on-surface dark:text-dark-on-surface text-balance">
                Featured Projects
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="group inline-flex items-center gap-gutter-xs font-label text-[13px] tracking-[0.4px] font-medium text-ember-glow hover:underline cursor-pointer"
            >
              <span>View All ({PROJECTS.length})</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </InkReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {featuredProjects.map((project, idx) => (
            <InkReveal key={project.id} delay={idx * 0.08} className="h-full">
              <article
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
                  <h3 className="font-title text-[20px] leading-[1.3] font-semibold text-light-on-surface dark:text-dark-on-surface group-hover:text-ember-glow transition-colors text-balance">
                    {project.title}
                  </h3>
                  <p className="font-body text-[14px] leading-[1.6] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {project.description}
                  </p>
                </div>

                <footer className="pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-md">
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
                    <span>View</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </footer>
              </article>
            </InkReveal>
          ))}
        </div>
      </section>

      {/* Technical Skills & GitHub Repositories */}
      <section className="flex flex-col gap-gutter-md pt-gutter-lg">
        <BrushLine />

        <InkReveal>
          <span className="font-label text-[12px] tracking-[0.5px] font-medium text-ember-glow block pt-gutter-sm">
            Technical Skills
          </span>
        </InkReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch">
          {SKILL_GROUPS.map((group, idx) => (
            <InkReveal
              key={group.id}
              delay={idx * 0.06}
              className={`h-full ${group.colSpan ?? ''}`}
            >
              <div className="h-full p-gutter-md rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low hover:border-ember/50 transition-colors flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-2">
                  <GroupIcon icon={group.icon} />
                  <span className="font-label text-[12px] tracking-[0.5px] font-medium text-light-on-surface dark:text-dark-on-surface">
                    {group.title}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="skill-chip inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm bg-light-surface-container dark:bg-dark-surface-container font-label text-[12px] tracking-[0.4px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                    >
                      <SkillIcon icon={skill.icon} />
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            </InkReveal>
          ))}
        </div>

        {/* Compact Ember Contribution Strip */}
        <InkReveal delay={0.14}>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-gutter-md rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low hover:border-ember transition-colors duration-150 flex flex-col gap-gutter-sm"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="font-label text-[12px] tracking-[0.5px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {PROFILE.publicRepoCount} public repositories
              </span>
              <span className="inline-flex items-center gap-1 font-label text-[12px] tracking-[0.5px] font-medium text-ember-glow group-hover:underline">
                <span>{PROFILE.githubHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
            <div className="grid grid-cols-12 gap-gutter-xs" aria-hidden="true">
              {EMBER_STRIP_LEVELS.map((level, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, scaleY: 0.3 }}
                  whileInView={{ opacity: 1, scaleY: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.035,
                    ease: KATANA_EASE,
                  }}
                  style={{ transformOrigin: 'bottom center' }}
                  className={`h-3 rounded-sm ${EMBER_LEVEL_CLASSES[level]} transition-transform duration-200 group-hover:scale-y-125`}
                />
              ))}
            </div>
          </a>
        </InkReveal>
      </section>
    </main>
  );
}
