import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#243B32] text-[#EFECE3] pt-16 pb-12 border-t border-[#30332E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-12 border-b border-[#30332E]/80">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block">
              <span className="font-serif text-2xl tracking-[0.2em] font-medium text-[#F7F5EF]">
                NO EMPTY CUP
              </span>
            </Link>
            <p className="text-[#A6B19E] text-sm leading-relaxed max-w-sm">
              Making space for women's wellbeing, one experience at a time. A curated network of verified independent practitioners across the UK.
            </p>
            <div className="pt-2 text-xs text-[#A6B19E]/80 space-y-1">
              <p>Email: <span className="text-[#EFECE3]">hello@noemptycup.co.uk</span> (Demonstration address only)</p>
              <p>Locations: London &bull; Bath &bull; Edinburgh &bull; Cambridge</p>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9C9A9] mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[#A6B19E]">
              <li>
                <Link to="/philosophy" className="hover:text-[#F7F5EF] transition-colors">
                  Our Philosophy
                </Link>
              </li>
              <li>
                <Link to="/membership" className="hover:text-[#F7F5EF] transition-colors">
                  Membership
                </Link>
              </li>
              <li>
                <Link to="/providers" className="hover:text-[#F7F5EF] transition-colors">
                  Discover Providers
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-[#F7F5EF] transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F7F5EF] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Membership Portal */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9C9A9] mb-4">
              Membership
            </h4>
            <ul className="space-y-2.5 text-sm text-[#A6B19E]">
              <li>
                <Link to="/join" className="hover:text-[#F7F5EF] transition-colors">
                  Join NEC
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#F7F5EF] transition-colors">
                  Member Login
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:text-[#F7F5EF] transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/member" className="hover:text-[#F7F5EF] transition-colors">
                  Member Portal (Demo)
                </Link>
              </li>
              <li>
                <Link to="/provider" className="hover:text-[#F7F5EF] transition-colors">
                  Provider Portal (Demo)
                </Link>
              </li>
            </ul>
          </div>

          {/* Demonstration Notice */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9C9A9] mb-4">
              Prototype Notice
            </h4>
            <p className="text-xs text-[#A6B19E] leading-relaxed">
              This interactive demonstration illustrates the proposed digital platform architecture for No Empty Cup UK (Target launch: January 2027). All provider data, member records, and card simulations are fictional.
            </p>
            <div className="mt-4 flex space-x-3 text-xs text-[#EFECE3]">
              <span className="hover:text-[#D9C9A9] cursor-pointer">Instagram</span>
              <span>&bull;</span>
              <span className="hover:text-[#D9C9A9] cursor-pointer">Facebook</span>
              <span>&bull;</span>
              <span className="hover:text-[#D9C9A9] cursor-pointer">LinkedIn</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#A6B19E]/70 space-y-4 sm:space-y-0">
          <p>&copy; {new Date().getFullYear()} No Empty Cup Ltd. All rights reserved.</p>
          <div className="flex space-x-6">
            <span className="hover:text-[#EFECE3] cursor-pointer">Privacy Policy</span>
            <span className="hover:text-[#EFECE3] cursor-pointer">Terms & Conditions</span>
            <span className="hover:text-[#EFECE3] cursor-pointer">Cookie Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
