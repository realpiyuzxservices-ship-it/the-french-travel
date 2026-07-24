import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Compass, Sparkles, Star, HelpCircle, ChevronDown, Award, Crown, ShieldCheck, ArrowRight } from 'lucide-react';
import parisPontDesArts from '../assets/images/paris_pont_des_arts_1784483639369.jpg';
import testimonialParisCouple from '../assets/images/testimonial_paris_couple_1784484820401.jpg';
import testimonialRivieraCouple from '../assets/images/testimonial_riviera_couple_1784484834845.jpg';
import mariaCuratorPortrait from '../assets/images/maria_curator_portrait_1784482436749.jpg';

interface HomeViewProps {
  onStartPlanning: (prefilledEmail?: string) => void;
  setActiveTab: (tab: string) => void;
}

export default function HomeView({ onStartPlanning, setActiveTab }: HomeViewProps) {
  const [email, setEmail] = useState('');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      onStartPlanning(email);
    }
  };

  // AEO / FAQ Data
  const faqs = [
    {
      question: 'How are the French custom itineraries designed?',
      answer: 'Every journey is custom drafted from the ground up by Marie DuPont. We do not use ready-made templates or brochures. We schedule an initial personal video consultation to understand your cadence, historical interests, and dining preferences before securing private local coordinates.'
    },
    {
      question: 'Can you arrange private, after-hours access to historical landmarks?',
      answer: 'Yes. Thanks to our official license recognized by Atout France and our deep-rooted regional relations, we secure crowd-free access to major national museums, private family estates, historical wine cellars, and gated castles across the Loire Valley and Normandy.'
    },
    {
      question: 'What does your continuous, on-trip concierge service cover?',
      answer: 'While you travel, you have direct, real-time access to our English-speaking digital concierge hotline. Whether you need a spontaneous restaurant modification, a private chauffeur coordinate change, or local translation assistance, we handle everything instantly in the background.'
    },
    {
      question: 'How do custom itinerary curation fees and budgets work?',
      answer: 'We operate with 100% financial transparency. We charge a clear, upfront curation fee based on complexity, which includes all customized coordination, secure bookings, and local support. You receive a fully itemized budget breakdown with no hidden commissions.'
    }
  ];

  // Trust Case Studies
  const caseStudies = [
    {
      quote: "Marie transformed our dream of exploring Normandy and the Loire Valley into an absolute masterpiece. We bypassed every crowd, met authentic local estate owners, and slept in castles we didn't even know existed. Pure perfection.",
      author: "The Sterling Family",
      duration: "14-Day Custom Journey",
      regions: "Paris, Normandy & Loire Valley"
    },
    {
      quote: "The private yacht charter in Saint-Jean-Cap-Ferrat and the secret truffle orchard dinner in Provence were some of the most memorable moments of our lives. You simply cannot find these experiences in a brochure.",
      author: "Dr. Arthur & Elena Vance",
      duration: "10-Day Côte d'Azur Curation",
      regions: "French Riviera & Provence"
    }
  ];

  return (
    <div className="flex flex-col items-center w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-sans" id="home-view-container">
      
      {/* SECTION 1: HERO — Centered in airplane window, aligned bottom */}
      <section className="hero w-full min-h-screen flex flex-col items-center justify-end pt-28 pb-[18vh]" id="hero-section">

        {/* Eyebrow pill */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="eyebrow mb-6"
          id="hero-eyebrow"
        >
          Bespoke France &nbsp;·&nbsp; Since 2018
        </motion.div>

        {/* Large centered headline */}
        <h1 className="headline-xl text-white font-sans text-center mb-8" id="hero-headline">
          <span className="line block overflow-hidden">
            <motion.span
              initial={{ opacity: 0, y: "100%" }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
              className="block"
            >
              Live France
            </motion.span>
          </span>
          <span className="line block overflow-hidden">
            <motion.span
              initial={{ opacity: 0, y: "100%" }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.55 }}
              className="block"
            >
              Like You <em className="italic font-semibold text-white">Belong</em> Here
            </motion.span>
          </span>
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
          className="subtext text-white/70 font-normal mt-5 mb-8 text-center max-w-xl"
          id="hero-subtext"
        >
          Bespoke trips, private tours, and concierge service across France — crafted around you, not pulled from a brochure.
        </motion.p>

        {/* CTA pill */}
        <motion.form
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.85 }}
          onSubmit={handleSubmit}
          className="cta-pill"
          id="hero-cta-form"
        >
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="text-white"
            aria-label="Email address"
          />
          <button className="btn-solid" type="submit">
            Start Planning
          </button>
        </motion.form>
      </section>

      {/* BRAND MANIFESTO SECTION */}
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="w-full py-20 flex flex-col items-center border-t border-white/10"
        id="brand-manifesto-section"
      >
        {/* Brand partner logos */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5 mb-16 opacity-50 hover:opacity-85 transition-opacity max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] uppercase text-white font-sans">
            <Compass className="w-3.5 h-3.5 text-white shrink-0" /> RELAIS & CHÂTEAUX
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] uppercase text-white font-sans">
            <Sparkles className="w-3.5 h-3.5 text-white shrink-0" /> MICHELIN GUIDE
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] uppercase text-white font-sans">
            <Award className="w-3.5 h-3.5 text-white shrink-0" /> ATOUT CERTIFIED
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] uppercase text-white font-sans">
            <Crown className="w-3.5 h-3.5 text-white shrink-0" /> CHÂTEAUX ALLIANCE
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] uppercase text-white font-sans">
            <ShieldCheck className="w-3.5 h-3.5 text-white shrink-0" /> APST BONDED
          </div>
        </div>

        {/* Editorial headline */}
        <div className="text-center max-w-4xl mx-auto mb-16 px-4">
          <h2 className="text-[34px] sm:text-5xl md:text-[68px] font-light leading-[1.05] tracking-tight text-white">
            <span className="font-serif italic font-normal block mb-1">The French Travel</span>
            <span className="font-sans block">is not a traditional</span>
            <span className="font-sans block relative inline-block">
              travel agency<span className="text-[0.45em] absolute -top-[0.4em] -right-[0.85em] font-light font-sans">®</span>
            </span>
          </h2>
        </div>

        {/* Eiffel Tower image */}
        <div className="relative w-full max-w-[420px] mx-auto flex items-center justify-center mb-12 px-6 md:px-0" id="architectural-mockup-wrapper">
          <div className="relative w-full overflow-hidden border border-white/10 rounded-2xl glass-card shadow-2xl">
            <img 
              src="/paris_street_flag_1784483654022.jpg" 
              alt="Eiffel Tower" 
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity duration-500 mix-blend-screen"
            />
          </div>
        </div>
      </motion.section>

      {/* LOGO STRIP SECTION */}
      <motion.section
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="logo-section"
        aria-label="Licensed and recognized by"
      >
        <div className="logo-divider"></div>
        <div className="logo-label">Licensed &amp; Recognized By</div>
        <div className="marquee">
          <div className="marquee-track" id="marqueeTrack">
            <div className="logo-group">
              <a className="logo-item text-white hover:text-white/80" href="https://www.atout-france.fr" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24"><path d="M12 2 L14 9 L21 9 L15.5 13.2 L17.5 20 L12 15.8 L6.5 20 L8.5 13.2 L3 9 L10 9 Z"/></svg>
                Atout France
              </a>
              <a className="logo-item text-white hover:text-white/80" href="https://apst.travel/" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/></svg>
                APST
              </a>
              <a className="logo-item text-white hover:text-white/80" href="https://edv.travel/" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/></svg>
                Les Entreprises du Voyage
              </a>
              <a className="logo-item text-white hover:text-white/80" href="https://parisjetaime.com/eng/" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24"><path d="M12 2 L22 12 L12 22 L2 12 Z"/></svg>
                Office du Tourisme et des Congrès de Paris
              </a>
              <a className="logo-item text-white hover:text-white/80" href="https://www.greatfrance.fr" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 20 V4 h6 a5 5 0 0 1 0 10 H5 M11 14 L18 20"/></svg>
                GREAT France
              </a>
            </div>
            <div className="logo-group" aria-hidden="true">
              <a className="logo-item text-white hover:text-white/80" href="https://www.atout-france.fr" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24"><path d="M12 2 L14 9 L21 9 L15.5 13.2 L17.5 20 L12 15.8 L6.5 20 L8.5 13.2 L3 9 L10 9 Z"/></svg>
                Atout France
              </a>
              <a className="logo-item text-white hover:text-white/80" href="https://apst.travel/" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/></svg>
                APST
              </a>
              <a className="logo-item text-white hover:text-white/80" href="https://edv.travel/" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/></svg>
                Les Entreprises du Voyage
              </a>
              <a className="logo-item text-white hover:text-white/80" href="https://parisjetaime.com/eng/" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24"><path d="M12 2 L22 12 L12 22 L2 12 Z"/></svg>
                Office du Tourisme et des Congrès de Paris
              </a>
              <a className="logo-item text-white hover:text-white/80" href="https://www.greatfrance.fr" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 20 V4 h6 a5 5 0 0 1 0 10 H5 M11 14 L18 20"/></svg>
                GREAT France
              </a>
            </div>
          </div>
        </div>
      </motion.section>

      {/* CINEMATIC PARIS VISUAL */}
      <section className="w-full py-20 border-t border-white/10 text-left mt-8" id="paris-visual-showcase">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-7">
            <span className="text-[10px] font-bold tracking-[0.25em] text-white/50 uppercase block mb-3">Signature Focus</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light font-sans tracking-tight text-white">
              Parisian <span className="font-serif italic font-normal">Escapes.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 text-left lg:text-right">
            <p className="text-xs sm:text-sm text-white/40 max-w-md ml-auto leading-relaxed">
              Experience the Capital in rare, crowd-free elegance. Every reservation curated manually.
            </p>
          </div>
        </div>

        <div className="relative w-full overflow-hidden border border-white/10 rounded-3xl glass-card aspect-[21/9]">
          <img 
            src={parisPontDesArts}
            alt="Cinematic Paris Luxury Travel Vista" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 z-10">
            <span className="text-[10px] font-bold tracking-[0.2em] text-white/90 uppercase font-sans bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
              Exclusive 2026/2027 Bookings Open
            </span>
          </div>
        </div>
        <div className="w-full h-12"></div>
      </section>

      {/* TRAVEL DESIGN PHILOSOPHY */}
      <section className="w-full py-16 border-t border-white/10 text-left" id="curation-philosophy">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-stretch">
          <div className="md:col-span-4 relative overflow-hidden rounded-3xl border border-white/10 glass-card min-h-[320px] md:min-h-full">
            <img 
              src={mariaCuratorPortrait} 
              alt="Maria DuPont - Founder and Lead Travel Curator" 
              className="w-full h-full object-cover object-top opacity-90 hover:opacity-100 transition-opacity duration-500 absolute inset-0"
            />
          </div>

          <div className="md:col-span-8 glass-card-deep border border-white/10 rounded-3xl p-8 md:p-12 flex flex-col justify-between hover:border-white/20 transition-all duration-300">
            <div className="mb-10">
              <span className="text-[10px] font-bold tracking-[0.25em] text-blue-400 uppercase block mb-4">Core Philosophy</span>
              <p className="text-lg sm:text-2xl md:text-[26px] font-light leading-snug tracking-tight text-white uppercase font-sans">
                « We do not design standard tourist circuits. We choreograph rare personal connections—securing private castle doors, Michelin kitchen tables, and fluid 24/7 concierge pacing. »
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-8 mb-8">
              <div>
                <span className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight block">100%</span>
                <span className="text-[9px] font-mono font-medium text-white/40 uppercase tracking-widest block mt-1.5">Local Curator Network</span>
              </div>
              <div>
                <span className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight block">150+</span>
                <span className="text-[9px] font-mono font-medium text-white/40 uppercase tracking-widest block mt-1.5">Five-Star Journeys</span>
              </div>
              <div>
                <span className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight block">0</span>
                <span className="text-[9px] font-mono font-medium text-white/40 uppercase tracking-widest block mt-1.5">Hidden Commission Fees</span>
              </div>
            </div>

            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-white tracking-[0.2em] uppercase font-sans">— MARIA DUPONT</span>
              <span className="text-[9px] text-white/40 uppercase tracking-[0.15em] mt-0.5">Founder &amp; Lead Travel Designer</span>
            </div>
          </div>
        </div>
      </section>

      {/* OUR TESTIMONIALS */}
      <section className="w-full py-24 border-t border-white/10 text-center mb-8" id="client-case-studies">
        <span className="text-[10px] font-bold tracking-[0.25em] text-white/50 uppercase block mb-3">Verified Sentiment</span>
        <h2 className="text-3xl sm:text-4xl font-sans font-light text-white mb-4 leading-tight">Our Testimonials</h2>
        <p className="text-sm text-white/40 max-w-md mx-auto mb-16 font-light leading-relaxed">
          Trusted by 150+ travelers who experienced France like never before.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
          {caseStudies.map((cs, i) => (
            <div 
              key={i}
              className="rounded-3xl glass-card border border-white/10 hover:border-white/20 transition-all overflow-hidden flex flex-col h-full group"
            >
              <div className="relative w-full h-44 overflow-hidden">
                <img 
                  src={i === 0 ? testimonialParisCouple : testimonialRivieraCouple}
                  alt={cs.regions} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-75 group-hover:opacity-90 transition-opacity duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between gap-6">
                <div className="flex flex-col gap-4">
                  <div className="flex gap-1 justify-center">
                    {[...Array(5)].map((_, starIdx) => (
                      <Star key={starIdx} className="w-3 h-3 fill-white text-white shrink-0" />
                    ))}
                  </div>
                  <blockquote className="text-[13.5px] sm:text-sm text-white/90 font-light leading-relaxed italic text-center">
                    "{cs.quote}"
                  </blockquote>
                </div>
                
                <div className="flex flex-col items-center gap-1 pt-4 border-t border-white/10 text-xs">
                  <span className="font-bold text-white uppercase text-[9px] tracking-wider">{cs.author}</span>
                  <span className="text-white/40 text-[10px]">{cs.duration}</span>
                  <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] text-white/80 font-medium mt-1">
                    {cs.regions}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Centered CTA below testimonials */}
        <div className="flex flex-col items-center gap-4">
          <button
            onClick={() => {
              const el = document.getElementById('reviews');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-7 py-3 rounded-full bg-white text-black font-semibold text-xs tracking-wider uppercase hover:bg-neutral-200 transition-all cursor-pointer flex items-center gap-2"
          >
            Read More Reviews <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* FAQ SECTION */}
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="w-full py-20 border-t border-white/10"
        id="faq-section"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <HelpCircle className="w-6 h-6 text-white/30 mb-4" />
            <h2 className="text-3xl sm:text-4xl font-light font-sans tracking-tight text-white leading-tight">
              Frequently Asked <span className="font-serif italic font-normal">Questions.</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/40 mt-5 leading-relaxed font-light">
              Everything you need to know before your journey.
            </p>
          </div>

          <div className="lg:col-span-8 flex flex-col divide-y divide-white/10">
            {faqs.map((faq, i) => (
              <div key={i} className="py-5">
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full flex items-center justify-between text-left gap-4 group"
                  id={`faq-button-${i}`}
                >
                  <span className="text-sm sm:text-base font-light text-white group-hover:text-white/80 transition-colors">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-white/30 shrink-0 transition-transform duration-300 ${activeFaq === i ? 'rotate-180' : ''}`}
                  />
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: activeFaq === i ? 'auto' : 0, opacity: activeFaq === i ? 1 : 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="text-xs sm:text-sm text-white/50 leading-relaxed font-light pt-4 pb-2 max-w-2xl">
                    {faq.answer}
                  </p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

    </div>
  );
}
