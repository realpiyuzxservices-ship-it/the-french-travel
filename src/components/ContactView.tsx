import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, List, RefreshCw } from 'lucide-react';
import { Inquiry } from '../types';
import { DESTINATIONS } from '../data';

interface ContactViewProps {
  prefilledEmail: string;
  prefilledDestination: string;
}

export default function ContactView({ prefilledEmail, prefilledDestination }: ContactViewProps) {
  const [step, setStep] = useState(1);
  const [success, setSuccess] = useState(false);
  const [savedInquiries, setSavedInquiries] = useState<Inquiry[]>(() => {
    if (typeof window !== 'undefined') {
      const loaded = localStorage.getItem('tft_inquiries');
      if (loaded) {
        try {
          return JSON.parse(loaded);
        } catch (e) {
          console.error('Error parsing inquiries', e);
        }
      }
    }
    return [
      {
        id: 'inq-initial-1',
        email: 'traveler.vip@domain.com',
        destination: 'Paris & Riviera Hub',
        duration: 'Immersive Experience (4 - 6 Days)',
        style: 'Gastronomy & Wine Route',
        travelerCount: '2 Travelers',
        budget: '€2,000+ per day',
        timestamp: 'Jul 19, 09:15 AM',
        status: 'pending'
      },
      {
        id: 'inq-initial-2',
        email: 'm.dupont@chateaustays.fr',
        destination: 'Loire Valley Castles',
        duration: 'Slow Travel Journey (10+ Days)',
        style: 'Historical & Cultural Depth',
        travelerCount: 'Private Group (6+)',
        budget: '€1,200 - €2,000 per day',
        timestamp: 'Jul 18, 04:30 PM',
        status: 'reviewed'
      }
    ];
  });

  // Form State
  const [formData, setFormData] = useState({
    email: prefilledEmail || '',
    destination: prefilledDestination || 'Paris',
    duration: '4 - 6 Days',
    style: 'Gastronomy & Wine Route',
    travelerCount: '2 Travelers',
    budget: '€1,000+ per day'
  });

  // Sync Prefilled Values
  useEffect(() => {
    if (prefilledEmail) {
      setFormData(prev => ({ ...prev, email: prefilledEmail }));
    }
  }, [prefilledEmail]);

  useEffect(() => {
    if (prefilledDestination) {
      setFormData(prev => ({ ...prev, destination: prefilledDestination }));
    }
  }, [prefilledDestination]);

  const handleNext = () => setStep(step + 1);
  const handlePrev = () => setStep(step - 1);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    const newInquiry: Inquiry = {
      id: `inq-${Date.now()}`,
      email: formData.email,
      destination: formData.destination,
      duration: formData.duration,
      style: formData.style,
      travelerCount: formData.travelerCount,
      budget: formData.budget,
      timestamp: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      status: 'pending'
    };

    const updated = [newInquiry, ...savedInquiries];
    setSavedInquiries(updated);
    localStorage.setItem('tft_inquiries', JSON.stringify(updated));

    setSuccess(true);
  };

  const clearInquiries = () => {
    localStorage.removeItem('tft_inquiries');
    setSavedInquiries([]);
  };

  const stepCount = 5;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left" id="contact-view-container">
      {/* Header */}
      <div className="max-w-3xl mb-12">
        <span className="text-[10px] font-bold tracking-[0.25em] text-white-45 uppercase block">Itinerary Customizer</span>
        <h1 className="text-4xl sm:text-5xl font-light font-serif tracking-tight text-white mt-3">
          Start Your Custom Plan
        </h1>
        <p className="text-sm sm:text-base text-white-70 mt-5 leading-relaxed font-light">
          We charge a flat non-refundable €300 Trip Crafting fee to begin mapping detailed itineraries, booking hotels, and reserving local private guides. Fill in your details below to submit an initial draft query.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Customized Step-by-Step Questionnaire */}
        <div className="lg:col-span-7 glass-card-deep border border-white/10 rounded-2xl p-8 min-h-[480px] flex flex-col justify-between" id="planner-form-card">
          {success ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 flex-1 flex flex-col items-center justify-center"
              id="planner-success-screen"
            >
              <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center mb-6 glass-card">
                <CheckCircle2 className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-light text-white tracking-tight">Trip Inquiry Logged</h2>
              <p className="text-xs sm:text-sm text-white-45 mt-4 max-w-md mx-auto leading-relaxed font-light">
                Thank you. Marie DuPont has received your travel specifications. An email draft containing initial planning routes has been sent to <strong className="text-white-70">{formData.email}</strong>. 
              </p>
              <div className="text-[10px] text-white/45 glass-card py-2 px-4 rounded-full mt-6 border border-white/10 font-bold uppercase tracking-wider">
                Design proposal fee: €300 is requested only after your initial video conference approval.
              </div>

              <button
                onClick={() => {
                  setSuccess(false);
                  setStep(1);
                  setFormData({
                    email: '',
                    destination: 'Paris',
                    duration: '4 - 6 Days',
                    style: 'Gastronomy & Wine Route',
                    travelerCount: '2 Travelers',
                    budget: '€1,000+ per day'
                  });
                }}
                className="mt-8 bg-white text-black font-bold text-[10px] uppercase tracking-widest px-6 py-3.5 rounded-none hover:bg-neutral-200 cursor-pointer transition-all inline-flex items-center gap-2"
              >
                Plan Another Journey
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex-1 flex flex-col justify-between">
              {/* Progress Bar */}
              <div className="w-full mb-8">
                <div className="flex justify-between items-center text-[9px] font-bold text-white-45 uppercase tracking-widest mb-3">
                  <span>Step {step} of {stepCount}</span>
                  <span>{Math.round((step / stepCount) * 100)}% Complete</span>
                </div>
                <div className="w-full h-[2px] bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-white transition-all duration-300"
                    style={{ width: `${(step / stepCount) * 100}%` }}
                  />
                </div>
              </div>

              {/* Form Content Steps */}
              <div className="flex-1 min-h-[220px]">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 5 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <label className="block text-[10px] font-bold text-white-45 uppercase tracking-wider mb-3">
                        Where would you like to receive your itinerary?
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. traveler@luxury.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-neutral-900/40 border border-white-12 rounded-none py-3.5 px-4 text-xs sm:text-sm text-white outline-none focus:border-white-45 transition-all mb-4 font-medium"
                      />
                      <p className="text-[11px] text-white-45 leading-relaxed font-light">
                        Your custom proposal, digital Roadbook samples, and credentials will be sent directly here. We strictly protect traveler privacy.
                      </p>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 5 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <label className="block text-[10px] font-bold text-white-45 uppercase tracking-wider mb-4">
                        Select Primary French Region
                      </label>
                      <div className="grid grid-cols-2 gap-3 mb-4">
                        {DESTINATIONS.map((dest) => (
                          <button
                            type="button"
                            key={dest.id}
                            onClick={() => setFormData({ ...formData, destination: dest.name })}
                            className={`p-4 rounded-none border text-left text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer ${
                              formData.destination === dest.name
                                ? 'bg-white text-black border-white'
                                : 'bg-transparent text-white-70 border-white-12 hover:bg-white-06'
                            }`}
                          >
                            {dest.name}
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, destination: 'Multi-Region Explorer' })}
                          className={`p-4 rounded-none border text-left text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer ${
                            formData.destination === 'Multi-Region Explorer'
                              ? 'bg-white text-black border-white'
                              : 'bg-transparent text-white-70 border-white-12 hover:bg-white-06'
                          }`}
                        >
                          Multi-Region Explorer
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 5 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <label className="block text-[10px] font-bold text-white-45 uppercase tracking-wider mb-4">
                        Ideal Trip Duration
                      </label>
                      <div className="flex flex-col gap-3">
                        {['Weekend Break (2 - 3 Days)', 'Immersive Experience (4 - 6 Days)', 'Comprehensive Route (1 Week)', 'Slow Travel Journey (10+ Days)'].map((dur) => (
                          <button
                            type="button"
                            key={dur}
                            onClick={() => setFormData({ ...formData, duration: dur })}
                            className={`p-4 rounded-none border text-left text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer ${
                              formData.duration === dur
                                ? 'bg-white text-black border-white'
                                : 'bg-transparent text-white-70 border-white-12 hover:bg-white-06'
                            }`}
                          >
                            {dur}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {step === 4 && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, x: 5 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <label className="block text-[10px] font-bold text-white-45 uppercase tracking-wider mb-4">
                        Journey Travel Style
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {['Gastronomy & Wine Route', 'Historical & Cultural Depth', 'Romantic Honeymoon Style', 'Multi-Generational Family History'].map((st) => (
                          <button
                            type="button"
                            key={st}
                            onClick={() => setFormData({ ...formData, style: st })}
                            className={`p-4 rounded-none border text-left text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer ${
                              formData.style === st
                                ? 'bg-white text-black border-white'
                                : 'bg-transparent text-white-70 border-white-12 hover:bg-white-06'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {step === 5 && (
                    <motion.div
                      key="step5"
                      initial={{ opacity: 0, x: 5 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <label className="block text-[10px] font-bold text-white-45 uppercase tracking-wider mb-4">
                        Traveler count &amp; Lodging Class
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                        <div>
                          <span className="block text-[9px] text-white-45 uppercase tracking-wider mb-1.5 font-bold">Guests count</span>
                          <select
                            value={formData.travelerCount}
                            onChange={(e) => setFormData({ ...formData, travelerCount: e.target.value })}
                            className="w-full bg-black border border-white-12 rounded-none py-3 px-4 text-xs sm:text-sm text-white outline-none focus:border-white-45 transition-all cursor-pointer font-medium"
                          >
                            <option value="Solo Traveler" className="bg-neutral-950">Solo Traveler</option>
                            <option value="2 Travelers" className="bg-neutral-950">2 Travelers</option>
                            <option value="Small Group (3-5)" className="bg-neutral-950">Small Group (3-5)</option>
                            <option value="Private Group (6+)" className="bg-neutral-950">Private Group (6+)</option>
                          </select>
                        </div>
                        <div>
                          <span className="block text-[9px] text-white-45 uppercase tracking-wider mb-1.5 font-bold">Lodging Budget / Day</span>
                          <select
                            value={formData.budget}
                            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                            className="w-full bg-black border border-white-12 rounded-none py-3 px-4 text-xs sm:text-sm text-white outline-none focus:border-white-45 transition-all cursor-pointer font-medium"
                          >
                            <option value="€500 - €800 per day" className="bg-neutral-950">€500 - €800 per day</option>
                            <option value="€800 - €1,200 per day" className="bg-neutral-950">€800 - €1,200 per day</option>
                            <option value="€1,200 - €2,000 per day" className="bg-neutral-950">€1,200 - €2,000 per day</option>
                            <option value="€2,000+ per day" className="bg-neutral-950">€2,000+ per day</option>
                          </select>
                        </div>
                      </div>
                      <p className="text-[11px] text-white-45 leading-normal font-light">
                        Note: We hand-select premium boutique accommodations, boutique five-stars, or castle estates. Standard hotel rates start at €400/night in premium regions.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Navigation Controls */}
              <div className="flex justify-between items-center mt-8 pt-6 border-t border-white-08 gap-4">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="px-5 py-3 rounded-none border border-white-12 text-white hover:text-white hover:bg-neutral-950 text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-all"
                  >
                    Back
                  </button>
                ) : (
                  <div />
                )}

                {step < stepCount ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={!formData.email && step === 1}
                    className="bg-white text-black hover:bg-neutral-200 text-[10px] font-bold uppercase tracking-widest px-6 py-3.5 rounded-none cursor-pointer transition-all"
                  >
                    Continue
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="bg-white text-black hover:bg-neutral-200 text-[10px] font-bold uppercase tracking-widest px-6 py-3.5 rounded-none cursor-pointer transition-all inline-flex items-center gap-2"
                  >
                    Submit Itinerary Plan
                    <Send className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </form>
          )}
        </div>

        {/* Right Column: Live local session storage logger / Saved inquiries */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Summary Card */}
          {!success && (
            <div className="glass-card border border-white/10 rounded-2xl p-8 text-left">
              <h3 className="text-[10px] font-bold text-white uppercase tracking-wider mb-5">Journey Summary</h3>
              <div className="flex flex-col gap-3.5 text-xs text-white-70 font-light">
                <div className="flex justify-between py-1 border-b border-white-08">
                  <span className="text-white-45 font-bold uppercase tracking-wider text-[9px]">Region Target</span>
                  <span className="font-bold text-white">{formData.destination}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white-08">
                  <span className="text-white-45 font-bold uppercase tracking-wider text-[9px]">Ideal Length</span>
                  <span className="font-bold text-white">{formData.duration}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white-08">
                  <span className="text-white-45 font-bold uppercase tracking-wider text-[9px]">Preferred Style</span>
                  <span className="font-bold text-white">{formData.style}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white-08">
                  <span className="text-white-45 font-bold uppercase tracking-wider text-[9px]">Guests Count</span>
                  <span className="font-bold text-white">{formData.travelerCount}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-white-45 font-bold uppercase tracking-wider text-[9px]">Budget Range</span>
                  <span className="font-bold text-white">{formData.budget}</span>
                </div>
              </div>
            </div>
          )}

          {/* Active Local Inquiry Log */}
          <div className="glass-card border border-white/10 rounded-2xl p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[10px] font-bold text-white uppercase tracking-wider inline-flex items-center gap-1.5">
                <List className="w-3.5 h-3.5 text-white-45" />
                Active Local Requests
              </h3>
              {savedInquiries.length > 0 && (
                <button 
                  onClick={clearInquiries}
                  className="text-[9px] text-white-45 hover:text-white cursor-pointer underline font-bold uppercase tracking-wider"
                >
                  Clear history
                </button>
              )}
            </div>

            {savedInquiries.length > 0 ? (
              <div className="flex flex-col gap-3 max-h-[280px] overflow-y-auto pr-1">
                {savedInquiries.map((inq) => (
                  <div key={inq.id} className="p-4 rounded-xl glass-card border border-white/8 text-left">
                    <div className="flex items-center justify-between text-[9px] text-white-45 font-bold uppercase tracking-widest">
                      <span>{inq.timestamp}</span>
                      <span className="text-white font-mono bg-white-12 px-1.5 py-0.5 rounded-none">PENDING AUDIT</span>
                    </div>
                    <div className="text-xs font-bold text-white mt-3 uppercase tracking-wider truncate">
                      {inq.destination} — {inq.style}
                    </div>
                    <div className="text-[11px] text-white-45 mt-1 font-light">
                      Target email: {inq.email} ({inq.travelerCount}, {inq.duration})
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 text-white-45 text-xs font-light">
                No local inquiry logs found. Complete the planner questionnaire on the left to register a customized travel planning session.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
