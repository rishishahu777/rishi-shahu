import { useEffect, useRef, type MutableRefObject } from 'react';
import { motion } from 'framer-motion';

interface PortraitSoundWaveProps {
  isPlaying: boolean;
  timeGetterRef?: MutableRefObject<(() => number) | null>;
  bpm?: number;
  durationSec?: number;
}

/**
 * Dynamic section-energy curve across the track duration (0.0 -> 1.0)
 * modeling intro -> build -> chorus drop -> verse -> second drop -> bridge -> final drop -> outro.
 */
function getTrackEnergy(seconds: number, durationSec: number): number {
  const safeDuration = Math.max(60, durationSec);
  const progress = (((seconds % safeDuration) + safeDuration) % safeDuration) / safeDuration;
  if (progress < 0.05) return 0.25 + (progress / 0.05) * 0.35; // Atmospheric intro
  if (progress < 0.12) return 0.55 + ((progress - 0.05) / 0.07) * 0.3; // Rising build
  if (progress < 0.28) return 0.92; // First hook / drop
  if (progress < 0.39) return 0.68; // Verse groove
  if (progress < 0.46) return 0.72 + ((progress - 0.39) / 0.07) * 0.26; // Pre-chorus lift
  if (progress < 0.62) return 0.98; // Main peak / chorus
  if (progress < 0.72) return 0.62; // Bridge pullback
  if (progress < 0.78) return 0.68 + ((progress - 0.72) / 0.06) * 0.3; // Final build
  if (progress < 0.92) return 1.0; // Climax chorus
  return Math.max(0.22, 1.0 - ((progress - 0.92) / 0.08) * 0.78); // Outro fade
}

/**
 * Lightweight 60fps ember sound-wave visualizer synced to the YouTube player's live playback clock
 * at the active track's BPM (cross-origin YouTube iframes block direct Web Audio FFT sampling).
 */
