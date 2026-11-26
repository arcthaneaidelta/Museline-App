import React, { useEffect, useState } from 'react';
import { useStore } from '../../store/useStore';

interface LoadingScreenProps {
  onComplete?: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const { dismissInitialLoading } = useStore();
  const [step, setStep] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Stage 1: Brand mark fades in (100ms)
    const t1 = setTimeout(() => setStep(1), 100);
    // Stage 2: House outline draws itself (400ms)
    const t2 = setTimeout(() => setStep(2), 450);
    // Stage 3: Window lights up (850ms)
    const t3 = setTimeout(() => setStep(3), 850);
    // Stage 4: Tagline appears (1200ms)
    const t4 = setTimeout(() => setStep(4), 1200);
    // Stage 5: Fade out and complete (1700ms)
    const t5 = setTimeout(() => {
      setIsFadingOut(true);
      setTimeout(() => {
        dismissInitialLoading();
        onComplete?.();
      }, 350);
    }, 1700);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [dismissInitialLoading, onComplete]);

  const handleSkip = () => {
    setIsFadingOut(true);
    setTimeout(() => {
      dismissInitialLoading();
      onComplete?.();
    }, 150);
  };

  return (
    <div 
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-ivory transition-opacity duration-400 ease-out ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center max-w-sm px-6 text-center">
        {/* Animated Brand Mark and House Illustration */}
        <div className="relative w-28 h-28 flex items-center justify-center mb-6">
          <svg 
            viewBox="0 0 100 100" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg" 
            className="w-full h-full text-forest"
          >
            {/* House Outline Animated Stroke */}
            <path 
              d="M15 48L50 18L85 48V82H15V48Z" 
              stroke="#344D3B" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
              className="transition-all duration-700 ease-out"
              style={{
                strokeDasharray: 260,
                strokeDashoffset: step >= 2 ? 0 : 260,
              }}
            />

            {/* Victor Craftsmanship Chevron */}
            <path 
              d="M38 52L50 67L62 52" 
              stroke="#344D3B" 
              strokeWidth="2.8" 
              strokeLinecap="round" 
              strokeLinejoin="round"
              className="transition-all duration-500 ease-out"
              style={{
                strokeDasharray: 60,
                strokeDashoffset: step >= 2 ? 0 : 60,
                opacity: step >= 2 ? 1 : 0
              }}
            />

            {/* Hearth Window that lights up */}
            <rect 
              x="43" 
              y="33" 
              width="14" 
              height="12" 
              rx="2"
              className="transition-all duration-600 ease-in-out"
              fill={step >= 3 ? '#B77F67' : 'transparent'}
              stroke="#344D3B"
              strokeWidth="2"
              style={{
                opacity: step >= 2 ? 1 : 0,
                filter: step >= 3 ? 'drop-shadow(0 0 6px rgba(183,127,103,0.6))' : 'none'
              }}
            />
          </svg>
        </div>

        {/* Wordmark */}
        <div 
          className={`transition-all duration-500 transform ${
            step >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-charcoal tracking-tight">
            Honest Victor
          </h1>
          <p className="text-xs uppercase tracking-widest text-sage font-bold mt-1">
            California Property Care
          </p>
        </div>

        {/* Progress Line */}
        <div className="w-48 h-0.5 bg-stone-light rounded-full mt-7 overflow-hidden">
          <div 
            className="h-full bg-forest transition-all duration-1000 ease-out"
            style={{ width: `${Math.min(100, step * 25)}%` }}
          />
        </div>

        {/* Tagline */}
        <p 
          className={`text-sm text-charcoal-secondary font-medium mt-4 transition-all duration-500 ${
            step >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
          }`}
        >
          Making home care feel effortless.
        </p>

        {/* Skip Button */}
        <button 
          onClick={handleSkip}
          className="mt-8 text-xs text-charcoal-muted hover:text-forest transition-colors py-1 px-3 rounded"
        >
          Skip intro →
        </button>
      </div>
    </div>
  );
};
