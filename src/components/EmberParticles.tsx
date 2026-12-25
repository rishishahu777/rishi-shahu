import { useEffect, useRef } from 'react';

interface Ember {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  life: number;
  maxLife: number;
  swayOffset: number;
}

interface EmberParticlesProps {
  isDark: boolean;
}

export function EmberParticles({ isDark }: EmberParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!isDark) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const COUNT = Math.min(20, Math.max(10, Math.floor(width / 80)));

    const createEmber = (randomY = false): Ember => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 10 + Math.random() * 60,
      r: 0.9 + Math.random() * 1.9,
      vy: 0.18 + Math.random() * 0.42,
      vx: (Math.random() - 0.5) * 0.18,
      alpha: 0.25 + Math.random() * 0.45,
      life: 0,
      maxLife: 320 + Math.random() * 340,
      swayOffset: Math.random() * Math.PI * 2,
    });

    const embers: Ember[] = Array.from({ length: COUNT }, () => createEmber(true));
    let rafId = 0;
    let tick = 0;

    const draw = () => {
      tick += 0.012;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.y -= e.vy;
        e.x += e.vx + Math.sin(tick + e.swayOffset) * 0.18;
        e.life += 1;

        const progress = e.life / e.maxLife;
        const fade =
          progress < 0.18
            ? progress / 0.18
            : progress > 0.72
              ? (1 - progress) / 0.28
              : 1;
        const currentAlpha = Math.max(0, e.alpha * fade);

        // Soft outer ember glow
        const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 3.6);
        grad.addColorStop(0, `rgba(255, 110, 82, ${currentAlpha})`);
        grad.addColorStop(0.45, `rgba(224, 52, 34, ${currentAlpha * 0.45})`);
        grad.addColorStop(1, 'rgba(184, 19, 7, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r * 3.6, 0, Math.PI * 2);
        ctx.fill();

        // Crisp glowing core
        ctx.fillStyle = `rgba(255, 224, 210, ${currentAlpha * 0.9})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r * 0.65, 0, Math.PI * 2);
        ctx.fill();

        if (e.life >= e.maxLife || e.y < -20 || e.x < -20 || e.x > width + 20) {
          embers[i] = createEmber(false);
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isDark]);

  if (!isDark) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-75"
    />
  );
}
