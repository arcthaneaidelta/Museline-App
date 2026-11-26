import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../common/BrandLogo';
import { useStore } from '../../store/useStore';
import { 
  ArrowRight, 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  ShieldCheck, 
  Clock 
} from 'lucide-react';

export const PublicFooter: React.FC = () => {
  const { companySettings, addToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubscribed(true);
    addToast({
      type: 'success',
      title: 'Subscribed!',
      message: 'Thank you for subscribing to California home care tips.'
    });
  };

  return (
    <footer className="bg-forest-dark text-stone-light pt-16 pb-12 border-t border-forest">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-forest-light/20">
          
          {/* Brand & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo variant="light" size="lg" showTagline={true} />
            <p className="text-sm text-sand/80 max-w-sm leading-relaxed mt-3">
              Good homes deserve honest care. From everyday punch-list repairs to proactive seasonal maintenance, Honest Victor keeps California properties functioning beautifully.
            </p>

            <div className="pt-2 flex flex-col gap-2 text-xs text-sand/70">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sage" />
                <span>Licensed California Home Services Team</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-sage" />
                <span>{companySettings.businessHours}</span>
              </div>
            </div>
          </div>

          {/* Column: Company */}
          <div className="space-y-3">
            <h4 className="font-serif text-base font-bold text-porcelain tracking-wide">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-porcelain transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-porcelain transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/maintenance-plans" className="hover:text-porcelain transition-colors">
                  Maintenance Plans
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-porcelain transition-colors">
                  Service Areas & Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column: Customer Support */}
          <div className="space-y-3">
            <h4 className="font-serif text-base font-bold text-porcelain tracking-wide">
              Customer Care
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/portal/book" className="hover:text-porcelain transition-colors font-medium text-sand">
                  Book a Service
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-porcelain transition-colors">
                  Customer Portal
                </Link>
              </li>
              <li>
                <Link to="/portal/estimates" className="hover:text-porcelain transition-colors">
                  Request Custom Estimate
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-porcelain transition-colors text-xs text-stone/60">
                  Business Operations (Admin)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column: Contact & Newsletter */}
          <div className="space-y-4">
            <h4 className="font-serif text-base font-bold text-porcelain tracking-wide">
              Stay Informed
            </h4>
            <p className="text-xs text-sand/80 leading-relaxed">
              Home care tips and seasonal California maintenance reminders, delivered occasionally.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 text-xs text-sage bg-forest/40 p-2.5 rounded-brand border border-forest">
                <CheckCircle2 className="w-4 h-4 text-status-success" />
                <span>You are subscribed. Thank you!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full bg-forest-hover/80 text-porcelain text-xs px-3.5 py-2.5 rounded-brand border border-forest-light/30 placeholder-sand/50 focus:outline-none focus:border-sand"
                  />
                  <button
                    type="submit"
                    className="absolute right-1 top-1 bottom-1 px-3 bg-sand text-forest rounded font-bold text-xs hover:bg-white transition-colors"
                  >
                    Join
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-1.5 text-xs text-sand/70 pt-2">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-sage" />
                <span>{companySettings.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-sage" />
                <span>{companySettings.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-sage" />
                <span>{companySettings.city}, {companySettings.state}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-sand/60 gap-4">
          <p>© 2026 Honest Victor Inc. All rights reserved. Target market: California, USA.</p>
          <div className="flex items-center gap-6">
            <span className="text-[11px] bg-forest/40 px-2 py-0.5 rounded text-sand/80">
              Frontend Interactive Demonstration
            </span>
            <Link to="/login" className="hover:text-porcelain transition-colors">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
