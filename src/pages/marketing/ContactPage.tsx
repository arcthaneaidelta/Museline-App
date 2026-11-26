import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Phone, Mail, MapPin, Clock, CheckCircle2, ArrowRight } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { companySettings, addToast } = useStore();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Question',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setSubmitted(true);
    addToast({
      type: 'success',
      title: 'Message Received',
      message: 'Thank you for reaching out. We will get back to you promptly.'
    });
  };

  return (
    <div className="pt-28 pb-20 bg-porcelain min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-2xl mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-forest">
            Direct Communication
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-charcoal">
            Get in touch with <br />
            <span className="italic font-normal">our California team.</span>
          </h1>
          <p className="text-base text-charcoal-secondary leading-relaxed">
            Have questions about an upcoming repair, maintenance plans, or specialized architectural carpentry? We are here to assist.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Details Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-brand-xl p-8 border border-stone-light shadow-card space-y-6">
              <h3 className="font-serif text-2xl font-bold text-charcoal">
                Office Information
              </h3>

              <div className="space-y-4 text-sm text-charcoal">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-forest flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">California Headquarters</div>
                    <div className="text-xs text-charcoal-secondary">{companySettings.address}</div>
                    <div className="text-xs text-charcoal-secondary">{companySettings.city}, {companySettings.state} {companySettings.zipCode}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-forest flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">Dispatch & Scheduling</div>
                    <div className="text-xs text-charcoal-secondary">{companySettings.phone}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-forest flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">Customer Care Email</div>
                    <div className="text-xs text-charcoal-secondary">{companySettings.email}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-forest flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">Operating Hours</div>
                    <div className="text-xs text-charcoal-secondary">{companySettings.businessHours}</div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-light">
                <div className="text-xs font-bold text-charcoal mb-2">Regional Coverage:</div>
                <div className="flex flex-wrap gap-1.5">
                  {companySettings.serviceAreas.map((area, i) => (
                    <span key={i} className="text-[11px] px-2 py-0.5 rounded bg-porcelain border border-stone-light text-charcoal-secondary">
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-brand-xl p-8 border border-stone-light shadow-card">
              {submitted ? (
                <div className="text-center py-12 space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-status-success mx-auto" />
                  <h3 className="font-serif text-2xl font-bold text-charcoal">
                    Thank You, {formData.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-secondary max-w-md mx-auto">
                    Your inquiry has been received. Our dispatch team will follow up via {formData.email} or phone within 1 business day.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', phone: '', subject: 'General Question', message: '' }); }}
                    className="mt-4 text-xs font-bold text-forest underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-serif text-2xl font-bold text-charcoal mb-4">
                    Send Us an Inquiry
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-charcoal mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Alex Mercer"
                        className="w-full text-xs p-2.5 rounded-brand border border-stone-light focus:outline-none focus:border-forest"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-charcoal mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@example.com"
                        className="w-full text-xs p-2.5 rounded-brand border border-stone-light focus:outline-none focus:border-forest"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-charcoal mb-1">Phone Number</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="(415) 555-0100"
                        className="w-full text-xs p-2.5 rounded-brand border border-stone-light focus:outline-none focus:border-forest"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-charcoal mb-1">Subject</label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full text-xs p-2.5 rounded-brand border border-stone-light bg-white focus:outline-none focus:border-forest"
                      >
                        <option value="General Question">General Question</option>
                        <option value="Booking Inquiry">Booking Inquiry</option>
                        <option value="Maintenance Plans">Maintenance Plans</option>
                        <option value="Custom Project">Custom Project Consultation</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-charcoal mb-1">Project Details or Message</label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe what you need help with around your property..."
                      className="w-full text-xs p-2.5 rounded-brand border border-stone-light focus:outline-none focus:border-forest"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-brand text-xs font-bold bg-forest text-porcelain hover:bg-forest-hover transition-colors shadow-sm flex items-center justify-center gap-2"
                  >
                    <span>Send Inquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
