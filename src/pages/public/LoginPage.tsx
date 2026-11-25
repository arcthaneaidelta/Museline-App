import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDemo } from '../../context/DemoContext';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';
import { User, Sparkles, ShieldCheck, ArrowRight, Lock } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { setRole, currentMember, currentProvider, showToast } = useDemo();
  const navigate = useNavigate();
  const [email, setEmail] = useState('sarah@example.com');
  const [password, setPassword] = useState('••••••••••••');

  const handlePersonaLogin = (targetRole: 'MEMBER' | 'PROVIDER' | 'ADMIN') => {
    setRole(targetRole);
    if (targetRole === 'MEMBER') navigate('/member');
    if (targetRole === 'PROVIDER') navigate('/provider');
    if (targetRole === 'ADMIN') navigate('/admin');
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes('admin')) {
      handlePersonaLogin('ADMIN');
    } else if (email.includes('olivia') || email.includes('provider')) {
      handlePersonaLogin('PROVIDER');
    } else {
      handlePersonaLogin('MEMBER');
    }
  };

  return (
    <div className="bg-[#F7F5EF] min-h-screen text-[#30332E] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-24 flex items-center justify-center">
        <div className="max-w-md w-full mx-auto px-4 sm:px-6">
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#EFECE3] shadow-lg space-y-8">
            <div className="text-center space-y-2">
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#747E68]">
                Sign In
              </span>
              <h1 className="font-serif text-3xl font-light text-[#243B32]">
                Access Your Portal
              </h1>
              <p className="text-xs text-[#747E68]">
                Select a demonstration persona below or sign in with your credentials.
              </p>
            </div>

            {/* Quick Demo Persona Switcher */}
            <div className="space-y-3">
              <p className="text-[10px] uppercase font-bold tracking-wider text-[#747E68]">
                Quick Demo Persona Logins:
              </p>

              <button
                type="button"
                onClick={() => handlePersonaLogin('MEMBER')}
                className="w-full p-3 bg-[#F7F5EF] hover:bg-[#EFECE3] border border-[#EFECE3] rounded-xl flex items-center justify-between text-left transition-all group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-[#243B32] text-white flex items-center justify-center">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#243B32]">
                      Sarah Mitchell (Member)
                    </p>
                    <p className="text-[10px] text-[#747E68]">Active Member &bull; Kensington</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#747E68] group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => handlePersonaLogin('PROVIDER')}
                className="w-full p-3 bg-[#F7F5EF] hover:bg-[#EFECE3] border border-[#EFECE3] rounded-xl flex items-center justify-between text-left transition-all group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-[#C8A995] text-white flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#243B32]">
                      Olivia Hart (Practitioner)
                    </p>
                    <p className="text-[10px] text-[#747E68]">Herbalist &bull; Marylebone Studio</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#747E68] group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => handlePersonaLogin('ADMIN')}
                className="w-full p-3 bg-[#F7F5EF] hover:bg-[#EFECE3] border border-[#EFECE3] rounded-xl flex items-center justify-between text-left transition-all group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-[#747E68] text-white flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#243B32]">
                      Platform Administrator
                    </p>
                    <p className="text-[10px] text-[#747E68]">Executive Management Suite</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#747E68] group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-[#EFECE3]"></div>
              <span className="flex-shrink mx-4 text-[10px] text-[#A6B19E] uppercase tracking-wider">
                Or Sign In With Email
              </span>
              <div className="flex-grow border-t border-[#EFECE3]"></div>
            </div>

            {/* Standard Form */}
            <form onSubmit={handleCustomSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#747E68] mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#F7F5EF] rounded-xl text-xs text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#747E68] mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#F7F5EF] rounded-xl text-xs text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#243B32] hover:bg-[#30332E] text-white rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-md"
              >
                Sign In
              </button>
            </form>

            <div className="text-center text-xs text-[#747E68]">
              Don't have a membership yet?{' '}
              <Link to="/join" className="text-[#243B32] font-semibold hover:underline">
                Join No Empty Cup
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
