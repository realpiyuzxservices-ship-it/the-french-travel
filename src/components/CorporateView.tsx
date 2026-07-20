import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Briefcase, Landmark, Wine, Laptop, CheckCircle2, Send, ArrowRight } from 'lucide-react';
import { CORPORATE_SERVICES, BRAND_DETAILS } from '../data';

interface CorporateViewProps {
  onStartPlanning: () => void;
}

export default function CorporateView({ onStartPlanning }: CorporateViewProps) {
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    company: '',
    name: '',
    email: '',
    guests: '10-25',
    notes: ''
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setFormData({ company: '', name: '', email: '', guests: '10-25', notes: '' });
    }, 5000);
  };

  const getIcon = (idx: number) => {
    switch (idx) {
      case 0: return <Briefcase className="w-5 h-5 text-white stroke-[1.5]" />;
      case 1: return <Landmark className="w-5 h-5 text-white stroke-[1.5]" />;
      case 2: return <Wine className="w-5 h-5 text-white stroke-[1.5]" />;
      case 3: return <Laptop className="w-5 h-5 text-white stroke-[1.5]" />;
      default: return <Briefcase className="w-5 h-5" />;
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-left" id="corporate-view-container">
      {/* Header */}
      <div className="max-w-3xl mb-12">
        <span className="text-[11px] font-semibold tracking-[0.15em] text-white-45 uppercase">Corporate Services</span>
        <h1 className="text-3xl sm:text-5xl font-light tracking-tight text-white mt-2">
          Bespoke Events & Incentives
        </h1>
        <p className="text-sm sm:text-base text-white-45 mt-4 leading-relaxed">
          Inspire your team or reward your top-performing clients with ultra-private culinary experiences, custom wine region retreats, and private museum takeovers across France.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left column: Cards Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6" id="corporate-services-grid">
          {CORPORATE_SERVICES.map((serv, idx) => (
            <div
              key={idx}
              className="glass-card border border-white-08 rounded-2xl p-6 flex flex-col justify-between h-[280px]"
              id={`corp-service-card-${idx}`}
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-white-06 border border-white-12 flex items-center justify-center mb-4">
                  {getIcon(idx)}
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight">{serv.title}</h3>
                <p className="text-xs sm:text-sm text-white-45 mt-2 font-light leading-relaxed line-clamp-4">
                  {serv.description}
                </p>
              </div>

              <div className="text-[11px] sm:text-xs text-white-70 font-medium italic border-t border-white-06 pt-3 mt-4">
                Scope: {serv.deliverable}
              </div>
            </div>
          ))}
        </div>

        {/* Right column: Corporate Request Form */}
        <div className="lg:col-span-5 glass-card border border-white-12 rounded-3xl p-6 sm:p-8" id="corporate-request-card">
          <h2 className="text-xl sm:text-2xl font-light text-white tracking-tight">Request Event Proposal</h2>
          <p className="text-xs text-white-45 mt-1">Marie will prepare a custom overview and scope assessment within 24 hours.</p>

          <hr className="border-white-08 my-5" />

          {success ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-10"
            >
              <div className="w-12 h-12 rounded-full bg-white-08 border border-white-25 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-base font-semibold text-white">Event Request Logged</h3>
              <p className="text-xs text-white-45 mt-2 leading-relaxed max-w-xs mx-auto">
                Thank you! Marie will reach out directly to your corporate email at <strong className="text-white-70">{formData.email}</strong> with initial concepts.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-[10px] font-semibold text-white-45 uppercase tracking-wider mb-1.5">Company Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Acme Corp"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full bg-white-06 border border-white-12 rounded-xl py-3 px-4 text-xs sm:text-sm text-white outline-none focus:border-white-25 transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-semibold text-white-45 uppercase tracking-wider mb-1.5">Organizer Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Marie DuPont"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white-06 border border-white-12 rounded-xl py-3 px-4 text-xs sm:text-sm text-white outline-none focus:border-white-25 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-white-45 uppercase tracking-wider mb-1.5">Corporate Email</label>
                  <input
                    type="email"
                    required
                    placeholder="marie@acme.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white-06 border border-white-12 rounded-xl py-3 px-4 text-xs sm:text-sm text-white outline-none focus:border-white-25 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-white-45 uppercase tracking-wider mb-1.5">Estimated Guest Count</label>
                <select
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  className="w-full bg-white-06 border border-white-12 rounded-xl py-3 px-4 text-xs sm:text-sm text-white outline-none focus:border-white-25 transition-all cursor-pointer"
                >
                  <option value="5-10" className="bg-neutral-950">5 to 10 guests</option>
                  <option value="10-25" className="bg-neutral-950">10 to 25 guests</option>
                  <option value="25-50" className="bg-neutral-950">25 to 50 guests</option>
                  <option value="50+" className="bg-neutral-950">50+ guests</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-white-45 uppercase tracking-wider mb-1.5">Scope & Requirements</label>
                <textarea
                  placeholder="Tell us about the desired location, preferred wine regions, culinary class concepts, or private châteaux desires..."
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-white-06 border border-white-12 rounded-xl py-3 px-4 text-xs sm:text-sm text-white outline-none focus:border-white-25 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-white text-black hover:bg-neutral-200 font-semibold text-xs sm:text-sm py-3 px-6 rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                Submit RFP Inquiry
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
