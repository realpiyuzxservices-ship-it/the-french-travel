import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, ArrowRight, Award, Clock, Sparkles, CheckCircle2, DollarSign, BookOpen } from 'lucide-react';
import { FAQS } from '../data';

interface ProcessViewProps {
  onStartPlanning: () => void;
}

export default function ProcessView({ onStartPlanning }: ProcessViewProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  const stepRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ];

  // Bind scroll to #prototype-frame, not window
  useEffect(() => {
    const frame = document.getElementById('prototype-frame');
    if (!frame) return;

    const handleScroll = () => {
      const scrollPosition = frame.scrollTop + frame.clientHeight * 0.45;
      let currentActive = 0;
      for (let i = 0; i < stepRefs.length; i++) {
        const el = stepRefs[i].current;
        if (el && el.offsetTop <= scrollPosition) {
          currentActive = i;
        }
      }
      setActiveStep(currentActive);
    };

    frame.addEventListener('scroll', handleScroll, { passive: true });
    setTimeout(handleScroll, 100);
    return () => frame.removeEventListener('scroll', handleScroll);
  }, []);

  const steps = [
    {
      num: "01",
      title: "Inquiry & Consultation",
      subtitle: "Share Your Vision",
      description: "Submit our short, curated travel questionnaire detailing your preferred dates, party size, and travel style. Marie schedules a personalized consultation to understand the emotional and practical goals of your trip.",
      tip: "Marie responds personally within 24 hours.",
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80",
      graphicContent: (
        <div className="flex flex-col h-full justify-between p-6 glass-card border border-white/10 rounded-2xl">
          <div>
            <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-white/40 block mb-2">Stage 01 / Connection</span>
            <h4 className="text-sm font-semibold tracking-tight text-white uppercase">Consultation Brief</h4>
            <div className="mt-4 space-y-2 text-[11px] font-light text-white/60">
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span>Party Size:</span>
                <span className="text-white font-mono">2 – 6 Guests</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span>Destinations:</span>
                <span className="text-white font-mono">Loire & Paris</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span>Pacing:</span>
                <span className="text-white font-mono">Deliberate, Editorial</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-4 p-3 bg-white/5 border border-white/5 rounded-xl">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="text-[10px] text-white/80 font-light">Custom Questionnaire unlocked instantly.</span>
          </div>
        </div>
      )
    },
    {
      num: "02",
      title: "Bespoke Trip Crafting",
      subtitle: "The €300 Travel Design Fee",
      description: "Our non-refundable €300 design fee allows us to operate without conflicting commissions. This covers dedicated researching hours, direct custom concierge outreach, locking in the finest guides, and infinite route mapping revisions.",
      tip: "We work strictly in your interest, securing direct local pricing.",
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
      highlight: true,
      graphicContent: (
        <div className="flex flex-col h-full justify-between p-6 glass-card border border-amber-500/20 rounded-2xl bg-gradient-to-br from-amber-500/10 to-transparent">
          <div>
            <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-amber-400 block mb-2">Stage 02 / Transparency</span>
            <h4 className="text-sm font-semibold tracking-tight text-white uppercase">Trip Architect License</h4>
            <p className="text-[10px] text-white/50 leading-relaxed font-light mt-2">
              Our travel design fee represents dedicated, conflict-free architecture hours. No hidden markups.
            </p>
          </div>
          <div className="mt-4 p-4 bg-black/40 border border-white/5 rounded-xl flex items-center justify-between">
            <span className="text-[11px] text-white/80 font-medium">Design Fee:</span>
            <span className="text-lg font-mono font-bold text-white">€300</span>
          </div>
        </div>
      )
    },
    {
      num: "03",
      title: "Detailed Proposal & Refinement",
      subtitle: "Crafting to Perfection",
      description: "Explore a rich, bespoke digital itinerary outlining curated lodging, private chauffeured transfers, and unique daily excursions. We refine the timing, routes, and specific activities side-by-side with you until it aligns beautifully.",
      tip: "Iterate as much as needed; perfection requires collaboration.",
      image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80",
      graphicContent: (
        <div className="flex flex-col h-full justify-between p-6 glass-card border border-white/10 rounded-2xl">
          <div>
            <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-white/40 block mb-2">Stage 03 / Refinement</span>
            <h4 className="text-sm font-semibold tracking-tight text-white uppercase">Interactive Route Mapping</h4>
            <div className="relative mt-4 flex items-center gap-3">
              <div className="flex flex-col items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-white"></span>
                <span className="w-0.5 h-8 border-r border-dashed border-white/25"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-white/40"></span>
              </div>
              <div className="flex flex-col text-[10px] gap-4 font-light text-white/70">
                <span className="font-medium text-white">Paris (Louvre VIP & Secret Marais)</span>
                <span>Loire Valley (Renaissance Castles & Balloons)</span>
              </div>
            </div>
          </div>
          <span className="text-[9px] font-mono text-white/40 block mt-4">Direct feedback chat powered by Marie.</span>
        </div>
      )
    },
    {
      num: "04",
      title: "Booking & Roadbook Delivery",
      subtitle: "Seamless Execution",
      description: "Once approved, we secure all lodging, train bookings, museum entries, and guide reservations. Before you depart, you receive a beautiful, meticulously detailed Digital & Physical Roadbook filled with daily walkthroughs, recommendations, and direct 24/7 concierge support.",
      tip: "Your private key to France, loaded with maps and contacts.",
      image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
      graphicContent: (
        <div className="flex flex-col h-full justify-between p-6 glass-card border border-white/10 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3 opacity-5">
            <BookOpen className="w-24 h-24 text-white" />
          </div>
          <div>
            <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-white/40 block mb-2">Stage 04 / Journey</span>
            <h4 className="text-sm font-semibold tracking-tight text-white uppercase flex items-center gap-1.5">
              The French Roadbook
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            </h4>
            <p className="text-[10px] text-white/60 leading-relaxed font-light mt-2">
              A bespoke physical journal detailing local addresses, custom maps, train tickets, and curated historical notes.
            </p>
          </div>
          <div className="flex items-center gap-2 mt-4 p-3 bg-white/5 border border-white/5 rounded-xl">
            <Clock className="w-4 h-4 text-white/55 shrink-0" />
            <span className="text-[10px] text-white/80 font-light">24/7 Instant concierge line active.</span>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="w-full text-white text-left relative overflow-hidden" id="process-view-container">

      {/* HERO */}
      <section className="relative py-20 border-b border-white/10" id="process-hero">
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md w-fit mb-5"
            >
              <Award className="w-3.5 h-3.5 text-white/60" />
              <span className="text-[9px] font-mono font-semibold tracking-[0.25em] text-white/80 uppercase">How It Works</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-light font-sans tracking-tight leading-tight text-white"
            >
              Trip Architecture &amp; <span className="font-serif italic font-normal">Fees</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xs sm:text-base text-white/60 mt-5 leading-relaxed font-light"
            >
              We choreograph your travel to the highest standards with absolute transparency — no hidden package commissions. Our €300 design fee guarantees that we serve solely your vision.
            </motion.p>
          </div>
        </div>
      </section>

      {/* INTERACTIVE SPLIT SCROLL TIMELINE */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24" id="timeline-scroll-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left — Sticky graphic */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 hidden lg:flex flex-col gap-6" id="sticky-graphic-col">
            <div className="relative h-[360px] w-full rounded-[32px] overflow-hidden border border-white/15 glass-card-deep p-1 shadow-2xl">
              <AnimatePresence mode="wait">
                {steps.map((step, idx) => {
                  if (idx !== activeStep) return null;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.96, y: 15 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96, y: -15 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 flex flex-col p-8 justify-between h-full"
                    >
                      <div className="absolute inset-0 z-0">
                        <img
                          src={step.image}
                          alt={step.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover opacity-20 filter saturate-[0.15]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/70"></div>
                      </div>

                      <div className="relative z-10 flex items-center justify-between">
                        <span className="text-[9px] font-mono font-bold tracking-widest text-white/30 uppercase">
                          Curation Base / {step.num}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-mono font-bold text-white/60">
                          Active
                        </span>
                      </div>

                      <div className="relative z-10 w-full h-[190px] mt-2">
                        {step.graphicContent}
                      </div>

                      <div className="relative z-10 text-[10px] text-white/50 italic flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        <span>Marie's Tip: {step.tip}</span>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            <div className="flex gap-2.5 justify-center">
              {steps.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-500 ${idx === activeStep ? 'w-8 bg-white' : 'w-2 bg-white/20'}`}
                />
              ))}
            </div>
          </div>

          {/* Right — Scrolling narrative */}
          <div className="lg:col-span-7 flex flex-col gap-12 sm:gap-20 relative pl-4 sm:pl-8" id="narrative-scrolling-col">
            <div className="absolute left-0 top-4 bottom-4 w-[2px] bg-white/10 z-0">
              <div
                className="absolute top-0 left-[-2px] w-[6px] bg-gradient-to-b from-blue-600 via-cyan-400 to-blue-500 blur-[6px] opacity-80 transition-all duration-500"
                style={{ height: `${((activeStep + 1) / steps.length) * 100}%` }}
              />
              <div
                className="absolute top-0 left-0 w-full bg-gradient-to-b from-blue-400 via-cyan-300 to-blue-500 transition-all duration-300 shadow-[0_0_12px_rgba(59,130,246,0.8)]"
                style={{ height: `${((activeStep + 1) / steps.length) * 100}%` }}
              />
            </div>

            {steps.map((step, idx) => {
              const isActive = idx === activeStep;
              return (
                <div
                  key={idx}
                  ref={stepRefs[idx]}
                  className={`flex flex-col relative pl-6 sm:pl-10 transition-all duration-500 z-10 ${isActive ? 'opacity-100' : 'opacity-40'}`}
                  id={`process-step-${step.num}`}
                >
                  <div className={`absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full transition-all duration-500 border ${
                    isActive
                      ? 'bg-cyan-300 border-blue-400 scale-125 shadow-[0_0_15px_rgba(56,189,248,1)]'
                      : 'bg-neutral-800 border-white/20'
                  }`} />

                  {/* Mobile graphic */}
                  <div className="lg:hidden w-full h-[220px] rounded-2xl overflow-hidden border border-white/10 mb-6 glass-card p-4">
                    {step.graphicContent}
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-3xl sm:text-4xl font-mono font-bold text-white/25">{step.num}</span>
                    <div>
                      <h3 className={`text-lg sm:text-xl font-sans font-medium tracking-tight ${step.highlight ? 'text-amber-300' : 'text-white'}`}>
                        {step.title}
                      </h3>
                      <p className="text-[10px] text-white/45 font-mono font-bold uppercase tracking-widest mt-0.5">
                        {step.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light mt-5">
                    {step.description}
                  </p>

                  <div className="flex items-center gap-2 mt-4 text-[11px] text-white/50 glass-card p-3 rounded-xl border border-white/10 w-fit">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Marie's Tip: {step.tip}</span>
                  </div>

                  {step.highlight && (
                    <div className="mt-6 p-5 rounded-2xl glass-card border border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-white/5 border border-white/10 rounded-xl">
                          <DollarSign className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <span className="text-[9px] font-mono text-white/45 uppercase tracking-widest block font-bold">Absolute Value Guarantee</span>
                          <span className="text-xs text-white/80 font-light mt-0.5 block">No hidden kickbacks from properties.</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono font-bold text-white bg-white/10 px-3 py-1.5 rounded-md uppercase tracking-wider">
                        100% Unbiased
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full py-16 border-t border-white/10" id="cta-itinerary-section">
        <div className="w-full max-w-4xl mx-auto glass-card border border-white/10 rounded-[32px] p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-sans font-light text-white tracking-tight">Ready to begin your draft itinerary?</h3>
            <p className="text-xs sm:text-sm text-white/40 mt-1.5 font-light">Submit your details to receive an initial high-level custom consultation with Marie.</p>
          </div>
          <button
            onClick={onStartPlanning}
            className="w-full md:w-auto bg-white text-black hover:bg-neutral-200 font-bold text-[10px] font-mono uppercase tracking-widest py-4 px-8 rounded-full inline-flex items-center justify-center gap-2 cursor-pointer transition-all shrink-0 shadow-xl"
          >
            Start Consultation
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      </section>

      {/* FAQs */}
      <section className="w-full max-w-3xl mx-auto px-4 py-20" id="process-faq-section">
        <div className="text-center mb-12">
          <HelpCircle className="w-5 h-5 text-white/30 mx-auto mb-3" />
          <h2 className="text-2xl sm:text-3xl font-sans font-light text-white tracking-tight">Frequently Asked Questions</h2>
          <p className="text-xs sm:text-sm text-white/40 mt-2 font-light">Everything you need to know about pricing, logistics, and planning.</p>
        </div>

        <div className="flex flex-col gap-4">
          {FAQS.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="glass-card border border-white/10 rounded-2xl overflow-hidden transition-all duration-300"
                id={`faq-item-${index}`}
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/5 transition-all"
                >
                  <span className="text-sm sm:text-base font-sans font-light text-white tracking-wide">{faq.question}</span>
                  <ChevronDown className={`w-4 h-4 text-white/40 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-6 pb-5 text-xs sm:text-sm text-white/70 leading-relaxed font-light border-t border-white/5 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
