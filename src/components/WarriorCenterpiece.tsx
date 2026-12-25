import { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionTemplate,
} from 'framer-motion';
import { PROFILE } from '../data/portfolio';
import { BrushLine, InkReveal } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

export function WarriorCenterpiece() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: rawProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Smooth spring over scroll progress eliminates mouse-wheel stepping
  const scrollYProgress = useSpring(rawProgress, {
    stiffness: 95,
    damping: 26,
    mass: 0.35,
    restDelta: 0.0005,
  });

  // Image settles gently into focus and scale as it enters the viewport
  const imageScale = useTransform(scrollYProgress, [0, 0.48, 1], [1.1, 1.0, 1.04]);
  const imageY = useTransform(scrollYProgress, [0, 1], [-16, 16]);
  const imageOpacity = useTransform(scrollYProgress, [0.05, 0.28], [0.3, 1]);

  // Subtle ember glow aura behind the flaming antlers
  const glowOpacity = useTransform(scrollYProgress, [0.22, 0.48, 0.85], [0, 0.62, 0.22]);

  // Left half: "Forged by curiosity" glides smoothly from the left shadow
  const leftOpacity = useTransform(scrollYProgress, [0.26, 0.44], [0, 1]);
  const leftX = useTransform(scrollYProgress, [0.26, 0.48], [-32, 0]);
  const leftBlurPx = useTransform(scrollYProgress, [0.26, 0.44], [6, 0]);
  const leftFilter = useMotionTemplate`blur(${leftBlurPx}px)`;

  // Right half: "Driven by purpose" follows cleanly from the right shadow
  const rightOpacity = useTransform(scrollYProgress, [0.33, 0.51], [0, 1]);
  const rightX = useTransform(scrollYProgress, [0.33, 0.55], [32, 0]);
  const rightBlurPx = useTransform(scrollYProgress, [0.33, 0.51], [6, 0]);
  const rightFilter = useMotionTemplate`blur(${rightBlurPx}px)`;

  // Mobile combined reveal (stacked cleanly over bottom scrim)
  const mobileOpacity = useTransform(scrollYProgress, [0.28, 0.46], [0, 1]);
  const mobileY = useTransform(scrollYProgress, [0.28, 0.48], [22, 0]);

  // Subtle ember hairlines & kanji subline draw outward as the phrase settles
  const lineScaleX = useTransform(scrollYProgress, [0.42, 0.58], [0, 1]);
  const kanjiOpacity = useTransform(scrollYProgress, [0.44, 0.6], [0, 1]);

  return (
    <section className="flex flex-col gap-gutter-xl pt-gutter-lg">
      <BrushLine />

      <div ref={sectionRef} className="w-full flex flex-col gap-gutter-sm">
        <div className="relative w-full p-gutter-sm rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-black overflow-hidden">
          <div className="relative w-full aspect-video max-h-[78vh] overflow-hidden rounded-sm bg-black">
            {/* Ambient ember aura synced with scroll */}
            <motion.div
              style={{ opacity: glowOpacity }}
              className="pointer-events-none absolute inset-0 z-10"
              aria-hidden="true"
            >
              <div
                className="absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2 w-[52%] h-[62%] rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(224,52,34,0.28) 0%, rgba(184,19,7,0.12) 42%, transparent 72%)',
                  mixBlendMode: 'screen',
                }}
              />
            </motion.div>

            {/* Primary Samurai Artwork with smooth scroll parallax */}
            <motion.div
              style={{ scale: imageScale, y: imageY, opacity: imageOpacity }}
              className="w-full h-full will-change-transform"
            >
              <SafeImage
                src={PROFILE.musashiUrl}
                alt="Armored samurai beneath flaming antlers against a pitch-black void"
                fallbackTitle="Forged by curiosity · Driven by purpose"
                fallbackKanji="侍"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
            </motion.div>

            {/* Edge-blending dark vignettes */}
            <div
              className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/85 via-transparent to-black/55"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-black/80 via-transparent to-black/80"
              aria-hidden="true"
            />

            {/* Desktop Split-Flank Blended Typography Overlay */}
            <div className="hidden md:flex pointer-events-none absolute inset-0 z-20 items-center justify-between px-8 lg:px-14 xl:px-20">
              <motion.div
                style={{ opacity: leftOpacity, x: leftX, filter: leftFilter }}
                className="flex flex-col items-start gap-3 max-w-[30%] will-change-transform"
              >
                <span className="font-hero text-[clamp(1.9rem,3.3vw,3.55rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#FAF1ED] [text-shadow:0_2px_18px_rgba(0,0,0,0.65)]">
                  Forged by
                  <br />
                  curiosity
                </span>
                <motion.span
                  style={{ scaleX: lineScaleX, transformOrigin: 'left center' }}
                  className="h-px w-24 bg-gradient-to-r from-ember-glow to-transparent"
                  aria-hidden="true"
                />
              </motion.div>

              <motion.div
                style={{ opacity: rightOpacity, x: rightX, filter: rightFilter }}
                className="flex flex-col items-end gap-3 max-w-[30%] text-right will-change-transform"
              >
                <span className="font-hero text-[clamp(1.9rem,3.3vw,3.55rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#FAF1ED] [text-shadow:0_2px_18px_rgba(0,0,0,0.65)]">
                  Driven by
                  <br />
                  purpose
                </span>
                <motion.span
                  style={{ scaleX: lineScaleX, transformOrigin: 'right center' }}
                  className="h-px w-24 bg-gradient-to-l from-ember-glow to-transparent"
                  aria-hidden="true"
                />
              </motion.div>
            </div>

            {/* Subtle bottom kanji mark blended in center-bottom on desktop */}
            <motion.div
              style={{ opacity: kanjiOpacity }}
              className="hidden md:flex pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 z-20 items-center gap-3"
              aria-hidden="true"
            >
              <span className="h-px w-8 bg-ember/60" />
              <span className="font-label text-[12px] tracking-[0.28em] text-[#ffd4cb]/90">
                {PROFILE.philosophy.figKanji}
              </span>
              <span className="h-px w-8 bg-ember/60" />
            </motion.div>

            {/* Mobile Centered Overlay over rich bottom scrim */}
            <motion.div
              style={{ opacity: mobileOpacity, y: mobileY }}
              className="md:hidden pointer-events-none absolute inset-x-0 bottom-0 z-20 p-5 pt-16 bg-gradient-to-t from-black via-black/85 to-transparent flex flex-col items-center text-center gap-2 will-change-transform"
            >
              <span className="font-hero text-[clamp(1.5rem,6.8vw,2.25rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[#FAF1ED] [text-shadow:0_2px_14px_rgba(0,0,0,0.7)]">
                Forged by curiosity
                <br />
                Driven by purpose
              </span>
              <span className="font-label text-[11px] tracking-[0.22em] text-ember-glow/90">
                {PROFILE.philosophy.figKanji}
              </span>
            </motion.div>
          </div>
        </div>

        <InkReveal delay={0.08}>
          <div className="flex items-center justify-between gap-gutter-md">
            <span className="font-label text-[12px] tracking-[0.6px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {PROFILE.philosophy.figCaption}
            </span>
            <span className="font-label text-[12px] tracking-[0.6px] font-medium text-ember-glow">
              {PROFILE.philosophy.figKanji}
            </span>
          </div>
        </InkReveal>
      </div>

      <InkReveal delay={0.12}>
        <article className="w-full p-6 sm:p-gutter-lg rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low flex flex-col items-center text-center gap-gutter-sm">
          <span className="font-label text-[12px] tracking-[0.6px] font-medium text-ember-glow">
            {PROFILE.philosophy.kicker}
          </span>
          <p className="font-title text-[16px] sm:text-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface leading-snug">
            {PROFILE.philosophy.japanese}
          </p>
          <p className="font-body text-[14px] leading-[21px] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl text-pretty">
            {PROFILE.philosophy.translation}
          </p>
        </article>
      </InkReveal>
    </section>
  );
}
