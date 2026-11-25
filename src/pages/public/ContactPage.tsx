import React, { useState } from 'react';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';
import { Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Membership Inquiry',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F7F5EF] min-h-screen text-[#30332E] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#747E68]">
            Get In Touch
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-light text-[#243B32] leading-tight">
            We'd love to hear from you.
          </h1>
          <p className="text-sm sm:text-base text-[#747E68] max-w-xl mx-auto">
            Whether you are curious about membership, interested in joining as an independent practitioner, or have an inquiry, our team is here.
          </p>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-white p-8 rounded-2xl border border-[#EFECE3] space-y-6">
                <h2 className="font-serif text-2xl font-normal text-[#243B32]">
                  No Empty Cup Concierge
                </h2>
                <div className="space-y-4 text-xs sm:text-sm text-[#747E68]">
                  <div className="flex items-start space-x-3">
                    <Mail className="w-4 h-4 text-[#C8A995] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-[#243B32]">Email Enquiries</p>
                      <p>hello@noemptycup.co.uk</p>
                      <p className="text-[10px] text-[#A6B19E]">(Illustrative demo email)</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <MapPin className="w-4 h-4 text-[#C8A995] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-[#243B32]">Headquarters</p>
                      <p>Marylebone &bull; London, W1U</p>
                      <p>United Kingdom</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Phone className="w-4 h-4 text-[#C8A995] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-[#243B32]">Membership Support</p>
                      <p>Mon - Fri &bull; 09:00 - 18:00 GMT</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-[#EFECE3]/60 rounded-2xl border border-[#EFECE3] space-y-2">
                <h3 className="font-serif text-lg font-medium text-[#243B32]">
                  Are you an Independent Practitioner?
                </h3>
                <p className="text-xs text-[#747E68] leading-relaxed">
                  We are continually expanding our UK partner network with exceptional holistic therapists. Reach out to discuss joining our verified ecosystem.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#EFECE3] shadow-sm">
                {submitted ? (
                  <div className="py-12 text-center space-y-4 animate-in fade-in duration-300">
                    <CheckCircle2 className="w-12 h-12 text-[#243B32] mx-auto" />
                    <h2 className="font-serif text-3xl font-light text-[#243B32]">
                      Thank you for reaching out.
                    </h2>
                    <p className="text-sm text-[#747E68] max-w-sm mx-auto leading-relaxed">
                      We have received your demonstration inquiry and will respond thoughtfully.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 bg-[#243B32] text-white rounded-full text-xs uppercase tracking-wider font-medium"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#747E68] mb-2">
                        Your Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Sarah Mitchell"
                        className="w-full px-4 py-3 bg-[#F7F5EF] rounded-xl text-xs sm:text-sm text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#747E68] mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="sarah@example.com"
                        className="w-full px-4 py-3 bg-[#F7F5EF] rounded-xl text-xs sm:text-sm text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#747E68] mb-2">
                        Inquiry Subject
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F7F5EF] rounded-xl text-xs sm:text-sm text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
                      >
                        <option value="Membership Inquiry">Membership Inquiry</option>
                        <option value="Practitioner Application">Practitioner Application</option>
                        <option value="Press & Media">Press &amp; Media</option>
                        <option value="General Inquiry">General Inquiry</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#747E68] mb-2">
                        Message
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="How can we help make space for your wellbeing?"
                        className="w-full px-4 py-3 bg-[#F7F5EF] rounded-xl text-xs sm:text-sm text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-[#243B32] hover:bg-[#30332E] text-white rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-md flex items-center justify-center space-x-2"
                    >
                      <span>Send Demonstration Message</span>
                      <Send className="w-3.5 h-3.5 text-[#D9C9A9]" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
