import React from 'react';
import { Link } from 'react-router-dom';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
  showTagline = false,
  className = ''
}) => {
  const isLight = variant === 'light';

  const markSizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10'
  }[size];

  const textSizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl'
  }[size];

  return (
    <Link to="/" className={`inline-flex items-center gap-2.5 group transition-opacity hover:opacity-95 ${className}`}>
      {/* Handcrafted Architectural Mark */}
      <div className={`relative ${markSizeClasses} flex items-center justify-center rounded-brand transition-transform duration-300 group-hover:scale-105 ${
        isLight ? 'bg-porcelain text-forest' : 'bg-forest text-porcelain'
      }`}>
        <svg 
          viewBox="0 0 28 28" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg" 
          className="w-5 h-5 stroke-current"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* House outline */}
          <path d="M4 12.5L14 4.5L24 12.5V23.5H4V12.5Z" />
          {/* Subtle V for Victor craftsmanship */}
          <path d="M10 13L14 19L18 13" strokeWidth="2.2" />
          {/* Warm hearth window dot */}
          <circle cx="14" cy="9.5" r="1.2" fill="currentColor" />
        </svg>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span className={`font-serif tracking-tight font-semibold ${textSizeClasses} ${
            isLight ? 'text-porcelain' : 'text-charcoal'
          }`}>
            Honest Victor
          </span>
          <span className={`text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded ${
            isLight ? 'bg-forest-light/60 text-stone-light' : 'bg-sage-light text-forest'
          }`}>
            CA
          </span>
        </div>
        {showTagline && (
          <span className={`text-[11px] tracking-wide font-medium -mt-0.5 ${
            isLight ? 'text-sand/80' : 'text-charcoal-secondary'
          }`}>
            California Home Services
          </span>
        )}
      </div>
    </Link>
  );
};
