import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackKanji?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackKanji = '侍',
  loading = 'eager',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center gap-3 overflow-hidden bg-gradient-to-br from-dark-surface-container-low via-dark-surface to-ember-deep/20 text-dark-on-surface border border-dark-outline-variant/60 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 70% 30%, #e03422 0%, transparent 55%)',
          }}
          aria-hidden="true"
        />
        <span className="relative z-10 font-display text-5xl text-ember-glow">
          {fallbackKanji}
        </span>
        <span className="relative z-10 font-label text-xs tracking-wide text-dark-on-surface-variant px-4 text-center">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden rounded-sm bg-light-surface-container dark:bg-dark-surface-container">
      {!loaded && (
        <div
          className="absolute inset-0 animate-pulse bg-light-surface-container-high dark:bg-dark-surface-container-high"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`${className} transition-opacity duration-500 ease-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
