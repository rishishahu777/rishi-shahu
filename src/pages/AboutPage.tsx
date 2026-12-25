import type { MutableRefObject } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import {
  EXPERIENCE_TIMELINE,
  PRINCIPLES,
  PROFILE,
} from '../data/portfolio';
import { BrushLine, InkReveal, KATANA_EASE, SealStamp } from '../components/MotionPrimitives';
import { SafeImage } from '../components/SafeImage';
import { PortraitSoundWave } from '../components/PortraitSoundWave';

interface AboutPageProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
  isMusicPlaying?: boolean;
  musicBpm?: number;
  musicDurationSec?: number;
  musicTimeGetterRef?: MutableRefObject<(() => number) | null>;
}

const SPEC_ITEMS = [
  { label: 'Base', value: PROFILE.location },
  { label: 'Focus', value: PROFILE.subtitle },
  { label: 'Hardware', value: PROFILE.hardware },
  { label: 'Availability', value: PROFILE.availabilityAbout },
];

export function AboutPage({
  onCopyEmail,
  emailCopied,
  isMusicPlaying = false,
  musicBpm = 110,
  musicDurationSec = 210,
  musicTimeGetterRef,
}: AboutPageProps) {
  return (
    <main className="w-full px-5 sm:px-page-margin lg:px-12 py-8 sm:py-section flex flex-col gap-12 sm:gap-section sumi-grain">
      {/* Identity Split */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-gutter-xl items-start">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.68, ease: KATANA_EASE }}
          className="md:col-span-4 max-w-md md:max-w-none w-full mx-auto"
        >
          <div className="relative">
            <PortraitSoundWave
              isPlaying={isMusicPlaying}
              bpm={musicBpm}
              durationSec={musicDurationSec}
              timeGetterRef={musicTimeGetterRef}
            />
            <div
              className={`relative z-10 p-gutter-sm rounded-sm border bg-light-surface-container-low dark:bg-dark-surface-container-low group transition-all duration-500 ${
                isMusicPlaying
                  ? 'border-ember shadow-[0_0_32px_-8px_rgba(224,52,34,0.45)]'
                  : 'border-light-outline-variant dark:border-dark-outline-variant'
              }`}
            >
              <div className="aspect-square w-full overflow-hidden rounded-sm">
                <SafeImage
                  src={PROFILE.portraitUrl}
                  alt={`Portrait of ${PROFILE.name}`}
                  fallbackTitle={PROFILE.name}
                  fallbackKanji="道"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <SealStamp
                kanji="道"
                label="Way seal"
                className="absolute bottom-gutter-md right-gutter-md"
                delay={0.42}
              />
            </div>
          </div>
        </motion.div>

        <div className="md:col-span-8 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: KATANA_EASE }}
              className="font-label text-[12px] tracking-[0.5px] font-medium text-ember-glow"
            >
              About
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.08, ease: KATANA_EASE }}
              className="font-display text-[38px] sm:text-[48px] md:text-[56px] leading-[1.08] tracking-[-1px] font-bold text-light-on-surface dark:text-dark-on-surface text-balance"
            >
              {PROFILE.name}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.16, ease: KATANA_EASE }}
              className="font-body text-[16px] leading-[1.65] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty"
            >
              {PROFILE.aboutBio}
            </motion.p>
          </div>

          {/* Quick-Scan Spec Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {SPEC_ITEMS.map((spec, idx) => (
              <motion.div
                key={spec.label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22 + idx * 0.06, ease: KATANA_EASE }}
                className="p-gutter-md rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low hover:border-ember/50 transition-colors"
              >
                <span className="font-label text-[12px] tracking-[0.6px] font-medium text-ember-glow block mb-1">
                  {spec.label}
                </span>
                <span className="font-title text-[16px] leading-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {spec.value}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="flex flex-col gap-gutter-md pt-gutter-lg">
        <BrushLine />

        <InkReveal>
          <span className="font-label text-[12px] tracking-[0.5px] font-medium text-ember-glow block pt-gutter-sm">
            Experience &amp; Education
          </span>
        </InkReveal>

        <InkReveal delay={0.08}>
          <div className="flex flex-col divide-y divide-light-outline-variant dark:divide-dark-outline-variant border border-light-outline-variant dark:border-dark-outline-variant rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low overflow-hidden">
            {EXPERIENCE_TIMELINE.map((item) => (
              <div
                key={item.id}
                className="p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-md hover:bg-light-surface-container/60 dark:hover:bg-dark-surface-container/60 transition-colors duration-150"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-title text-[19px] sm:text-[20px] leading-[1.35] font-semibold text-light-on-surface dark:text-dark-on-surface text-balance">
                    {item.title}
                  </h2>
                  <p className="font-body text-[14px] leading-[1.6] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {item.summary}
                  </p>
                </div>
                <span className="font-label text-[12px] tracking-[0.5px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums shrink-0">
                  {item.period}
                </span>
              </div>
            ))}
          </div>
        </InkReveal>
      </section>

      {/* Engineering Ethos (Principles) */}
      <section className="flex flex-col gap-gutter-md pt-gutter-lg">
        <BrushLine />

        <InkReveal>
          <span className="font-label text-[12px] tracking-[0.5px] font-medium text-ember-glow block pt-gutter-sm">
            Principles
          </span>
        </InkReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {PRINCIPLES.map((principle, idx) => (
            <InkReveal key={principle.index} delay={idx * 0.08} className="h-full">
              <article className="ink-card h-full p-gutter-lg rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low flex flex-col gap-gutter-sm">
                <span className="font-label text-[12px] tracking-[0.6px] font-medium text-ember-glow tabular-nums">
                  {principle.label}
                </span>
                <h3 className="font-title text-[16px] leading-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {principle.title}
                </h3>
                <p className="font-body text-[14px] leading-[1.6] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {principle.description}
                </p>
              </article>
            </InkReveal>
          ))}
        </div>
      </section>

      {/* Direct Contact Bar */}
      <InkReveal delay={0.1}>
        <section className="p-gutter-lg rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low flex flex-wrap items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-[26px] leading-[32px] tracking-[-0.25px] font-semibold text-light-on-surface dark:text-dark-on-surface text-balance">
              Ready to build?
            </h2>
            <p className="font-body text-[14px] leading-[1.6] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Reach out for AI, IoT, or Blockchain engineering roles.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md">
            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface font-label text-[13px] tracking-[0.4px] font-medium hover:border-ember transition-colors duration-150 cursor-pointer"
            >
              {emailCopied ? (
                <Check className="w-4 h-4 text-ember-glow" aria-hidden="true" />
              ) : (
                <Copy className="w-4 h-4 text-ember" aria-hidden="true" />
              )}
              <span>{emailCopied ? 'Copied' : 'Copy Email'}</span>
            </button>
          </div>
        </section>
      </InkReveal>
    </main>
  );
}