export function PortraitSoundWave({
  isPlaying,
  timeGetterRef,
  bpm = 110,
  durationSec = 210,
}: PortraitSoundWaveProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const playingRef = useRef(isPlaying);
  const bpmRef = useRef(bpm);
  const durationRef = useRef(durationSec);
  const intensityRef = useRef(isPlaying ? 1 : 0);
  const lastSampledTimeRef = useRef(0);
  const lastClockWallRef = useRef(performance.now());
  const barLevelsRef = useRef<Float32Array>(new Float32Array(88)); // 22 bars * 4 sides

  useEffect(() => {
    playingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    bpmRef.current = bpm;
    durationRef.current = durationSec;
  }, [bpm, durationSec]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const PAD = 42;
    let rafId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth + PAD * 2;
      const h = parent.clientHeight + PAD * 2;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const drawBar = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      energy: number,
      alpha: number
    ) => {
      const grad = ctx.createLinearGradient(x1, y1, x2, y2);
      grad.addColorStop(0, `rgba(184, 19, 7, ${alpha * 0.92})`);
      grad.addColorStop(0.55, `rgba(224, 52, 34, ${alpha})`);
      grad.addColorStop(1, `rgba(255, 138, 102, ${alpha * Math.min(1, 0.52 + energy * 0.58)})`);

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };

    const render = () => {
      const now = performance.now();
      const target = playingRef.current ? 1 : 0;
      intensityRef.current += (target - intensityRef.current) * 0.08;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);

      const intensity = intensityRef.current;

      if (intensity > 0.015) {
        // Interpolate YouTube player's live clock between API ticks for silky 60fps beat sync
        let songTime = lastSampledTimeRef.current;
        if (playingRef.current) {
          const sampled = timeGetterRef?.current?.() ?? 0;
          if (Math.abs(sampled - lastSampledTimeRef.current) > 0.005) {
            lastSampledTimeRef.current = sampled;
            lastClockWallRef.current = now;
            songTime = sampled;
          } else {
            songTime = lastSampledTimeRef.current + (now - lastClockWallRef.current) / 1000;
          }
        }

        const sectionEnergy = getTrackEnergy(songTime, durationRef.current);

        // Beat phase locked to the active track's BPM
        const beatSec = 60 / Math.max(60, bpmRef.current);
        const beatPos = songTime / beatSec;
        const beatFrac = ((beatPos % 1) + 1) % 1;
        const barBeat = Math.floor(beatPos) % 4; // 0, 1, 2, 3

        // Kick hits hardest on beats 0 & 2, snare snaps on beats 1 & 3
        const isKickBeat = barBeat === 0 || barBeat === 2;
        const isSnareBeat = barBeat === 1 || barBeat === 3;
        const kick = Math.exp(-beatFrac * 7.2) * (isKickBeat ? 1.0 : 0.45);
        const snare = isSnareBeat ? Math.exp(-beatFrac * 10.5) * 0.82 : 0;
        const hiHat = Math.exp(-(((beatPos * 2) % 1) * 14)) * 0.35;

        const left = PAD;
        const top = PAD;
        const right = w - PAD;
        const bottom = h - PAD;
        const innerW = Math.max(10, right - left);
        const innerH = Math.max(10, bottom - top);

        const countPerSide = 22;
        const maxLen = 28;
        const gapFromEdge = 5;

        // Soft glowing perimeter aura reacting to kick & section loudness
        ctx.save();
        ctx.shadowColor = 'rgba(224, 52, 34, 0.8)';
        ctx.shadowBlur = (8 + (kick * 16 + snare * 8) * sectionEnergy) * intensity;
        ctx.strokeStyle = `rgba(255, 85, 63, ${(0.22 + kick * 0.42 * sectionEnergy) * intensity})`;
        ctx.lineWidth = 1.6;
        ctx.strokeRect(left - 2, top - 2, innerW + 4, innerH + 4);
        ctx.restore();

        const levels = barLevelsRef.current;

        const computeBandEnergy = (idx: number, sideOffset: number) => {
          const norm = (idx + 0.5) / countPerSide;
          const distFromCenter = Math.abs(norm - 0.5) * 2; // 0 = bass center, 1 = highs edges
          const bassWeight = Math.max(0, 1 - distFromCenter * 1.15);
          const midWeight = Math.exp(-Math.pow((distFromCenter - 0.42) * 3.1, 2));
          const highWeight = Math.max(0, distFromCenter - 0.35);

          const harmonic =
            Math.sin(songTime * (5.2 + idx * 0.35) + sideOffset) * 0.5 + 0.5;
          const shimmer =
            Math.cos(songTime * (9.5 + idx * 0.4) - sideOffset * 1.3) * 0.5 + 0.5;

          const raw =
            bassWeight * (kick * 0.95 + harmonic * 0.25) +
            midWeight * (snare * 0.85 + harmonic * 0.48) +
            highWeight * (hiHat * 0.9 + shimmer * 0.55);

          // Corner taper so waves frame the square photo cleanly
          const edgeTaper = 0.28 + 0.72 * Math.sin(norm * Math.PI);
          return Math.min(1.15, raw * sectionEnergy * edgeTaper);
        };

        const smoothLevel = (slot: number, targetLevel: number) => {
          // Fast attack, smooth musical release (classic VU / spectrum meter feel)
          const cur = levels[slot];
          const coeff = targetLevel > cur ? 0.36 : 0.14;
          const next = cur + (targetLevel - cur) * coeff;
          levels[slot] = next;
          return next;
        };

        for (let i = 0; i < countPerSide; i++) {
          const tNorm = (i + 0.5) / countPerSide;
          const x = left + tNorm * innerW;
          const y = top + tNorm * innerH;

          // Top
          const eTop = smoothLevel(i, computeBandEnergy(i, 0.2));
          drawBar(
            x,
            top - gapFromEdge,
            x,
            top - gapFromEdge - (2 + eTop * maxLen) * intensity,
            eTop,
            (0.35 + eTop * 0.65) * intensity
          );

          // Bottom
          const eBot = smoothLevel(countPerSide + i, computeBandEnergy(i, 1.9));
          drawBar(
            x,
            bottom + gapFromEdge,
            x,
            bottom + gapFromEdge + (2 + eBot * maxLen) * intensity,
            eBot,
            (0.35 + eBot * 0.65) * intensity
          );

          // Left
          const eLeft = smoothLevel(countPerSide * 2 + i, computeBandEnergy(i, 3.3));
          drawBar(
            left - gapFromEdge,
            y,
            left - gapFromEdge - (2 + eLeft * maxLen) * intensity,
            y,
            eLeft,
            (0.35 + eLeft * 0.65) * intensity
          );

          // Right
          const eRight = smoothLevel(countPerSide * 3 + i, computeBandEnergy(i, 4.8));
          drawBar(
            right + gapFromEdge,
            y,
            right + gapFromEdge + (2 + eRight * maxLen) * intensity,
            y,
            eRight,
            (0.35 + eRight * 0.65) * intensity
          );
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [timeGetterRef]);

  return (
    <>
      {/* Ambient pulsing ember halo behind the portrait synced to track BPM */}
      <motion.div
        aria-hidden="true"
        animate={
          isPlaying
            ? {
                opacity: [0.32, 0.78, 0.32],
                scale: [0.98, 1.06, 0.98],
              }
            : { opacity: 0, scale: 0.96 }
        }
        transition={
          isPlaying
            ? { duration: (60 / Math.max(60, bpm)) * 2, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.45, ease: 'easeOut' }
        }
        className="pointer-events-none absolute -inset-5 -z-10 rounded-md"
        style={{
          background:
            'radial-gradient(circle, rgba(224,52,34,0.4) 0%, rgba(184,19,7,0.18) 48%, transparent 74%)',
          filter: 'blur(18px)',
        }}
      />

      {/* Perimeter radiating ember sound-wave bars */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[42px] z-0"
      />
    </>
  );
}
