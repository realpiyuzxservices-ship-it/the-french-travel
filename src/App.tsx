import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Mail, Phone, MapPin, Instagram } from 'lucide-react';

import Navigation from './components/Navigation';
import HomeView from './components/HomeView';
import ReviewsView from './components/ReviewsView';
import AboutView from './components/AboutView';
import JournalView from './components/JournalView';
import ContactView from './components/ContactView';
import ProcessView from './components/ProcessView';
import DestinationsView from './components/DestinationsView';
import BackgroundCanvas from './components/canvas/BackgroundCanvas';

import { BRAND_DETAILS } from './data';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [prefilledEmail, setPrefilledEmail] = useState('');
  const [prefilledDestination, setPrefilledDestination] = useState('');

  const handleStartPlanning = (email?: string) => {
    if (email) setPrefilledEmail(email);
    setPrefilledDestination('');
    setActiveTab('contact');
  };

  const handleSelectDestination = (destName: string) => {
    setPrefilledDestination(destName);
    setPrefilledEmail('');
    setActiveTab('contact');
  };

  const navigate = (tab: string) => {
    setActiveTab(tab);
    // Scroll the prototype-frame back to top on page change
    const frame = document.getElementById('prototype-frame');
    if (frame) frame.scrollTop = 0;
  };

  const isHome = activeTab === 'home';

  return (
    <div
      className="min-h-screen bg-transparent text-white flex flex-col items-center justify-center p-0 font-sans relative overflow-hidden"
      id="app-root-container"
    >
      {/* 3D Scrolling Background — always mounted, always visible */}
      <BackgroundCanvas />

      {/* Scrollable shell */}
      <div
        className="relative z-10 w-full h-screen bg-transparent flex flex-col overflow-y-auto overflow-x-hidden scrollbar-thin scroll-smooth"
        id="prototype-frame"
      >
        {/* Navigation */}
        <Navigation
          activeTab={activeTab}
          setActiveTab={navigate}
          onStartPlanning={() => handleStartPlanning()}
        />

        {/* Page content: landing page scrolls freely; inner pages are tab-switched */}
        <main className="flex-1">
          {isHome ? (
            /* ─── Landing page: single scrolling canvas ─── */
            <HomeView onStartPlanning={handleStartPlanning} setActiveTab={navigate} />
          ) : (
            /* ─── Inner pages: animated swap, no scroll bleed ─── */
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="min-h-screen pb-20"
              >
                {activeTab === 'reviews' && <ReviewsView />}
                {activeTab === 'journal' && <JournalView />}
                {activeTab === 'about'   && <AboutView />}
                {activeTab === 'process' && <ProcessView onStartPlanning={() => handleStartPlanning()} />}
                {activeTab === 'destinations' && <DestinationsView onSelectDestination={handleSelectDestination} />}
                {activeTab === 'contact' && (
                  <ContactView
                    prefilledEmail={prefilledEmail}
                    prefilledDestination={prefilledDestination}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </main>

        {/* Footer */}
        <footer className="w-full bg-black/30 backdrop-blur-xl border-t border-white/8 py-12 px-4 md:px-8" id="app-footer">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start text-left">
            {/* Logo & About */}
            <div className="md:col-span-4 flex flex-col gap-4">
              <button
                onClick={() => navigate('home')}
                className="flex items-center gap-2 text-white hover:opacity-80 transition-all cursor-pointer text-left self-start"
              >
                <Compass className="w-5 h-5 text-white stroke-[1.5]" />
                <span className="font-semibold text-base tracking-tight">{BRAND_DETAILS.name}</span>
              </button>
              <p className="text-xs text-white/45 max-w-sm leading-relaxed font-light">
                Bespoke private luxury journeys, custom local history guides, and English-speaking concierge coordinates across France. Live France like you belong here.
              </p>
              <span className="text-[10px] text-white/25 font-mono">
                IM075180056 &nbsp;·&nbsp; APST Bond &nbsp;·&nbsp; Established 2018
              </span>
            </div>

            {/* Contact */}
            <div className="md:col-span-4 flex flex-col gap-3">
              <h4 className="text-[10px] font-semibold text-white uppercase tracking-wider mb-1">Paris Headquarters</h4>
              <div className="flex items-start gap-2.5 text-xs text-white/45 font-light">
                <MapPin className="w-4 h-4 text-white/25 mt-0.5 shrink-0" />
                <span>{BRAND_DETAILS.address}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-white/45 font-light">
                <Phone className="w-4 h-4 text-white/25 shrink-0" />
                <a href={`tel:${BRAND_DETAILS.phone.replace(/\s+/g, '')}`} className="hover:text-white hover:underline transition-all">
                  {BRAND_DETAILS.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-white/45 font-light">
                <Mail className="w-4 h-4 text-white/25 shrink-0" />
                <a href={`mailto:${BRAND_DETAILS.email}`} className="hover:text-white hover:underline transition-all">
                  {BRAND_DETAILS.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-white/45 font-light">
                <Instagram className="w-4 h-4 text-white/25 shrink-0" />
                <a href={BRAND_DETAILS.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline transition-all">
                  @thefrenchtravel
                </a>
              </div>
            </div>

            {/* Sitemap */}
            <div className="md:col-span-4 flex flex-col gap-3">
              <h4 className="text-[10px] font-semibold text-white uppercase tracking-wider mb-1">Explore</h4>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-white/45 font-light">
                <button onClick={() => navigate('reviews')} className="text-left hover:text-white transition-all cursor-pointer">Testimonials</button>
                <button onClick={() => navigate('journal')} className="text-left hover:text-white transition-all cursor-pointer">Marie's Journal</button>
                <button onClick={() => navigate('about')}   className="text-left hover:text-white transition-all cursor-pointer">About Marie</button>
                <button onClick={() => navigate('contact')} className="text-left hover:text-white font-medium text-white/70 transition-all cursor-pointer">Plan Your Journey →</button>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto border-t border-white/8 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-white/25">
            <span>© {new Date().getFullYear()} The French Travel. All rights reserved.</span>
            <span className="font-light tracking-wide text-center sm:text-right">
              Crafted with visual precision · Cinematic 3D Design
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
