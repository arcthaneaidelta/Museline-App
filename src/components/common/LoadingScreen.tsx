import React, { useState, useEffect } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    // 1.2s smooth loading animation
    const startTime = Date.now();
    const duration = 1200;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const currentProgress = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(currentProgress);

      if (elapsed >= duration) {
        clearInterval(interval);
        setFadingOut(true);
        setTimeout(onComplete, 400);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-canvas transition-opacity duration-400 ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Decorative subtle ambient shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-surface/70 blur-3xl animate-float-slow" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-sage-subtle blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-surface/50 pointer-events-none opacity-40" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        {/* Monogram emblem */}
        <div className="w-14 h-14 rounded-2xl bg-forest flex items-center justify-center mb-6 shadow-elevated border border-forest-light">
          <span className="font-serif text-2xl text-champagne font-bold">M</span>
        </div>

        {/* Wordmark */}
        <h1 className="font-serif text-4xl md:text-5xl tracking-tight text-forest mb-3">
          MUSELINE
        </h1>

        {/* Editorial Tagline */}
        <p className="font-editorial text-xs md:text-sm tracking-[0.2em] uppercase text-charcoal-muted mb-8">
          Where creativity finds its community.
        </p>

        {/* Champagne Progress Indicator */}
        <div className="w-48 h-[2px] bg-surface rounded-full overflow-hidden relative">
          <div
            className="h-full bg-champagne transition-all duration-75 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>

        <span className="mt-3 font-editorial text-[10px] text-charcoal-subtle uppercase tracking-widest">
          {progress < 100 ? `Loading Studio ${progress}%` : 'Ready'}
        </span>
      </div>
    </div>
  );
};
