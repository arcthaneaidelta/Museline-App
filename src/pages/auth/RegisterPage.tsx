import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { BrandLogo } from '../../components/common/BrandLogo';
import { Lock, Mail, User, Phone, ArrowRight } from 'lucide-react';

export const RegisterPage: React.FC = () => {
  const { setRole, addToast } = useStore();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    agree: true
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      addToast({
        type: 'error',
        title: 'Passwords Mismatch',
        message: 'Please ensure both password fields match.'
      });
      return;
    }

    setRole('customer');
    addToast({
      type: 'success',
      title: 'Registration Successful!',
      message: `Welcome to Honest Victor, ${formData.firstName}.`
    });
    navigate('/portal');
  };

  return (
    <div className="min-h-screen pt-24 pb-16 flex items-center justify-center bg-porcelain px-4 sm:px-6">
      <div className="w-full max-w-lg space-y-6">
        
        <div className="text-center space-y-2">
          <BrandLogo variant="dark" size="lg" className="justify-center" />
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
            Register Your Property
          </h2>
          <p className="text-xs sm:text-sm text-charcoal-secondary">
            Join hundreds of California homeowners enjoying transparent, on-demand maintenance.
          </p>
        </div>

        <div className="bg-white rounded-brand-xl p-8 border border-stone-light shadow-card">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-charcoal mb-1">First Name *</label>
                <input
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  placeholder="Alex"
                  className="w-full p-2.5 text-xs rounded-brand border border-stone-light focus:outline-none focus:border-forest"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-charcoal mb-1">Last Name *</label>
                <input
                  type="text"
                  required
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  placeholder="Mercer"
                  className="w-full p-2.5 text-xs rounded-brand border border-stone-light focus:outline-none focus:border-forest"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">Email Address *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="alex.mercer@gmail.com"
                className="w-full p-2.5 text-xs rounded-brand border border-stone-light focus:outline-none focus:border-forest"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">Phone Number *</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="(408) 555-0142"
                className="w-full p-2.5 text-xs rounded-brand border border-stone-light focus:outline-none focus:border-forest"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-charcoal mb-1">Password *</label>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full p-2.5 text-xs rounded-brand border border-stone-light focus:outline-none focus:border-forest"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-charcoal mb-1">Confirm Password *</label>
                <input
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full p-2.5 text-xs rounded-brand border border-stone-light focus:outline-none focus:border-forest"
                />
              </div>
            </div>

            <div className="flex items-center pt-2">
              <input
                id="agree"
                type="checkbox"
                required
                checked={formData.agree}
                onChange={(e) => setFormData({ ...formData, agree: e.target.checked })}
                className="w-4 h-4 text-forest rounded border-stone-light focus:ring-forest"
              />
              <label htmlFor="agree" className="ml-2 text-xs text-charcoal-secondary">
                I agree to the Terms of Service and California property care standards.
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-brand text-xs font-bold bg-forest text-porcelain hover:bg-forest-hover transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <span>Create Account</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-charcoal-secondary">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-forest underline">
            Sign In here
          </Link>
        </p>
      </div>
    </div>
  );
};
