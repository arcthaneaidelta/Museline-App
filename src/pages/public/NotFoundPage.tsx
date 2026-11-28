import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center space-y-5 animate-fade-in">
      <div className="w-16 h-16 rounded-2xl bg-forest flex items-center justify-center text-champagne font-serif text-3xl font-bold">
        404
      </div>
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest">
        Page Not Found
      </h1>
      <p className="text-xs sm:text-sm text-charcoal-muted max-w-sm">
        The monograph or destination you are seeking does not exist or has been relocated to another patron space.
      </p>
      <div className="pt-2 flex items-center gap-3">
        <Link
          to="/"
          className="flex items-center gap-2 px-5 py-2.5 rounded-btn bg-forest text-canvas text-xs font-semibold shadow-subtle hover:bg-forest-light transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return Home</span>
        </Link>
        <Link
          to="/discover"
          className="px-5 py-2.5 rounded-btn border border-surface text-charcoal hover:bg-surface text-xs font-semibold transition-colors"
        >
          Explore Creators
        </Link>
      </div>
    </div>
  );
};
