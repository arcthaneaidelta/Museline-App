import React, { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete?: () => void;
  forceShow?: boolean;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete, forceShow = false }) => {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Check if already shown in this session unless forceShow
    const alreadyLoaded = sessionStorage.getItem('nec_initial_load_shown');
    if (alreadyLoaded && !forceShow) {
      setVisible(false);
      onComplete?.();
      return;
    }

    const timer1 = setTimeout(() => {
      setFading(true);
    }, 1300);

    const timer2 = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem('nec_initial_load_shown', 'true');
      onComplete?.();
    }, 1700);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [forceShow, onComplete]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F7F5EF] transition-opacity duration-500 ease-in-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center text-center px-6 max-w-md">
        {/* Subtle botanical line circle */}
        <div className="relative mb-6 w-20 h-20 flex items-center justify-center">
          <svg
            className="w-full h-full text-[#243B32] animate-[spin_12s_linear_infinite]"
            viewBox="0 0 100 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <circle cx="50" cy="50" r="44" strokeDasharray="6 4" opacity="0.4" />
            <path
              d="M50 15 C 65 30, 75 40, 50 65 C 25 40, 35 30, 50 15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <circle cx="50" cy="50" r="2" fill="currentColor" />
          </svg>
        </div>

        {/* Wordmark */}
        <h1 className="font-serif text-3xl md:text-4xl tracking-[0.2em] text-[#243B32] font-light uppercase mb-2">
          NO EMPTY CUP
        </h1>

        <p className="font-serif italic text-[#747E68] text-base md:text-lg tracking-wide mb-8">
          Make space for yourself.
        </p>

        {/* Thin elegant loading line */}
        <div className="w-48 h-[2px] bg-[#EFECE3] overflow-hidden rounded-full relative">
          <div className="absolute top-0 bottom-0 left-0 bg-[#243B32] animate-[loadingBar_1.4s_cubic-bezier(0.65,0,0.35,1)_forwards] w-full" />
        </div>
      </div>

      <style>{`
        @keyframes loadingBar {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(-20%); }
          100% { transform: translateX(0%); }
        }
      `}</style>
    </div>
  );
};
