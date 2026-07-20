import { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Quote, Search, SlidersHorizontal, ArrowUpRight } from 'lucide-react';
import { REVIEWS } from '../data';

export default function ReviewsView() {
  const [filterQuery, setFilterQuery] = useState('');
  const [selectedReview, setSelectedReview] = useState<string | null>(null);

  const filteredReviews = REVIEWS.filter(rev => 
    rev.author.toLowerCase().includes(filterQuery.toLowerCase()) ||
    rev.location.toLowerCase().includes(filterQuery.toLowerCase()) ||
    rev.tripType.toLowerCase().includes(filterQuery.toLowerCase()) ||
    rev.text.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-left" id="reviews-view-container">
      {/* Header */}
      <div className="max-w-3xl mb-16">
        <span className="text-[10px] font-bold tracking-[0.25em] text-white/45 uppercase block">Client Journeys</span>
        <h1 className="text-4xl sm:text-5xl font-light font-sans tracking-tight text-white mt-3">
          Our Testimonials
        </h1>
        <p className="text-sm sm:text-base text-white/70 mt-5 leading-relaxed font-light">
          Read transparent, verified testimonials from travelers who let local design expert Marie organize their French immersions. Zero compromise on local craft.
        </p>
      </div>

      {/* Review Filters & Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-10 pb-4 border-b border-white-08">
        <div className="w-full max-w-md p-1 rounded-none border border-white-12 flex items-center bg-neutral-900/30 focus-within:border-white-45 transition-all">
          <Search className="w-4 h-4 text-white-45 ml-4 shrink-0" />
          <input
            type="text"
            placeholder="Search reviews by region, client name, or keywords..."
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-xs sm:text-sm text-white px-3 py-3 placeholder-white-45 font-medium"
            id="reviews-filter-input"
          />
        </div>

        <div className="inline-flex items-center gap-2 text-xs text-white-45 font-medium shrink-0">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          Showing {filteredReviews.length} of {REVIEWS.length} client stories
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="reviews-grid">
        {filteredReviews.map((rev, idx) => {
          const isExpanded = selectedReview === rev.id;
          return (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className={`glass-card border p-8 flex flex-col justify-between transition-all cursor-pointer relative rounded-2xl ${
                isExpanded ? 'border-white/30 bg-white/5' : 'border-white/10 hover:border-white/25'
              }`}
              onClick={() => setSelectedReview(isExpanded ? null : rev.id)}
              id={`review-card-${rev.id}`}
            >
              <div>
                {/* Stars and date */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(rev.rating)].map((_, sIdx) => (
                      <Star key={sIdx} className="w-3.5 h-3.5 text-white fill-white stroke-[1.5]" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-white-45 uppercase tracking-wider">{rev.date}</span>
                </div>

                {/* Pull Quote Mark */}
                <Quote className="w-6 h-6 text-white-12 mt-6" />

                {/* Testimonial body */}
                <p className={`text-xs sm:text-sm text-white-70 leading-relaxed font-light mt-3 ${
                  isExpanded ? '' : 'line-clamp-4'
                }`}>
                  "{rev.text}"
                </p>

                {!isExpanded && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-white-45 mt-4 hover:text-white transition-colors">
                    Read full narrative <ArrowUpRight className="w-3 h-3" />
                  </span>
                )}
              </div>

              {/* Author Info */}
              <div className="mt-8 pt-4 border-t border-white-08">
                <h4 className="text-sm font-bold text-white tracking-wide uppercase">{rev.author}</h4>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-[11px] text-white-45 mt-1 font-medium">
                  <span>Resident of: {rev.location}</span>
                  <span className="font-bold text-white uppercase tracking-wider text-[9px]">{rev.tripType}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Dynamic Trust Stat Panel */}
      <div className="mt-20 glass-card border border-white/10 p-8 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full border border-white/10 glass-card flex items-center justify-center shrink-0">
            <Star className="w-5 h-5 text-white fill-white" />
          </div>
          <div className="text-left">
            <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-wider">Consistently Audited Five Stars</h3>
            <p className="text-xs text-white/45 mt-1 font-light">Every review is verified directly through APST and Atout France registration databases.</p>
          </div>
        </div>

        <div className="text-center sm:text-right shrink-0">
          <div className="text-3xl sm:text-4xl font-sans font-light text-white">100%</div>
          <div className="text-[9px] text-white/45 uppercase tracking-widest mt-1 font-bold">Satisfied Traveler Return Rate</div>
        </div>
      </div>

      {/* Centered CTA */}
      <div className="mt-12 flex flex-col items-center gap-4">
        <a
          href="mailto:contact@thefrenchtravel.fr"
          className="px-7 py-3 rounded-full bg-white text-black font-semibold text-xs tracking-wider uppercase hover:bg-neutral-200 transition-all cursor-pointer"
        >
          Plan Your Journey
        </a>
        <p className="text-xs text-white/30 font-light">or email us at contact@thefrenchtravel.fr</p>
      </div>
    </div>
  );
}
