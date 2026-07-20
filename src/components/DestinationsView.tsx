import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Calendar, Clock, Check, ArrowRight, X, Sparkles, Heart, Compass, Compass as CompassIcon } from 'lucide-react';
import { DESTINATIONS } from '../data';
import { Destination } from '../types';

interface DestinationsViewProps {
  onSelectDestination: (destName: string) => void;
}

export default function DestinationsView({ onSelectDestination }: DestinationsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');
  const [selectedDest, setSelectedDest] = useState<Destination | null>(null);

  const getTagsForDestination = (destId: string): string[] => {
    switch (destId) {
      case 'paris': return ['Gastronomy', 'History'];
      case 'normandy': return ['Coast', 'History'];
      case 'champagne': return ['Gastronomy'];
      case 'provence': return ['Nature', 'Gastronomy'];
      case 'french-riviera': return ['Coast', 'Nature'];
      case 'loire-valley': return ['History'];
      case 'bordeaux': return ['Gastronomy', 'Coast'];
      default: return [];
    }
  };

  const categories = ['All', 'History', 'Gastronomy', 'Coast', 'Nature'];

  const filteredDestinations = DESTINATIONS.filter(dest => {
    const matchesSearch = 
      dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.highlights.some(h => h.toLowerCase().includes(searchQuery.toLowerCase()));
    
    if (selectedTag === 'All') return matchesSearch;
    const tags = getTagsForDestination(dest.id);
    return matchesSearch && tags.includes(selectedTag);
  });

  return (
    <div className="w-full text-left bg-transparent text-white relative overflow-hidden" id="destinations-view-container">
      
      {/* SECTION 1: CINEMATIC PARALLAX HERO — blends with 3D canvas */}
      <section className="w-full min-h-screen flex flex-col items-center justify-end pt-28 pb-[18vh]" id="destinations-hero">
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-4"
          >
            <CompassIcon className="w-3.5 h-3.5 text-white/60" />
            <span className="text-[9px] font-mono font-semibold tracking-[0.25em] text-white/80 uppercase">Curated France Hubs</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="headline-xl font-light font-sans tracking-tight max-w-4xl leading-[0.95]"
          >
            Bespoke <span className="font-serif italic font-normal">French Regions</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="subtext text-white/70 font-normal mt-5 mb-8 text-center max-w-xl"
          >
            Discover regions hand-crafted and organized for you by Marie. From the chalk-excavated champagne cellars to private catamarans on the Riviera.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <button 
              onClick={() => onSelectDestination('Custom Itinerary')}
              className="px-8 py-3 rounded-full bg-white text-black font-semibold text-xs tracking-wider uppercase hover:bg-neutral-200 transition-all cursor-pointer flex items-center gap-2"
            >
              Start Planning <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* FILTER & SEARCH BAR SECTION */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-12 relative z-20 mb-16" id="filters-container">
        <div className="bg-neutral-950/90 backdrop-blur-xl border border-white/10 p-6 sm:p-8 rounded-[24px] shadow-2xl flex flex-col lg:flex-row gap-6 justify-between items-center">
          
          <div className="flex flex-wrap gap-2 justify-center lg:justify-start w-full lg:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedTag(cat)}
                className={`px-4 py-2 rounded-full text-[10px] sm:text-xs font-sans uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                  selectedTag === cat
                    ? 'bg-white text-black font-semibold shadow-md'
                    : 'bg-white/5 border border-white/5 text-white/50 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="w-full lg:max-w-md p-1 rounded-full border border-white/10 flex items-center bg-black/60 focus-within:border-white/30 transition-all">
            <Search className="w-4 h-4 text-white/40 ml-4 shrink-0" />
            <input
              type="text"
              placeholder="Search regions, cities, sights..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none text-xs sm:text-sm text-white px-3 py-2.5 placeholder-white/40 font-light"
              id="destinations-search-input"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="p-1.5 rounded-full border border-white/5 hover:border-white/20 text-white/40 hover:text-white mr-1 cursor-pointer transition-all"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* THE DESTINATIONS GRID */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32" id="grid-container">
        {filteredDestinations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10" id="destinations-grid">
            {filteredDestinations.map((dest, index) => (
              <motion.div
                key={dest.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="group relative h-[440px] rounded-[32px] overflow-hidden border border-white/10 bg-neutral-950 flex flex-col justify-end p-6 sm:p-8 hover:border-white/30 hover:shadow-3xl transition-all duration-500"
                id={`dest-card-${dest.id}`}
              >
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <motion.img 
                    src={dest.image} 
                    alt={dest.name} 
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-85 group-hover:scale-105 transition-all duration-700 ease-[0.16, 1, 0.3, 1]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent"></div>
                </div>

                <div className="absolute top-6 left-6 flex flex-wrap gap-1.5 z-10">
                  {getTagsForDestination(dest.id).map(tag => (
                    <span key={tag} className="px-2.5 py-1 rounded-full bg-black/60 border border-white/10 backdrop-blur-sm text-[8px] font-mono font-medium uppercase tracking-widest text-white/70">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="relative z-10 w-full flex flex-col">
                  <div className="flex items-center gap-3 mb-3 text-[9px] font-mono font-semibold tracking-wider text-white/50 uppercase">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-white/40" />
                      {dest.idealDuration}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-white/20"></span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-white/40" />
                      {dest.bestTime}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-sans font-light tracking-tight text-white leading-tight">
                    {dest.name}
                  </h3>
                  
                  <p className="text-xs text-white/40 italic font-serif mt-1 font-medium tracking-wide">
                    "{dest.tagline}"
                  </p>

                  <p className="text-xs sm:text-sm text-white/75 mt-3 line-clamp-2 leading-relaxed font-light">
                    {dest.description}
                  </p>

                  <div className="flex gap-2.5 mt-6 pt-5 border-t border-white/10">
                    <button
                      onClick={() => setSelectedDest(dest)}
                      className="flex-1 border border-white/15 text-white text-[9px] font-mono font-bold uppercase tracking-widest py-3 px-4 rounded-full transition-all cursor-pointer text-center bg-black/40 backdrop-blur-sm hover:bg-white hover:text-black hover:border-white"
                      id={`dest-details-btn-${dest.id}`}
                    >
                      Details
                    </button>
                    <button
                      onClick={() => onSelectDestination(dest.name)}
                      className="flex-1 bg-white text-black hover:bg-neutral-200 text-[9px] font-mono font-bold uppercase tracking-widest py-3 px-4 rounded-full transition-all cursor-pointer inline-flex items-center justify-center gap-1 shadow-lg"
                      id={`dest-plan-btn-${dest.id}`}
                    >
                      Plan Trip
                      <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 border border-white/10 rounded-[32px] p-8 max-w-lg mx-auto bg-neutral-950"
          >
            <Compass className="w-10 h-10 text-white/30 mx-auto mb-4" />
            <p className="text-sm text-white/55 font-light leading-relaxed">No matching destinations found under "{selectedTag}" matching "{searchQuery}". Let's start with a completely customized itinerary instead.</p>
            <button
              onClick={() => onSelectDestination('Custom Itinerary')}
              className="bg-white text-black text-[10px] font-mono font-bold uppercase tracking-widest py-3 px-6 rounded-full mt-6 hover:bg-neutral-200 transition-all cursor-pointer"
            >
              Start Bespoke Plan
            </button>
          </motion.div>
        )}
      </section>

      {/* OVERLAY MODAL: IMMERSIVE DETAIL DRAWER */}
      <AnimatePresence>
        {selectedDest && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md">
            <div className="absolute inset-0 cursor-pointer" onClick={() => setSelectedDest(null)}></div>
            
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-4xl bg-neutral-950 border border-white/15 rounded-[32px] overflow-hidden relative max-h-[92vh] flex flex-col md:flex-row shadow-2xl z-10"
              id="dest-detail-modal"
            >
              <button
                onClick={() => setSelectedDest(null)}
                className="absolute top-6 right-6 p-2 rounded-full border border-white/10 bg-black/60 backdrop-blur-md text-white/60 hover:text-white cursor-pointer transition-all z-20"
                aria-label="Close details"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-full md:w-1/2 relative h-[240px] md:h-auto min-h-[240px]">
                <img 
                  src={selectedDest.image} 
                  alt={selectedDest.name} 
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-neutral-950 via-transparent to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent"></div>
                
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[9px] font-mono font-bold text-white/50 uppercase tracking-[0.25em] block mb-1">Featured Location</span>
                  <h2 className="text-3xl sm:text-4xl font-sans font-light text-white tracking-tight leading-none">{selectedDest.name}</h2>
                  <p className="text-xs text-white/40 italic font-serif mt-1 font-medium">"{selectedDest.tagline}"</p>
                </div>
              </div>

              <div className="w-full md:w-1/2 p-6 sm:p-10 overflow-y-auto flex flex-col justify-between max-h-[60vh] md:max-h-[90vh]">
                
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/5 p-4 border border-white/5 rounded-2xl flex flex-col justify-between">
                      <span className="block text-[8px] font-mono font-bold text-white/40 uppercase tracking-widest">Ideal Length</span>
                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-white font-medium mt-1">
                        <Clock className="w-4 h-4 text-white/50" />
                        {selectedDest.idealDuration}
                      </span>
                    </div>
                    <div className="bg-white/5 p-4 border border-white/5 rounded-2xl flex flex-col justify-between">
                      <span className="block text-[8px] font-mono font-bold text-white/40 uppercase tracking-widest">Best Season</span>
                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-white font-medium mt-1">
                        <Calendar className="w-4 h-4 text-white/50" />
                        {selectedDest.bestTime}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-[10px] font-mono font-bold text-white/40 uppercase tracking-widest mb-2.5">Curation Concept</h4>
                    <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light font-sans">
                      {selectedDest.longDescription || selectedDest.description}
                    </p>
                  </div>

                  {selectedDest.localSecret && (
                    <div className="bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-500/20 p-5 rounded-2xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-3 opacity-15">
                        <Sparkles className="w-8 h-8 text-amber-400" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-[8px] font-mono font-semibold text-amber-400 uppercase tracking-widest mb-2">
                        <Sparkles className="w-3 h-3" />
                        Marie's Local Recommendation
                      </span>
                      <p className="text-xs text-white/80 leading-relaxed font-serif italic">
                        « {selectedDest.localSecret} »
                      </p>
                    </div>
                  )}

                  <div>
                    <h4 className="text-[10px] font-mono font-bold text-white/40 uppercase tracking-widest mb-3">Highlights We Choreograph</h4>
                    <div className="flex flex-col gap-2.5">
                      {selectedDest.highlights.map((highlight, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-2.5 text-xs text-white/70 font-light">
                          <Check className="w-4 h-4 text-white mt-0.5 shrink-0 bg-white/10 rounded-full p-0.5" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-white/5 mt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="text-left w-full sm:w-auto">
                    <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest block">Design proposal</span>
                    <span className="block text-xs text-white font-medium mt-0.5">24h - 48h Delivery with Marie</span>
                  </div>
                  <button
                    onClick={() => {
                      onSelectDestination(selectedDest.name);
                      setSelectedDest(null);
                    }}
                    className="w-full sm:w-auto bg-white text-black hover:bg-neutral-200 text-[10px] font-mono font-bold uppercase tracking-widest py-3 px-6 rounded-full transition-all cursor-pointer inline-flex items-center justify-center gap-2 shadow-lg shrink-0"
                  >
                    Draft {selectedDest.name} Itinerary
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
