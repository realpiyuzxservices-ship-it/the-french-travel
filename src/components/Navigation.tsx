import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onStartPlanning: () => void;
}

export default function Navigation({ activeTab, setActiveTab, onStartPlanning }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'process', label: 'How it works' },
    { id: 'destinations', label: 'Destinations' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'journal', label: 'Journal' }
  ];

  return (
    <header className="relative z-50 py-6 px-4 md:px-12 max-w-7xl mx-auto w-full">
      <div className="flex items-center justify-between gap-4">
        {/* Wordmark */}
        <button 
          onClick={() => setActiveTab('home')}
          className="hover:opacity-95 transition-all cursor-pointer text-left whitespace-nowrap"
          id="nav-logo"
        >
          <span className="font-serif italic text-white/95 text-[19px] mr-1.5 select-none">The</span>
          <span className="font-sans font-semibold text-[15.5px] tracking-wide text-white select-none">
            french tra<span className="relative inline-block text-white">v<span className="absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#e52521] rounded-full"></span></span>el.
          </span>
        </button>

        {/* Desktop Nav Pill */}
        <nav className="hidden lg:flex nav-pill" id="nav-desktop-pill">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`text-[13.5px] font-medium tracking-[0.01em] transition-all cursor-pointer relative ${
                  isActive ? 'text-white' : 'text-white/70 hover:text-white'
                }`}
                id={`nav-item-${item.id}`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={onStartPlanning}
            className="hidden sm:inline-block btn-solid"
            id="nav-cta-desktop"
          >
            Start Planning
          </button>

          {/* Hamburger Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-full border border-white/15 text-white hover:bg-neutral-950 transition-all cursor-pointer bg-black/40 backdrop-blur-sm"
            id="nav-mobile-toggle"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-4 h-4 text-white" /> : <Menu className="w-4 h-4 text-white" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Using fixed and relative boundaries to completely prevent overlaps) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 left-4 right-4 w-[calc(100%-2rem)] max-w-md mx-auto py-6 px-5 rounded-3xl bg-neutral-950 border border-white/15 flex flex-col gap-4 lg:hidden z-50 shadow-2xl"
            id="nav-mobile-drawer"
          >
            <div className="flex flex-col gap-1">
              <button
                onClick={() => {
                  setActiveTab('home');
                  setIsOpen(false);
                }}
                className={`text-left text-sm font-medium py-3 px-4 rounded-xl transition-all cursor-pointer ${
                  activeTab === 'home' ? 'bg-white/15 text-white' : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                Home
              </button>
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsOpen(false);
                    }}
                    className={`text-left text-sm font-medium py-3 px-4 rounded-xl transition-all cursor-pointer ${
                      isActive ? 'bg-white/15 text-white' : 'text-white/80 hover:bg-white/10 hover:text-white'
                    }`}
                    id={`nav-mobile-item-${item.id}`}
                  >
                    {item.label}
                  </button>
                );
              })}
              {/* Additional Pages */}
              {['about', 'aeo'].map((tabId) => (
                <button
                  key={tabId}
                  onClick={() => {
                    setActiveTab(tabId);
                    setIsOpen(false);
                  }}
                  className={`text-left text-sm font-medium py-3 px-4 rounded-xl transition-all cursor-pointer ${
                    activeTab === tabId ? 'bg-white/15 text-white' : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {tabId === 'about' ? 'About & Marie' : 'AEO Schema'}
                </button>
              ))}
            </div>
            
            <hr className="border-white/10 my-1" />
            
            <button
              onClick={() => {
                onStartPlanning();
                setIsOpen(false);
              }}
              className="w-full btn-solid py-3"
              id="nav-cta-mobile"
            >
              Start Planning
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
