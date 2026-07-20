import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Landmark, Compass, UtensilsCrossed, Milestone, Check, ArrowRight } from 'lucide-react';
import { TOUR_TABS } from '../data';

interface ToursViewProps {
  onSelectTour: (tourTitle: string) => void;
}

export default function ToursView({ onSelectTour }: ToursViewProps) {
  const [activeTab, setActiveTab] = useState('museum');

  const getIcon = (id: string) => {
    switch (id) {
      case 'museum': return <Landmark className="w-3.5 h-3.5" />;
      case 'district': return <Compass className="w-3.5 h-3.5" />;
      case 'gourmet': return <UtensilsCrossed className="w-3.5 h-3.5" />;
      case 'daytrips': return <Milestone className="w-3.5 h-3.5" />;
      default: return <Landmark className="w-3.5 h-3.5" />;
    }
  };

  const activeTourData = TOUR_TABS.find(t => t.id === activeTab) || TOUR_TABS[0];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left" id="tours-view-container">
      {/* Header */}
      <div className="max-w-3xl mb-12">
        <span className="text-[10px] font-bold tracking-[0.25em] text-white-45 uppercase block">Private Experiences</span>
        <h1 className="text-4xl sm:text-5xl font-light font-serif tracking-tight text-white mt-3">
          Private Excursions in Paris
        </h1>
        <p className="text-sm sm:text-base text-white-70 mt-5 leading-relaxed font-light">
          Unlock Paris alongside hand-picked historians, professional sommeliers, and baking maestros. No crowds, no static scripts — fully bespoke private memories.
        </p>
      </div>

      {/* Tabs list selector */}
      <div className="flex flex-wrap gap-2.5 mb-10 pb-2 border-b border-white-08" id="tours-tabs-list">
        {TOUR_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-none text-[10px] font-bold uppercase tracking-wider cursor-pointer border transition-all ${
                isActive 
                  ? 'bg-white text-black border-white' 
                  : 'bg-transparent text-white-70 hover:bg-white-06 border-white-12'
              }`}
              id={`tour-tab-btn-${tab.id}`}
            >
              {getIcon(tab.id)}
              <span>{tab.title}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Tab content display */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: -5 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 5 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
          id="tours-content-panel"
        >
          {/* Main Info */}
          <div className="lg:col-span-7 flex flex-col justify-between glass-card p-8 rounded-none border border-white-08 bg-black">
            <div>
              <span className="text-[9px] font-bold tracking-[0.2em] text-white-45 uppercase block">{activeTourData.tagline}</span>
              <h2 className="text-2xl sm:text-3xl font-serif font-light text-white tracking-tight mt-2">{activeTourData.title}</h2>
              <p className="text-xs sm:text-sm text-white-70 leading-relaxed font-light mt-4">
                {activeTourData.description}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white-08 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-[9px] text-white-45 uppercase tracking-wider block font-bold">Group Sizes Available</span>
                <span className="text-xs sm:text-sm text-white font-medium">Private (1 to 10 guests)</span>
              </div>
              <button
                onClick={() => onSelectTour(activeTourData.title)}
                className="w-full sm:w-auto bg-white text-black hover:bg-neutral-200 text-[10px] font-bold uppercase tracking-widest py-3 px-6 rounded-none transition-all cursor-pointer inline-flex items-center justify-center gap-2"
                id="tour-book-trigger"
              >
                Request Private {activeTourData.title}
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>

          {/* Highlights checklist */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-neutral-950 border border-white-08 p-8 rounded-none">
            <div>
              <h3 className="text-[10px] font-bold text-white uppercase tracking-wider mb-6">Premium Inclusions</h3>
              <div className="flex flex-col gap-4">
                {activeTourData.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-white-70 font-light leading-relaxed">
                    <div className="w-4 h-4 rounded-none border border-white-12 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 text-white" />
                    </div>
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 p-4 bg-neutral-900/40 border border-white-08 rounded-none">
              <span className="text-[9px] font-bold text-white-45 uppercase tracking-widest block">Exclusive Feature</span>
              <p className="text-[11px] sm:text-xs text-white-70 mt-1.5 leading-normal font-light">
                All tours include skip-the-line ticketing, priority security checks, and direct coordination with our dedicated travel concierge during your day.
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
