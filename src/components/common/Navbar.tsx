import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDemo } from '../../context/DemoContext';
import { Menu, X, User, ShieldCheck, Sparkles, LogIn, ChevronRight } from 'lucide-react';

interface NavbarProps {
  isTransparentInitially?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ isTransparentInitially = false }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { role, setRole, currentMember, notifications } = useDemo();
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';
  const transparent = isTransparentInitially && isHome && !isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const unreadCount = notifications.filter((n) => !n.read && n.memberId === currentMember.id).length;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          transparent
            ? 'bg-transparent text-[#F7F5EF] py-5 border-b border-white/10'
            : 'bg-[#F7F5EF]/95 backdrop-blur-md text-[#30332E] py-4 border-b border-[#EFECE3] shadow-[0_2px_12px_rgba(36,59,50,0.04)]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Wordmark */}
          <Link
            to="/"
            className="flex flex-col group text-left focus:outline-none"
          >
            <span
              className={`font-serif text-xl sm:text-2xl tracking-[0.2em] font-medium transition-colors ${
                transparent ? 'text-[#F7F5EF] group-hover:text-white' : 'text-[#243B32] group-hover:text-[#747E68]'
              }`}
            >
              NO EMPTY CUP
            </span>
            <span
              className={`text-[9px] tracking-[0.25em] uppercase font-sans -mt-1 font-medium ${
                transparent ? 'text-[#F7F5EF]/70' : 'text-[#747E68]'
              }`}
            >
              London &bull; UK
            </span>
          </Link>

          {/* Desktop Center Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide">
            <Link
              to="/philosophy"
              className={`transition-colors hover:text-[#C8A995] ${
                location.pathname === '/philosophy' ? 'underline underline-offset-8 decoration-1 decoration-[#C8A995]' : ''
              } ${transparent ? 'text-[#F7F5EF]' : 'text-[#30332E]'}`}
            >
              Our Philosophy
            </Link>
            <Link
              to="/membership"
              className={`transition-colors hover:text-[#C8A995] ${
                location.pathname === '/membership' ? 'underline underline-offset-8 decoration-1 decoration-[#C8A995]' : ''
              } ${transparent ? 'text-[#F7F5EF]' : 'text-[#30332E]'}`}
            >
              Membership
            </Link>
            <Link
              to="/how-it-works"
              className={`transition-colors hover:text-[#C8A995] ${
                location.pathname === '/how-it-works' ? 'underline underline-offset-8 decoration-1 decoration-[#C8A995]' : ''
              } ${transparent ? 'text-[#F7F5EF]' : 'text-[#30332E]'}`}
            >
              How It Works
            </Link>
            <Link
              to="/providers"
              className={`transition-colors hover:text-[#C8A995] ${
                location.pathname.startsWith('/providers') ? 'underline underline-offset-8 decoration-1 decoration-[#C8A995]' : ''
              } ${transparent ? 'text-[#F7F5EF]' : 'text-[#30332E]'}`}
            >
              Discover Providers
            </Link>
          </nav>

          {/* Right Action Area */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Quick Portal Switcher Pills */}
            {role === 'MEMBER' && (
              <Link
                to="/member"
                className={`flex items-center space-x-2 text-xs font-medium px-3.5 py-1.5 rounded-full border transition-all ${
                  transparent
                    ? 'border-white/20 text-white bg-white/10 hover:bg-white/20'
                    : 'border-[#243B32]/20 text-[#243B32] bg-[#EFECE3] hover:bg-[#E8DCD5]'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>Sarah (Member)</span>
                {unreadCount > 0 && (
                  <span className="w-2 h-2 rounded-full bg-[#C8A995]" />
                )}
              </Link>
            )}

            {role === 'PROVIDER' && (
              <Link
                to="/provider"
                className="flex items-center space-x-2 text-xs font-medium px-3.5 py-1.5 rounded-full border border-[#243B32] text-[#243B32] bg-[#EFECE3] hover:bg-[#E8DCD5] transition-all"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Olivia (Provider)</span>
              </Link>
            )}

            {role === 'ADMIN' && (
              <Link
                to="/admin"
                className="flex items-center space-x-2 text-xs font-medium px-3.5 py-1.5 rounded-full border border-[#243B32] text-white bg-[#243B32] hover:bg-[#30332E] transition-all"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin Suite</span>
              </Link>
            )}

            <Link
              to="/login"
              className={`text-xs font-medium tracking-wider uppercase px-3 py-1.5 transition-colors ${
                transparent ? 'text-[#F7F5EF] hover:text-white' : 'text-[#30332E] hover:text-[#243B32]'
              }`}
            >
              Sign In
            </Link>

            <Link
              to="/join"
              className={`text-xs tracking-wider uppercase font-medium px-5 py-2.5 rounded-full transition-all duration-200 shadow-sm ${
                transparent
                  ? 'bg-[#F7F5EF] text-[#243B32] hover:bg-white hover:shadow-md'
                  : 'bg-[#243B32] text-[#F7F5EF] hover:bg-[#30332E] hover:shadow-md'
              }`}
            >
              Join NEC
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-3">
            <Link
              to="/join"
              className={`text-[11px] tracking-wider uppercase font-medium px-3.5 py-1.5 rounded-full transition-all ${
                transparent ? 'bg-[#F7F5EF] text-[#243B32]' : 'bg-[#243B32] text-[#F7F5EF]'
              }`}
            >
              Join
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 focus:outline-none ${
                transparent ? 'text-[#F7F5EF]' : 'text-[#243B32]'
              }`}
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#F7F5EF] flex flex-col justify-between p-6 overflow-y-auto animate-in fade-in duration-200">
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#EFECE3]">
              <Link to="/" onClick={() => setMobileMenuOpen(false)}>
                <span className="font-serif text-xl tracking-[0.2em] font-medium text-[#243B32]">
                  NO EMPTY CUP
                </span>
              </Link>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-[#30332E] hover:text-[#243B32]"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col space-y-5 mt-8 font-serif text-2xl text-[#243B32]">
              <Link
                to="/philosophy"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#747E68] transition-colors"
              >
                Our Philosophy
              </Link>
              <Link
                to="/membership"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#747E68] transition-colors"
              >
                Membership
              </Link>
              <Link
                to="/how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#747E68] transition-colors"
              >
                How It Works
              </Link>
              <Link
                to="/providers"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#747E68] transition-colors"
              >
                Discover Providers
              </Link>
              <Link
                to="/faqs"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#747E68] transition-colors text-xl font-sans"
              >
                FAQs
              </Link>
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#747E68] transition-colors text-xl font-sans"
              >
                Contact
              </Link>
            </nav>
          </div>

          <div className="pt-8 border-t border-[#EFECE3] space-y-3">
            <div className="grid grid-cols-2 gap-2 text-xs font-sans">
              <Link
                to="/member"
                onClick={() => {
                  setRole('MEMBER');
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 rounded-lg border border-[#EFECE3] text-center text-[#243B32] bg-[#EFECE3]"
              >
                Member Portal
              </Link>
              <Link
                to="/provider"
                onClick={() => {
                  setRole('PROVIDER');
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 rounded-lg border border-[#EFECE3] text-center text-[#243B32] bg-[#EFECE3]"
              >
                Provider Portal
              </Link>
              <Link
                to="/admin"
                onClick={() => {
                  setRole('ADMIN');
                  setMobileMenuOpen(false);
                }}
                className="col-span-2 p-2.5 rounded-lg border border-[#243B32] text-center text-white bg-[#243B32]"
              >
                Admin Suite
              </Link>
            </div>

            <Link
              to="/join"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full py-3.5 bg-[#243B32] text-[#F7F5EF] text-center text-sm tracking-wider uppercase font-medium rounded-full shadow-md"
            >
              Join No Empty Cup
            </Link>
          </div>
        </div>
      )}
    </>
  );
};
