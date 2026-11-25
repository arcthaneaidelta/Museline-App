import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDemo } from '../../context/DemoContext';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';
import confetti from 'canvas-confetti';
import {
  Check,
  CreditCard,
  ShieldCheck,
  Lock,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  Sparkles,
  Calendar,
  CheckCircle2,
} from 'lucide-react';

export const JoinPage: React.FC = () => {
  const { config, registerNewMember, setRole } = useDemo();
  const navigate = useNavigate();

  const [step, setStep] = useState<number>(1);
  const [paymentFailedError, setPaymentFailedError] = useState<string | null>(null);
  const [createdMemberId, setCreatedMemberId] = useState<string>('');

  // Step 1: Personal Details
  const [personalDetails, setPersonalDetails] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  });

  // Step 2: Account Details
  const [accountDetails, setAccountDetails] = useState({
    password: '',
    confirmPassword: '',
  });

  // Step 3: Terms
  const [termsAccepted, setTermsAccepted] = useState(false);

  // Step 4: Card Simulation
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '4242 •••• •••• 4242',
    expiry: '08/28',
    cvv: '842',
    nameOnCard: '',
  });

  // Step 1 Next
  const handleStep1Next = (e: React.FormEvent) => {
    e.preventDefault();
    if (!personalDetails.firstName || !personalDetails.lastName || !personalDetails.email) {
      alert('Please fill out all required fields.');
      return;
    }
    setCardDetails((prev) => ({
      ...prev,
      nameOnCard: `${personalDetails.firstName} ${personalDetails.lastName}`,
    }));
    setStep(2);
  };

  // Step 2 Next
  const handleStep2Next = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountDetails.password) {
      alert('Please enter a password.');
      return;
    }
    if (accountDetails.password !== accountDetails.confirmPassword) {
      alert('Passwords do not match.');
      return;
    }
    setStep(3);
  };

  // Step 3 Next
  const handleStep3Next = () => {
    if (!termsAccepted) {
      alert('Please accept the membership terms to continue.');
      return;
    }
    setStep(4);
  };

  // Step 4: Actions
  const handleSimulateSuccess = () => {
    setPaymentFailedError(null);
    // Create new member in shared demo state
    const newMember = registerNewMember({
      firstName: personalDetails.firstName,
      lastName: personalDetails.lastName,
      email: personalDetails.email,
      phone: personalDetails.phone || '+44 7700 900555',
    });

    setCreatedMemberId(newMember.id);
    setRole('MEMBER');
    setStep(5);

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#243B32', '#C8A995', '#D9C9A9', '#A6B19E'],
      });
    } catch {
      // fallback
    }
  };

  const handleSimulateFailure = () => {
    setPaymentFailedError(
      'Simulated Payment Failed: Card declined (insufficient demonstration funds). You can retry or switch payment methods.'
    );
  };

  return (
    <div className="bg-[#F7F5EF] min-h-screen text-[#30332E] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-24">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Progress Indicator */}
          {step <= 4 && (
            <div className="mb-10">
              <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#747E68] mb-2">
                <span>Personal</span>
                <span>Security</span>
                <span>Review</span>
                <span>Payment</span>
              </div>
              <div className="w-full h-1.5 bg-[#EFECE3] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#243B32] transition-all duration-300 rounded-full"
                  style={{ width: `${(step / 4) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* Form Card Surface */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#EFECE3] shadow-md">
            {/* Step 1: Personal Details */}
            {step === 1 && (
              <form onSubmit={handleStep1Next} className="space-y-6">
                <div className="space-y-1">
                  <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
                    Step 1 of 4
                  </span>
                  <h1 className="font-serif text-3xl font-light text-[#243B32]">
                    Personal Information
                  </h1>
                  <p className="text-xs text-[#747E68]">
                    Begin your journey into No Empty Cup.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#747E68] mb-1.5">
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah"
                      value={personalDetails.firstName}
                      onChange={(e) =>
                        setPersonalDetails({ ...personalDetails, firstName: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#F7F5EF] rounded-xl text-xs sm:text-sm text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#747E68] mb-1.5">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Mitchell"
                      value={personalDetails.lastName}
                      onChange={(e) =>
                        setPersonalDetails({ ...personalDetails, lastName: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#F7F5EF] rounded-xl text-xs sm:text-sm text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#747E68] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="sarah@example.com"
                    value={personalDetails.email}
                    onChange={(e) =>
                      setPersonalDetails({ ...personalDetails, email: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-[#F7F5EF] rounded-xl text-xs sm:text-sm text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#747E68] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+44 7700 900142"
                    value={personalDetails.phone}
                    onChange={(e) =>
                      setPersonalDetails({ ...personalDetails, phone: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-[#F7F5EF] rounded-xl text-xs sm:text-sm text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
                  />
                  <p className="text-[11px] text-[#A6B19E] mt-1">
                    Used for appointment reminder SMS notifications.
                  </p>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#243B32] hover:bg-[#30332E] text-white rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-md flex items-center justify-center space-x-2"
                  >
                    <span>Continue to Security</span>
                    <ArrowRight className="w-4 h-4 text-[#D9C9A9]" />
                  </button>
                </div>
              </form>
            )}

            {/* Step 2: Account Security */}
            {step === 2 && (
              <form onSubmit={handleStep2Next} className="space-y-6">
                <div className="space-y-1">
                  <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
                    Step 2 of 4
                  </span>
                  <h1 className="font-serif text-3xl font-light text-[#243B32]">
                    Secure Your Account
                  </h1>
                  <p className="text-xs text-[#747E68]">
                    Create a passcode for your member portal access.
                  </p>
                </div>

                <div className="p-3 bg-[#F7F5EF] rounded-xl border border-[#EFECE3] text-xs text-[#747E68] flex items-start space-x-2">
                  <Lock className="w-4 h-4 text-[#243B32] shrink-0 mt-0.5" />
                  <span>
                    Note: This is an interactive frontend demonstration. Do not enter real sensitive credentials.
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#747E68] mb-1.5">
                    Create Password *
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••••••"
                    value={accountDetails.password}
                    onChange={(e) =>
                      setAccountDetails({ ...accountDetails, password: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-[#F7F5EF] rounded-xl text-xs sm:text-sm text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#747E68] mb-1.5">
                    Confirm Password *
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••••••"
                    value={accountDetails.confirmPassword}
                    onChange={(e) =>
                      setAccountDetails({ ...accountDetails, confirmPassword: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-[#F7F5EF] rounded-xl text-xs sm:text-sm text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
                  />
                </div>

                <div className="pt-4 flex items-center space-x-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-6 py-4 border border-[#EFECE3] hover:bg-[#F7F5EF] text-[#747E68] rounded-full text-xs uppercase tracking-wider font-semibold transition-all"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-4 bg-[#243B32] hover:bg-[#30332E] text-white rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-md flex items-center justify-center space-x-2"
                  >
                    <span>Continue to Review</span>
                    <ArrowRight className="w-4 h-4 text-[#D9C9A9]" />
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: Membership Review */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
                    Step 3 of 4
                  </span>
                  <h1 className="font-serif text-3xl font-light text-[#243B32]">
                    Review Your Membership
                  </h1>
                  <p className="text-xs text-[#747E68]">
                    Verify membership details and recurring billing terms.
                  </p>
                </div>

                <div className="p-6 bg-[#F7F5EF] rounded-2xl border border-[#D9C9A9] space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#EFECE3]">
                    <div>
                      <p className="font-serif text-xl font-normal text-[#243B32]">
                        NEC Core Membership
                      </p>
                      <p className="text-xs text-[#747E68]">Monthly recurring subscription</p>
                    </div>
                    <div className="text-right">
                      <p className="font-serif text-2xl font-medium text-[#243B32]">
                        {config.currency}{config.membershipMonthlyPrice}
                      </p>
                      <p className="text-[10px] text-[#747E68]">per month</p>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs text-[#747E68]">
                    <div className="flex justify-between">
                      <span>Subscriber:</span>
                      <span className="font-medium text-[#30332E]">
                        {personalDetails.firstName} {personalDetails.lastName}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Email:</span>
                      <span className="font-medium text-[#30332E]">{personalDetails.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Renewal Cycle:</span>
                      <span className="font-medium text-[#30332E]">Billed monthly until cancelled</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Booking Access:</span>
                      <span className="font-medium text-emerald-800">
                        Immediate eligibility upon confirmation
                      </span>
                    </div>
                  </div>
                </div>

                {/* Terms Acceptance */}
                <div className="pt-2">
                  <label className="flex items-start space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                      className="mt-1 w-4 h-4 text-[#243B32] border-[#EFECE3] rounded focus:ring-0"
                    />
                    <span className="text-xs text-[#747E68] leading-relaxed">
                      I agree to the monthly recurring billing of {config.currency}{config.membershipMonthlyPrice}/month and confirm my acceptance of the No Empty Cup membership terms and privacy notice. I understand I can cancel anytime from my portal.
                    </span>
                  </label>
                </div>

                <div className="pt-4 flex items-center space-x-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-6 py-4 border border-[#EFECE3] hover:bg-[#F7F5EF] text-[#747E68] rounded-full text-xs uppercase tracking-wider font-semibold transition-all"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleStep3Next}
                    className="flex-1 py-4 bg-[#243B32] hover:bg-[#30332E] text-white rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-md flex items-center justify-center space-x-2"
                  >
                    <span>Proceed to Simulated Checkout</span>
                    <ArrowRight className="w-4 h-4 text-[#D9C9A9]" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Payment Simulation */}
            {step === 4 && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
                    Step 4 of 4
                  </span>
                  <h1 className="font-serif text-3xl font-light text-[#243B32]">
                    Simulated Payment
                  </h1>
                  <p className="text-xs text-[#747E68]">
                    Demonstration checkout interface representing Stripe Billing integration.
                  </p>
                </div>

                {/* Payment Failure Warning if triggered */}
                {paymentFailedError && (
                  <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-start space-x-3 text-xs text-rose-900 animate-in fade-in duration-200">
                    <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Transaction Declined</p>
                      <p className="mt-0.5 leading-relaxed">{paymentFailedError}</p>
                    </div>
                  </div>
                )}

                {/* Simulated Card Interface */}
                <div className="p-6 bg-[#243B32] text-white rounded-2xl shadow-lg space-y-5">
                  <div className="flex items-center justify-between text-xs text-[#A6B19E]">
                    <span className="uppercase tracking-widest">Simulated Card</span>
                    <span className="font-serif italic text-white text-base">No Empty Cup</span>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-[#A6B19E]">
                      Card Number (Simulated)
                    </label>
                    <input
                      type="text"
                      readOnly
                      value={cardDetails.cardNumber}
                      className="w-full bg-white/10 px-3 py-2 rounded-lg text-sm text-white font-mono border border-white/20 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="text-[10px] uppercase font-bold tracking-wider text-[#A6B19E]">
                        Expiry
                      </label>
                      <input
                        type="text"
                        readOnly
                        value={cardDetails.expiry}
                        className="w-full bg-white/10 px-3 py-2 rounded-lg text-sm text-white font-mono border border-white/20 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold tracking-wider text-[#A6B19E]">
                        CVC
                      </label>
                      <input
                        type="text"
                        readOnly
                        value={cardDetails.cvv}
                        className="w-full bg-white/10 px-3 py-2 rounded-lg text-sm text-white font-mono border border-white/20 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-[#EFECE3] rounded-xl text-[11px] text-[#747E68] text-center">
                  All card inputs are dummy-only and never submitted to real processors.
                </div>

                {/* Three Demo Actions */}
                <div className="space-y-3 pt-2">
                  <button
                    type="button"
                    onClick={handleSimulateSuccess}
                    className="w-full py-4 bg-[#243B32] hover:bg-[#30332E] text-white rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-md flex items-center justify-center space-x-2"
                  >
                    <span>Simulate Successful Payment (£{config.membershipMonthlyPrice})</span>
                    <CheckCircle2 className="w-4 h-4 text-[#D9C9A9]" />
                  </button>

                  <button
                    type="button"
                    onClick={handleSimulateFailure}
                    className="w-full py-3 bg-white hover:bg-rose-50 text-rose-700 hover:text-rose-800 border border-rose-200 rounded-full text-xs uppercase tracking-wider font-semibold transition-all flex items-center justify-center space-x-2"
                  >
                    <span>Simulate Failed Payment</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="w-full py-2.5 text-xs text-[#747E68] hover:text-[#30332E] font-medium transition-colors"
                  >
                    Cancel Checkout
                  </button>
                </div>
              </div>
            )}

            {/* Step 5: Registration Success */}
            {step === 5 && (
              <div className="text-center py-6 space-y-6 animate-in fade-in zoom-in-95 duration-400">
                <div className="w-16 h-16 rounded-full bg-[#E8DCD5] text-[#243B32] flex items-center justify-center mx-auto shadow-inner">
                  <Sparkles className="w-8 h-8 text-[#243B32]" />
                </div>

                <div className="space-y-2">
                  <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
                    Welcome to the Community
                  </span>
                  <h1 className="font-serif text-3xl sm:text-4xl font-light text-[#243B32]">
                    There's room for you here.
                  </h1>
                  <p className="text-sm text-[#747E68] max-w-md mx-auto leading-relaxed">
                    Welcome to No Empty Cup. Your membership journey starts now. Your membership status has been set to <strong className="text-emerald-800">ACTIVE</strong>.
                  </p>
                </div>

                <div className="p-4 bg-[#F7F5EF] rounded-xl border border-[#EFECE3] inline-block text-left text-xs space-y-1">
                  <p className="text-[#747E68]">Demonstration Member ID:</p>
                  <p className="font-mono text-base font-bold text-[#243B32]">
                    {createdMemberId || 'MEM-8064'}
                  </p>
                  <p className="text-[11px] text-emerald-800 font-medium">
                    &bull; Booking privileges immediately enabled
                  </p>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => navigate('/member')}
                    className="px-8 py-4 bg-[#243B32] hover:bg-[#30332E] text-white rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-md inline-flex items-center space-x-2"
                  >
                    <span>Enter My Membership</span>
                    <ArrowRight className="w-4 h-4 text-[#D9C9A9]" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
