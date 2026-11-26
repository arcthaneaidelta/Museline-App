import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import confetti from 'canvas-confetti';
import { 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Home, 
  Upload, 
  X, 
  Plus, 
  ShieldCheck, 
  CreditCard,
  Building,
  Sparkles,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { ServiceItem } from '../../types';

export const PortalBookingFlow: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { 
    services, 
    properties, 
    activeCustomerId, 
    createBooking, 
    addProperty 
  } = useStore();

  const customerProperties = properties.filter((p) => p.customerId === activeCustomerId);
  const defaultProperty = customerProperties.find((p) => p.isDefault) || customerProperties[0];

  // URL query parameter pre-selection
  const serviceParam = searchParams.get('service');
  const initialService = services.find((s) => s.slug === serviceParam || s.id === serviceParam) || services[0];

  // Flow State
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [selectedService, setSelectedService] = useState<ServiceItem>(initialService);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>(defaultProperty?.id || 'PROP-001');
  const [workDescription, setWorkDescription] = useState('Master bathroom vanity faucet drips constantly under moderate water pressure.');
  const [additionalNotes, setAdditionalNotes] = useState('Please check the shut-off valves under the sink as well.');
  const [uploadedPhotos, setUploadedPhotos] = useState<string[]>([
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=400&q=80'
  ]);
  
  // Date & Time
  const [selectedDate, setSelectedDate] = useState<string>('2026-12-04');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('10:00 AM – 12:00 PM');

  // Payment preference
  const [paymentPreference, setPaymentPreference] = useState<'pay_after' | 'online_demo'>('pay_after');

  // Confirmation / Processing state
  const [isProcessing, setIsProcessing] = useState(false);
  const [createdBookingId, setCreatedBookingId] = useState<string | null>(null);

  // New Property Inline Form
  const [isAddingProperty, setIsAddingProperty] = useState(false);
  const [newProp, setNewProp] = useState({
    nickname: '',
    street: '',
    city: 'San Jose',
    state: 'CA',
    zipCode: '95125',
    propertyType: 'Single Family' as const,
    accessInstructions: ''
  });

  // Category filter for step 1
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchFilter, setSearchFilter] = useState('');

  const timeSlots = [
    { slot: '9:00 AM – 11:00 AM', available: true },
    { slot: '11:00 AM – 1:00 PM', available: true },
    { slot: '1:00 PM – 3:00 PM', available: true },
    { slot: '3:00 PM – 5:00 PM', available: false } // demo unavailable slot
  ];

  // File Upload Handler
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const filesArray = Array.from(e.target.files);
      const newUrls = filesArray.map((file) => URL.createObjectURL(file));
      setUploadedPhotos((prev) => [...prev, ...newUrls]);
    }
  };

  const removePhoto = (index: number) => {
    setUploadedPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  // Add Inline Property
  const handleSaveInlineProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProp.street || !newProp.nickname) return;
    const newId = addProperty({
      ...newProp,
      customerId: activeCustomerId,
      isDefault: false
    });
    setSelectedPropertyId(newId);
    setIsAddingProperty(false);
  };

  // Step 5 Submission
  const handleConfirmBooking = () => {
    setIsProcessing(true);

    setTimeout(() => {
      const bookingId = createBooking({
        customerId: activeCustomerId,
        serviceId: selectedService.id,
        propertyId: selectedPropertyId,
        description: workDescription,
        additionalNotes,
        photos: uploadedPhotos,
        scheduledDate: selectedDate,
        timeSlot: selectedTimeSlot,
        startingPrice: selectedService.startingPrice,
        status: 'Confirmed',
        paymentPreference,
        paymentStatus: paymentPreference === 'online_demo' ? 'Paid' : 'Pending'
      });

      setIsProcessing(false);
      setCreatedBookingId(bookingId);

      // Trigger celebration confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // ignore if disabled
      }
    }, 800);
  };

  const stepsList = [
    { num: 1, label: 'Service' },
    { num: 2, label: 'Property' },
    { num: 3, label: 'Description' },
    { num: 4, label: 'Date & Time' },
    { num: 5, label: 'Review' }
  ];

  // SUCCESS SCREEN
  if (createdBookingId) {
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-brand-xl p-8 sm:p-12 border border-stone-light shadow-modal text-center space-y-6 animate-in zoom-in-95 duration-300">
        <div className="w-16 h-16 rounded-full bg-sage-light flex items-center justify-center text-forest mx-auto">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-forest">
            Booking Confirmed
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
            Your home visit is scheduled.
          </h1>
          <p className="text-sm text-charcoal-secondary max-w-md mx-auto">
            Reference code <strong className="text-charcoal font-bold">{createdBookingId}</strong>. We've sent a confirmation to your email and assigned an arrival slot.
          </p>
        </div>

        <div className="bg-porcelain p-5 rounded-brand border border-stone-light text-left text-xs space-y-2 max-w-md mx-auto">
          <div className="flex justify-between">
            <span className="text-charcoal-secondary font-medium">Service:</span>
            <span className="font-bold text-charcoal">{selectedService.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-charcoal-secondary font-medium">Date & Slot:</span>
            <span className="font-bold text-charcoal">{selectedDate} ({selectedTimeSlot})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-charcoal-secondary font-medium">Estimated Starting:</span>
            <span className="font-bold text-forest">${selectedService.startingPrice}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-charcoal-secondary font-medium">Payment Method:</span>
            <span className="font-bold text-charcoal">
              {paymentPreference === 'pay_after' ? 'Pay After Service' : 'Demo Credit Card (Paid)'}
            </span>
          </div>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to={`/portal/requests/${createdBookingId}`}
            className="w-full sm:w-auto px-6 py-2.5 rounded-brand text-xs font-bold bg-forest text-porcelain hover:bg-forest-hover shadow-sm"
          >
            Track Request Timeline →
          </Link>

          <Link
            to="/portal"
            className="w-full sm:w-auto px-5 py-2.5 rounded-brand text-xs font-semibold text-charcoal bg-stone-light/40 hover:bg-stone-light/70"
          >
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* Title */}
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
          Book a California Home Service
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-secondary mt-1">
          Select a trade service, choose your residence, and pick your preferred arrival window.
        </p>
      </div>

      {/* Progress Stepper */}
      <div className="bg-white p-4 rounded-brand-lg border border-stone-light shadow-subtle">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          {stepsList.map((step, idx) => {
            const isCompleted = step.num < currentStep;
            const isCurrent = step.num === currentStep;

            return (
              <React.Fragment key={step.num}>
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                    isCompleted
                      ? 'bg-forest text-porcelain'
                      : isCurrent
                      ? 'bg-sand text-forest border-2 border-forest'
                      : 'bg-porcelain text-charcoal-muted border border-stone-light'
                  }`}>
                    {isCompleted ? '✓' : step.num}
                  </div>
                  <span className={`text-[10px] mt-1 font-semibold ${
                    isCurrent ? 'text-forest font-bold' : 'text-charcoal-secondary'
                  }`}>
                    {step.label}
                  </span>
                </div>
                {idx < stepsList.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 ${
                    step.num < currentStep ? 'bg-forest' : 'bg-stone-light'
                  }`} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* STEP 1: SELECT SERVICE */}
      {currentStep === 1 && (
        <div className="space-y-6 bg-white p-6 sm:p-8 rounded-brand-xl border border-stone-light shadow-card animate-in fade-in-50">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-light">
            <div>
              <h2 className="font-serif text-xl font-bold text-charcoal">
                Step 1: Select Service
              </h2>
              <p className="text-xs text-charcoal-secondary mt-0.5">
                Choose the primary service your property requires.
              </p>
            </div>

            {/* Filter pills */}
            <div className="flex flex-wrap gap-1">
              {['All', 'Plumbing', 'Electrical', 'Repairs & Assembly', 'Carpentry', 'Preventative Care'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors ${
                    categoryFilter === cat ? 'bg-forest text-porcelain' : 'bg-porcelain text-charcoal hover:bg-stone-light/50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services
              .filter((s) => categoryFilter === 'All' || s.category === categoryFilter)
              .map((service) => {
                const isSelected = selectedService.id === service.id;
                return (
                  <div
                    key={service.id}
                    onClick={() => setSelectedService(service)}
                    className={`cursor-pointer rounded-brand-lg p-4 border transition-all duration-200 flex flex-col justify-between ${
                      isSelected
                        ? 'border-2 border-forest bg-sage-light/20 shadow-subtle'
                        : 'border-stone-light hover:border-forest/40 hover:bg-ivory/40'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-sage">
                          {service.category}
                        </span>
                        <span className="text-xs font-bold text-forest">
                          Starting ${service.startingPrice}
                        </span>
                      </div>
                      <h4 className="font-serif text-base font-bold text-charcoal">
                        {service.name}
                      </h4>
                      <p className="text-xs text-charcoal-secondary line-clamp-2">
                        {service.description}
                      </p>
                    </div>

                    <div className="pt-3 mt-3 border-t border-stone-light/60 flex items-center justify-between text-xs">
                      <span className="text-[11px] text-charcoal-muted">{service.estimatedDuration}</span>
                      <span className={`font-bold ${isSelected ? 'text-forest' : 'text-charcoal-muted'}`}>
                        {isSelected ? '✓ Selected' : 'Select'}
                      </span>
                    </div>
                  </div>
                );
              })}
          </div>

          <div className="pt-4 flex justify-end">
            <button
              onClick={() => setCurrentStep(2)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-brand text-xs font-bold bg-forest text-porcelain hover:bg-forest-hover shadow-sm"
            >
              <span>Next: Property Details</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: PROPERTY DETAILS */}
      {currentStep === 2 && (
        <div className="space-y-6 bg-white p-6 sm:p-8 rounded-brand-xl border border-stone-light shadow-card animate-in fade-in-50">
          <div className="flex items-center justify-between pb-4 border-b border-stone-light">
            <div>
              <h2 className="font-serif text-xl font-bold text-charcoal">
                Step 2: Property Location
              </h2>
              <p className="text-xs text-charcoal-secondary mt-0.5">
                Where should the craftsman be dispatched?
              </p>
            </div>
            <button
              onClick={() => setIsAddingProperty(!isAddingProperty)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-brand text-xs font-semibold border border-forest text-forest hover:bg-forest hover:text-porcelain transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isAddingProperty ? 'Cancel' : 'Add New Property'}</span>
            </button>
          </div>

          {/* Inline Add Property Form */}
          {isAddingProperty && (
            <form onSubmit={handleSaveInlineProperty} className="p-4 bg-porcelain rounded-brand border border-stone-light space-y-3">
              <h4 className="text-xs font-bold text-charcoal uppercase tracking-wider">
                Add California Property
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Nickname (e.g. Vacation Home, Rental)"
                  value={newProp.nickname}
                  onChange={(e) => setNewProp({ ...newProp, nickname: e.target.value })}
                  className="p-2 text-xs rounded border border-stone-light"
                />
                <input
                  type="text"
                  required
                  placeholder="Street Address"
                  value={newProp.street}
                  onChange={(e) => setNewProp({ ...newProp, street: e.target.value })}
                  className="p-2 text-xs rounded border border-stone-light"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  placeholder="City"
                  value={newProp.city}
                  onChange={(e) => setNewProp({ ...newProp, city: e.target.value })}
                  className="p-2 text-xs rounded border border-stone-light"
                />
                <input
                  type="text"
                  disabled
                  value="CA"
                  className="p-2 text-xs rounded border border-stone-light bg-stone-light/40"
                />
                <input
                  type="text"
                  required
                  placeholder="ZIP"
                  value={newProp.zipCode}
                  onChange={(e) => setNewProp({ ...newProp, zipCode: e.target.value })}
                  className="p-2 text-xs rounded border border-stone-light"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 bg-forest text-porcelain rounded text-xs font-bold"
              >
                Save & Select Property
              </button>
            </form>
          )}

          {/* Existing Properties Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {customerProperties.map((prop) => {
              const isSelected = selectedPropertyId === prop.id;
              return (
                <div
                  key={prop.id}
                  onClick={() => setSelectedPropertyId(prop.id)}
                  className={`cursor-pointer p-4 rounded-brand-lg border transition-all ${
                    isSelected
                      ? 'border-2 border-forest bg-sage-light/20 shadow-subtle'
                      : 'border-stone-light hover:border-forest/40 hover:bg-ivory/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-sm text-charcoal">{prop.nickname}</span>
                    {prop.isDefault && (
                      <span className="text-[10px] font-bold bg-sand px-2 py-0.5 rounded text-forest">
                        Default
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-charcoal-secondary">{prop.street}</div>
                  <div className="text-xs text-charcoal-secondary">{prop.city}, {prop.state} {prop.zipCode}</div>
                  {prop.accessInstructions && (
                    <div className="text-[11px] text-charcoal-muted mt-2 pt-2 border-t border-stone-light/60">
                      Access: {prop.accessInstructions}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button
              onClick={() => setCurrentStep(1)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-charcoal-secondary hover:text-charcoal"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={() => setCurrentStep(3)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-brand text-xs font-bold bg-forest text-porcelain hover:bg-forest-hover shadow-sm"
            >
              <span>Next: Describe the Work</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: DESCRIBE THE WORK & FILE UPLOAD */}
      {currentStep === 3 && (
        <div className="space-y-6 bg-white p-6 sm:p-8 rounded-brand-xl border border-stone-light shadow-card animate-in fade-in-50">
          <div className="pb-4 border-b border-stone-light">
            <h2 className="font-serif text-xl font-bold text-charcoal">
              Step 3: Describe the Work
            </h2>
            <p className="text-xs text-charcoal-secondary mt-0.5">
              Help your technician arrive prepared with the right tools, parts, and hardware.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Describe the problem or project in detail *
              </label>
              <textarea
                rows={3}
                required
                value={workDescription}
                onChange={(e) => setWorkDescription(e.target.value)}
                placeholder="e.g. Master bathroom faucet dripping constantly, need replacement cartridge or washer check..."
                className="w-full text-xs p-3 rounded-brand border border-stone-light focus:outline-none focus:border-forest"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Additional access notes or special instructions (Optional)
              </label>
              <input
                type="text"
                value={additionalNotes}
                onChange={(e) => setAdditionalNotes(e.target.value)}
                placeholder="e.g. Please call buzzer #301 or dogs are safely in backyard."
                className="w-full text-xs p-2.5 rounded-brand border border-stone-light focus:outline-none focus:border-forest"
              />
            </div>

            {/* Photo Upload Section */}
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Upload Photos of the Issue (Optional but recommended)
              </label>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-2">
                {uploadedPhotos.map((url, idx) => (
                  <div key={idx} className="relative h-24 rounded-brand overflow-hidden border border-stone-light group">
                    <img src={url} alt="Upload thumbnail" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removePhoto(idx)}
                      className="absolute top-1 right-1 p-1 rounded-full bg-charcoal/80 text-white hover:bg-status-error transition-colors"
                      aria-label="Remove image"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}

                {/* Upload Trigger Tile */}
                <label className="h-24 rounded-brand border-2 border-dashed border-stone-light hover:border-forest flex flex-col items-center justify-center cursor-pointer transition-colors p-2 text-center">
                  <Upload className="w-5 h-5 text-forest mb-1" />
                  <span className="text-[11px] font-semibold text-charcoal">Add Photos</span>
                  <span className="text-[9px] text-charcoal-muted">JPEG, PNG</span>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button
              onClick={() => setCurrentStep(2)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-charcoal-secondary hover:text-charcoal"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={() => setCurrentStep(4)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-brand text-xs font-bold bg-forest text-porcelain hover:bg-forest-hover shadow-sm"
            >
              <span>Next: Choose Date & Time</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: DATE & TIME */}
      {currentStep === 4 && (
        <div className="space-y-6 bg-white p-6 sm:p-8 rounded-brand-xl border border-stone-light shadow-card animate-in fade-in-50">
          <div className="pb-4 border-b border-stone-light">
            <h2 className="font-serif text-xl font-bold text-charcoal">
              Step 4: Choose Date & Time Slot
            </h2>
            <p className="text-xs text-charcoal-secondary mt-0.5">
              Select an available California dispatch slot for your visit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Calendar Selection Tile */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-charcoal">
                Select Preferred Date:
              </label>

              <div className="p-4 rounded-brand-lg border border-stone-light bg-porcelain space-y-3">
                <div className="flex items-center justify-between font-bold text-xs text-charcoal pb-2 border-b border-stone-light">
                  <span>December 2026</span>
                  <span className="text-[11px] text-forest font-semibold">Available</span>
                </div>

                <div className="grid grid-cols-5 gap-1.5 text-center text-xs">
                  {['2026-12-02', '2026-12-04', '2026-12-07', '2026-12-09', '2026-12-11'].map((dt) => {
                    const isSelected = selectedDate === dt;
                    const dayNum = dt.split('-')[2];
                    return (
                      <button
                        key={dt}
                        onClick={() => setSelectedDate(dt)}
                        className={`p-2.5 rounded font-bold transition-all ${
                          isSelected
                            ? 'bg-forest text-porcelain shadow-sm'
                            : 'bg-white text-charcoal hover:bg-sand/40 border border-stone-light'
                        }`}
                      >
                        <div className="text-[10px] text-charcoal-muted uppercase">Dec</div>
                        <div className="text-sm">{dayNum}</div>
                      </button>
                    );
                  })}
                </div>

                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full p-2 text-xs bg-white rounded border border-stone-light"
                />
              </div>
            </div>

            {/* Time Slot Selection */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-charcoal">
                Select 2-Hour Arrival Window:
              </label>

              <div className="space-y-2">
                {timeSlots.map((ts) => {
                  const isSelected = selectedTimeSlot === ts.slot;
                  return (
                    <button
                      key={ts.slot}
                      disabled={!ts.available}
                      onClick={() => setSelectedTimeSlot(ts.slot)}
                      className={`w-full p-3 rounded-brand text-xs font-semibold flex items-center justify-between transition-all ${
                        !ts.available
                          ? 'opacity-40 bg-stone-light/30 cursor-not-allowed border border-dashed border-stone-light'
                          : isSelected
                          ? 'bg-forest text-porcelain border-2 border-forest shadow-sm'
                          : 'bg-white text-charcoal border border-stone-light hover:border-forest/40'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Clock className={`w-3.5 h-3.5 ${isSelected ? 'text-sand' : 'text-sage'}`} />
                        {ts.slot}
                      </span>
                      <span className="text-[11px]">
                        {ts.available ? (isSelected ? '✓ Selected' : 'Available') : 'Booked'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button
              onClick={() => setCurrentStep(3)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-charcoal-secondary hover:text-charcoal"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={() => setCurrentStep(5)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-brand text-xs font-bold bg-forest text-porcelain hover:bg-forest-hover shadow-sm"
            >
              <span>Next: Review & Confirm</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: REVIEW & CONFIRM */}
      {currentStep === 5 && (
        <div className="space-y-6 bg-white p-6 sm:p-8 rounded-brand-xl border border-stone-light shadow-card animate-in fade-in-50">
          <div className="pb-4 border-b border-stone-light">
            <h2 className="font-serif text-xl font-bold text-charcoal">
              Step 5: Review & Confirm Booking
            </h2>
            <p className="text-xs text-charcoal-secondary mt-0.5">
              Review your appointment summary before submitting.
            </p>
          </div>

          {/* Booking Summary Box */}
          <div className="p-5 rounded-brand bg-porcelain border border-stone-light space-y-3 text-xs">
            <div className="flex items-center justify-between pb-2 border-b border-stone-light">
              <div>
                <span className="text-charcoal-secondary font-medium">Selected Service</span>
                <div className="text-base font-bold text-charcoal font-serif">{selectedService.name}</div>
              </div>
              <div className="text-right">
                <span className="text-charcoal-secondary font-medium">Starting Price</span>
                <div className="text-xl font-bold text-forest font-serif">${selectedService.startingPrice}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <span className="text-charcoal-secondary font-medium">Property Location:</span>
                <div className="font-bold text-charcoal">
                  {customerProperties.find(p => p.id === selectedPropertyId)?.street || '1248 Willow Creek Drive'}
                </div>
              </div>

              <div>
                <span className="text-charcoal-secondary font-medium">Arrival Window:</span>
                <div className="font-bold text-charcoal">{selectedDate} ({selectedTimeSlot})</div>
              </div>
            </div>

            <div className="pt-2 border-t border-stone-light/60">
              <span className="text-charcoal-secondary font-medium">Work Description:</span>
              <p className="font-medium text-charcoal mt-0.5">{workDescription}</p>
            </div>

            {uploadedPhotos.length > 0 && (
              <div className="pt-2 border-t border-stone-light/60">
                <span className="text-charcoal-secondary font-medium">{uploadedPhotos.length} Attached Photo(s)</span>
              </div>
            )}
          </div>

          {/* Payment Preference Simulation */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-charcoal">
              Select Simulated Payment Preference:
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPaymentPreference('pay_after')}
                className={`p-4 rounded-brand border text-left text-xs space-y-1 transition-all ${
                  paymentPreference === 'pay_after'
                    ? 'border-2 border-forest bg-sage-light/20 shadow-sm'
                    : 'border-stone-light hover:border-forest/40'
                }`}
              >
                <div className="font-bold text-charcoal">Pay After Service (Recommended)</div>
                <div className="text-[11px] text-charcoal-secondary">
                  Pay via card or check once the craftsman completes the visit.
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentPreference('online_demo')}
                className={`p-4 rounded-brand border text-left text-xs space-y-1 transition-all ${
                  paymentPreference === 'online_demo'
                    ? 'border-2 border-forest bg-sage-light/20 shadow-sm'
                    : 'border-stone-light hover:border-forest/40'
                }`}
              >
                <div className="font-bold text-charcoal">Simulated Online Payment</div>
                <div className="text-[11px] text-charcoal-secondary">
                  Demo credit card charge. No real billing occurs.
                </div>
              </button>
            </div>
          </div>

          <div className="p-3 bg-ivory rounded-brand border border-stone-light text-[11px] text-charcoal-secondary">
            🛡️ <strong>Craftsmanship Guarantee:</strong> All repairs are backed by Honest Victor's 30-day workmanship assurance. Submitting this booking immediately links into our administrative operations console.
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button
              onClick={() => setCurrentStep(4)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-charcoal-secondary hover:text-charcoal"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <button
              disabled={isProcessing}
              onClick={handleConfirmBooking}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-brand text-xs font-bold bg-forest text-porcelain hover:bg-forest-hover shadow-subtle disabled:opacity-50"
            >
              {isProcessing ? (
                <span>Generating Booking...</span>
              ) : (
                <>
                  <span>Confirm Booking</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
