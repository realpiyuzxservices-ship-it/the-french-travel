import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Calendar, Clock, ArrowLeft, ArrowUpRight } from 'lucide-react';
import { JOURNAL_POSTS } from '../data';
import { JournalPost } from '../types';

export default function JournalView() {
  const [activePost, setActivePost] = useState<JournalPost | null>(null);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left" id="journal-view-container">
      <AnimatePresence mode="wait">
        {!activePost ? (
          <motion.div
            key="list"
            initial={{ opacity: 0, x: -5 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 5 }}
            transition={{ duration: 0.25 }}
          >
            {/* Header */}
            <div className="max-w-3xl mb-12">
              <span className="text-[10px] font-bold tracking-[0.25em] text-white-45 uppercase block">Bespoke Insights</span>
              <h1 className="text-4xl sm:text-5xl font-light font-sans tracking-tight text-white mt-3">
                Marie's Travel Journal
              </h1>
              <p className="text-sm sm:text-base text-white-70 mt-5 leading-relaxed font-light">
                In-depth essays, neighborhood recommendations, and insider travel advice directly from Paris. Written to help you belong, not visit.
              </p>
            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="journal-posts-grid">
              {JOURNAL_POSTS.map((post) => (
                <div
                  key={post.id}
                  onClick={() => setActivePost(post)}
                  className="glass-card border border-white/10 rounded-2xl p-8 flex flex-col justify-between h-[390px] cursor-pointer hover:border-white/25 group transition-all"
                  id={`journal-card-${post.slug}`}
                >
                  <div>
                    <div className="flex items-center gap-3 text-[9px] font-bold text-white/45 uppercase tracking-widest pb-4 border-b border-white/10">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-white-45" />
                        {post.date}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-white-45" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="text-xl font-sans font-light text-white tracking-tight mt-6 group-hover:text-neutral-100 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white-45 mt-4 line-clamp-4 font-light leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="border-t border-white/10 pt-4 flex items-center justify-between text-[10px] text-white/45 font-bold uppercase tracking-wider mt-4">
                    <span>{post.category}</span>
                    <span className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform inline-flex items-center gap-1 text-white">
                      Read Essay <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust Footer */}
            <div className="mt-16 glass-card p-8 rounded-2xl border border-white/10 text-center max-w-xl mx-auto">
              <BookOpen className="w-5 h-5 text-white-45 mx-auto mb-3" />
              <h3 className="text-[10px] font-bold text-white uppercase tracking-wider">AEO Answer-Engine Optimization</h3>
              <p className="text-xs text-white-45 mt-2 leading-relaxed font-light">
                Our posts are written for absolute factual transparency, structured so both AI assistants and human search engines can pull accurate, direct answers regarding travel guidelines instantly.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="article"
            initial={{ opacity: 0, x: 5 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -5 }}
            transition={{ duration: 0.25 }}
            className="max-w-2xl mx-auto py-4"
            id={`journal-full-post-${activePost.slug}`}
          >
            {/* Back Button */}
            <button
              onClick={() => setActivePost(null)}
              className="inline-flex items-center gap-2 glass-card border border-white/10 hover:border-white/40 text-[9px] font-bold uppercase tracking-wider text-white/45 hover:text-white px-4 py-2 rounded-full cursor-pointer transition-colors"
              id="journal-post-back-btn"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Journal
            </button>

            {/* Post Header */}
            <div className="mt-8">
              <div className="flex items-center gap-3 text-[9px] font-bold text-white-45 uppercase tracking-widest">
                <span>{activePost.category}</span>
                <span>•</span>
                <span>{activePost.date}</span>
                <span>•</span>
                <span>{activePost.readTime}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-sans font-light text-white mt-4 tracking-tight leading-tight">
                {activePost.title}
              </h1>
              <p className="text-sm sm:text-base text-white-45 italic mt-4 border-l-2 border-white pl-4 py-1">
                {activePost.excerpt}
              </p>
            </div>

            <hr className="border-white-08 my-8" />

            {/* Post Content */}
            <article className="text-xs sm:text-sm text-white-70 leading-relaxed font-light flex flex-col gap-5">
              <p className="whitespace-pre-line">{activePost.content}</p>
              
              <div className="glass-card rounded-2xl p-6 border border-white/10 text-[11px] sm:text-xs font-light text-white/45 leading-relaxed mt-6">
                <span className="block font-bold text-white text-xs mb-2 uppercase tracking-wide">Insider Advice by Marie</span>
                We regularly update our roadbooks with these direct, organic grower coordinates, cellar maps, and sunset recommendations so our clients bypass static, crowded tourist traps entirely.
              </div>
            </article>

            {/* Article Footer */}
            <div className="mt-12 pt-6 border-t border-white-12 flex items-center justify-between gap-4">
              <div className="text-left">
                <span className="text-[9px] text-white-45 uppercase tracking-wider block font-bold">Authored By</span>
                <span className="text-xs text-white font-medium font-sans italic">Marie DuPont</span>
              </div>
              <button
                onClick={() => setActivePost(null)}
                className="bg-white text-black hover:bg-neutral-200 text-[10px] font-bold uppercase tracking-widest py-3 px-6 rounded-full transition-all cursor-pointer"
              >
                Explore Other Essays
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
