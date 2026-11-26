import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { BrandLogo } from '../../components/common/BrandLogo';
import { Eye, EyeOff, Lock, Mail, ArrowRight, ShieldCheck, User } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { setRole, setActiveCustomerId, addToast } = useStore();
  const navigate = useNavigate();

  const [email, setEmail] = useState('alex.mercer@gmail.com');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setRole('customer');
      setActiveCustomerId('CUST-001');
      addToast({
        type: 'success',
        title: 'Welcome back, Alex',
        message: 'Signed in to your Honest Victor home portal.'
      });
      navigate('/portal');
    }, 450);
  };

  const handleQuickDemoCustomer = () => {
    setRole('customer');
    setActiveCustomerId('CUST-001');
    addToast({
      type: 'success',
      title: 'Demo Customer Mode',
      message: 'Signed in as Alex Mercer (San Jose, CA).'
    });
    navigate('/portal');
  };

  const handleQuickDemoAdmin = () => {
    setRole('admin');
    addToast({
      type: 'info',
      title: 'Demo Admin Mode',
      message: 'Signed in as Victor Vance (Operations Director).'
    });
    navigate('/admin');
  };

  return (
    <div className="min-h-screen pt-24 pb-16 flex items-center justify-center bg-porcelain px-4 sm:px-6">
      <div className="w-full max-w-md space-y-6">
        
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <BrandLogo variant="dark" size="lg" className="justify-center" />
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
            Welcome to Your Home Portal
          </h2>
          <p className="text-xs sm:text-sm text-charcoal-secondary">
            Sign in to track service requests, manage properties, and view maintenance history.
          </p>
        </div>

        {/* Login Form Card */}
        <div className="bg-white rounded-brand-xl p-8 border border-stone-light shadow-card space-y-5">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-charcoal-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 text-xs rounded-brand border border-stone-light focus:outline-none focus:border-forest"
                  placeholder="alex.mercer@gmail.com"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-charcoal">Password</label>
                <button
                  type="button"
                  onClick={() => setForgotModalOpen(true)}
                  className="text-[11px] text-forest font-semibold hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-charcoal-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-10 py-2.5 text-xs rounded-brand border border-stone-light focus:outline-none focus:border-forest"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-muted hover:text-charcoal"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center">
              <input
                id="remember-me"
                type="checkbox"
                defaultChecked
                className="w-4 h-4 text-forest rounded border-stone-light focus:ring-forest"
              />
              <label htmlFor="remember-me" className="ml-2 text-xs text-charcoal-secondary">
                Remember this device
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-brand text-xs font-bold bg-forest text-porcelain hover:bg-forest-hover transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <span>Signing in...</span>
              ) : (
                <>
                  <span>Sign In to Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Access Buttons */}
          <div className="pt-4 border-t border-stone-light space-y-2">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-charcoal-muted text-center">
              Explore Demo Accounts
            </span>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleQuickDemoCustomer}
                className="p-2.5 rounded-brand bg-ivory hover:bg-sage-light text-forest border border-stone-light text-xs font-bold text-center transition-colors flex items-center justify-center gap-1.5"
              >
                <User className="w-3.5 h-3.5" />
                <span>Alex (Customer)</span>
              </button>

              <button
                type="button"
                onClick={handleQuickDemoAdmin}
                className="p-2.5 rounded-brand bg-forest-light/20 hover:bg-forest text-forest hover:text-porcelain border border-forest/30 text-xs font-bold text-center transition-colors flex items-center justify-center gap-1.5"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Victor (Admin)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <p className="text-center text-xs text-charcoal-secondary">
          Don't have an account yet?{' '}
          <Link to="/register" className="font-bold text-forest underline">
            Register your home
          </Link>
        </p>
      </div>

      {/* Forgot Password Simulation Modal */}
      {forgotModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/60 backdrop-blur-sm">
          <div className="bg-white rounded-brand-xl p-6 max-w-sm w-full border border-stone-light shadow-modal space-y-4">
            <h3 className="font-serif text-xl font-bold text-charcoal">
              Reset Your Password
            </h3>
            {resetSent ? (
              <div className="space-y-3">
                <p className="text-xs text-charcoal-secondary">
                  A simulated password recovery link has been sent to <strong>{resetEmail || email}</strong>.
                </p>
                <button
                  onClick={() => { setForgotModalOpen(false); setResetSent(false); }}
                  className="w-full py-2 bg-forest text-porcelain text-xs font-bold rounded-brand"
                >
                  Return to Login
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-charcoal-secondary">
                  Enter your email address and we will dispatch a password reset link.
                </p>
                <input
                  type="email"
                  value={resetEmail || email}
                  onChange={(e) => setResetEmail(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-brand border border-stone-light"
                />
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => setForgotModalOpen(false)}
                    className="px-3 py-1.5 text-xs text-charcoal-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setResetSent(true)}
                    className="px-4 py-2 bg-forest text-porcelain text-xs font-bold rounded-brand"
                  >
                    Send Reset Link
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
