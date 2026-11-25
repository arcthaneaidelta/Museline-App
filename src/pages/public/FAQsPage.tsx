import React, { useState } from 'react';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';
import { ChevronDown, HelpCircle, Mail } from 'lucide-react';

export const FAQsPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqCategories = [
    {
      category: 'Membership & Enrolment',
      items: [
        {
          q: 'What does the £45/month membership include?',
          a: 'No Empty Cup membership grants privileged booking access to our verified independent wellness provider directory across the UK. It includes our real-time calendar discovery engine, personal appointment portal, reminder notifications, and members-only health journal features.',
        },
        {
          q: 'Is there a minimum contract duration?',
          a: 'No. Memberships are billed monthly and can be cancelled at any time directly through your Member Portal with zero exit fees or notice penalties.',
        },
        {
          q: 'How does membership renewal work?',
          a: 'Your membership automatically renews on the same calendar day each month. You will receive an automated invoice receipt via email for each successful charge.',
        },
      ],
    },
    {
      category: 'Appointments & Independent Providers',
      items: [
        {
          q: 'Who are the wellness practitioners in the network?',
          a: 'Our network comprises strictly vetted independent specialists in holistic health, trauma-informed movement, lymphatic drainage, herbalism, and sound therapy. Each practitioner manages their own private sanctuary or studio.',
        },
        {
          q: 'Are treatment fees included in the membership?',
          a: 'No. Treatment fees cover the dedicated time, clinical mastery, and organic materials of independent practitioners. Fees are set transparently by each provider and paid upon session confirmation.',
        },
        {
          q: 'What is the appointment cancellation policy?',
          a: 'Appointments can be cancelled or rescheduled directly through your portal up to 24 hours prior to your scheduled time without penalty. The reserved calendar slot will be released back into the practitioner\'s availability.',
        },
      ],
    },
    {
      category: 'Billing & Technical Questions',
      items: [
        {
          q: 'What happens if a monthly subscription payment fails?',
          a: 'If a payment fails (e.g. card expiration or insufficient funds), your membership status transitions to Past Due. Existing booked sessions remain intact, but new appointment reservations will be temporarily held until your payment is resolved.',
        },
        {
          q: 'Is my payment information secure?',
          a: 'In the live production ecosystem, all payments and credit card details are tokenized and processed securely through Stripe Billing (PCI-DSS Level 1 compliant). No Empty Cup never stores raw card credentials.',
        },
      ],
    },
  ];

  return (
    <div className="bg-[#F7F5EF] min-h-screen text-[#30332E] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#747E68]">
            Frequently Asked Questions
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-light text-[#243B32] leading-tight">
            Everything you need to know.
          </h1>
          <p className="text-sm sm:text-base text-[#747E68] max-w-xl mx-auto">
            Clear answers regarding membership, our independent practitioner network, and our appointment booking process.
          </p>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {faqCategories.map((group, groupIdx) => (
            <div key={groupIdx} className="space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl font-normal text-[#243B32] border-b border-[#EFECE3] pb-2">
                {group.category}
              </h2>
              <div className="space-y-3">
                {group.items.map((item, itemIdx) => {
                  const globalIdx = groupIdx * 10 + itemIdx;
                  const isOpen = openIndex === globalIdx;

                  return (
                    <div
                      key={itemIdx}
                      className="bg-white rounded-xl border border-[#EFECE3] overflow-hidden transition-all"
                    >
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : globalIdx)}
                        className="w-full p-5 text-left flex items-center justify-between text-[#243B32] focus:outline-none"
                      >
                        <span className="font-serif text-base sm:text-lg font-normal">
                          {item.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#747E68] transition-transform duration-200 shrink-0 ${
                            isOpen ? 'rotate-180 text-[#243B32]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 text-xs sm:text-sm text-[#747E68] leading-relaxed border-t border-[#EFECE3] pt-3 animate-in fade-in duration-150">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Need more help */}
          <div className="p-8 bg-white rounded-2xl border border-[#EFECE3] text-center space-y-3">
            <Mail className="w-6 h-6 text-[#C8A995] mx-auto" />
            <h3 className="font-serif text-xl font-normal text-[#243B32]">
              Have a question not answered here?
            </h3>
            <p className="text-xs text-[#747E68]">
              Our concierge team is available to assist you.
            </p>
            <p className="text-sm font-medium text-[#243B32]">
              hello@noemptycup.co.uk
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
