import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandLogo } from '../common/BrandLogo';
import { Menu, X, ArrowRight, Phone, ShieldCheck } from 'lucide-react';
import { useStore } from '../../store/useStore';

export const PublicNavbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { companySettings } = useStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'Maintenance Plans', path: '/maintenance-plans' },
    { label: 'About Us', path: '/about' },
    { label: 'Contact', path: '/contact' }
  ];

  const isCurrent = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const isHome = location.pathname === '/';

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${
        isScrolled || !isHome
          ? 'bg-porcelain/95 backdrop-blur-md shadow-subtle border-b border-stone-light/60 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <BrandLogo 
            variant={(!isScrolled && isHome) ? 'light' : 'dark'} 
            size="md"
            showTagline={true}
          />

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const active = isCurrent(link.path);
              const textClass = (!isScrolled && isHome)
                ? (active ? 'text-sand font-bold' : 'text-porcelain/90 hover:text-white font-medium')
                : (active ? 'text-forest font-bold' : 'text-charcoal hover:text-forest font-medium');

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3.5 py-1.5 text-sm transition-colors relative group ${textClass}`}
                >
                  {link.label}
                  {active && (
                    <span className={`absolute bottom-0 left-3.5 right-3.5 h-0.5 rounded-full ${
                      (!isScrolled && isHome) ? 'bg-sand' : 'bg-forest'
                    }`} />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/login"
              className={`text-sm font-semibold px-4 py-2 rounded-brand transition-colors ${
                (!isScrolled && isHome)
                  ? 'text-porcelain hover:text-white hover:bg-white/10'
                  : 'text-charcoal hover:text-forest hover:bg-stone-light/40'
              }`}
            >
              Sign In
            </Link>

            <Link
              to="/portal/book"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-brand text-sm font-semibold bg-forest text-porcelain hover:bg-forest-hover shadow-subtle transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <span>Book a Service</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              to="/portal/book"
              className="px-3.5 py-1.5 rounded-brand text-xs font-semibold bg-forest text-porcelain"
            >
              Book
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-brand transition-colors ${
                (!isScrolled && isHome) ? 'text-porcelain hover:bg-white/10' : 'text-charcoal hover:bg-stone-light/50'
              }`}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[60px] bg-porcelain border-b border-stone-light shadow-elevated p-6 animate-in slide-in-from-top-2">
          <div className="flex flex-col space-y-4">
            <div className="flex items-center gap-2 text-xs text-charcoal-secondary pb-3 border-b border-stone-light">
              <ShieldCheck className="w-4 h-4 text-forest" />
              <span>Licensed California Home Maintenance</span>
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-base font-semibold py-2 transition-colors ${
                  isCurrent(link.path) ? 'text-forest' : 'text-charcoal hover:text-forest'
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="pt-4 border-t border-stone-light flex flex-col gap-3">
              <Link
                to="/portal/book"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-brand font-semibold text-sm bg-forest text-porcelain shadow-sm"
              >
                <span>Book a Service</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="flex items-center justify-between pt-2 text-sm">
                <Link to="/login" className="font-semibold text-forest">
                  Customer Sign In
                </Link>
                <a href={`tel:${companySettings.phone}`} className="flex items-center gap-1.5 text-charcoal-secondary font-medium">
                  <Phone className="w-3.5 h-3.5" />
                  <span>{companySettings.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
