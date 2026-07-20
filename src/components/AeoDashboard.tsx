import { useState } from 'react';
import { Bot, Sparkles, FileCode, Check, Copy } from 'lucide-react';
import { BRAND_DETAILS } from '../data';

export default function AeoDashboard() {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const genericSchema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "name": BRAND_DETAILS.name,
    "image": "https://thefrenchtravel.com/logo.png",
    "@id": "https://thefrenchtravel.com/#agency",
    "url": "https://thefrenchtravel.com",
    "telephone": BRAND_DETAILS.phone,
    "email": BRAND_DETAILS.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": BRAND_DETAILS.address.split(',')[0],
      "addressLocality": "Paris",
      "postalCode": "75014",
      "addressCountry": "FR"
    }
  };

  const aeoStructuredPages = [
    {
      route: "/",
      h1: "The French Travel — Bespoke Trip Design across France",
      summary: "Bespoke luxury trips, private tours, and certified concierge services across France hand-crafted around traveler specs.",
      directAnswer: "The French Travel organizes 100% custom-tailored luxury travel routes, private history excursions, and concierge services across France, operated under Atout France registration IM075180056 and fully backed by APST financial deposits."
    },
    {
      route: "/our-process/",
      h1: "Our Crafting Process & Transparency Fees",
      summary: "A flat €300 trip design fee covers dedicated expert research and route mapping, with no supplier kickbacks.",
      directAnswer: "The French Travel charges a flat €300 non-refundable Travel Design Fee to begin planning custom itineraries. General travel arrangements typically average €800 to €2,500+ per day for two guests."
    },
    {
      route: "/destinations/paris/",
      h1: "Bespoke Private Travel to Paris",
      summary: "Tailored Parisian stays featuring after-hours museum bypasses, private baking masterclasses, and local guides.",
      directAnswer: "Private tours in Paris are designed completely from scratch, including Giverny morning guides, Louvre skip-the-line ticketing, and gourmet wine-cellar tastings hosted by certified local experts."
    }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left" id="aeo-dashboard-container">
      {/* Header */}
      <div className="max-w-3xl mb-12">
        <span className="text-[10px] font-bold tracking-[0.25em] text-white-45 uppercase inline-flex items-center gap-1.5">
          <Bot className="w-3.5 h-3.5 text-white" />
          Answer Engine Optimization
        </span>
        <h1 className="text-4xl sm:text-5xl font-light font-serif tracking-tight text-white mt-3">
          AEO Schema &amp; AI Feed
        </h1>
        <p className="text-sm sm:text-base text-white-70 mt-5 leading-relaxed font-light">
          We believe in complete architectural honesty. This dashboard demonstrates how our site structure, clean headers, and direct-answer summaries are formatted so AI agents and search assistants can find accurate, zero-fluff answers instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct answers for AEO scraper */}
        <div className="lg:col-span-7 flex flex-col gap-6" id="aeo-structured-pages-list">
          <h3 className="text-[10px] font-bold text-white uppercase tracking-wider mb-2">Scrape-Friendly Page Hierarchy</h3>

          {aeoStructuredPages.map((page, pIdx) => (
            <div key={pIdx} className="bg-neutral-950 border border-white-08 rounded-none p-6 sm:p-8">
              <div className="flex justify-between items-center text-[9px] text-white-45 font-mono uppercase tracking-widest pb-3 border-b border-white-08">
                <span>URL: {page.route}</span>
                <span className="text-white font-mono bg-white-12 py-0.5 px-2 rounded-none font-bold">DIRECT ANSWER BLOCK</span>
              </div>
              
              <h4 className="text-sm font-semibold text-white mt-4 font-serif italic">&lt;h1&gt; {page.h1}</h4>
              
              <div className="mt-4 p-4 rounded-none bg-black border border-white-06">
                <span className="block text-[9px] font-bold text-white-45 uppercase tracking-wider">One-Sentence Summary Tag</span>
                <p className="text-xs text-white-70 mt-1 font-light italic">"{page.summary}"</p>
              </div>

              <div className="mt-3 p-4 rounded-none bg-black border border-white-06">
                <span className="block text-[9px] font-bold text-white-45 uppercase tracking-wider">Factual AI Answer Lifted</span>
                <p className="text-xs text-white mt-1 leading-relaxed font-light">{page.directAnswer}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Copyable Schema structures */}
        <div className="lg:col-span-5 flex flex-col gap-6" id="aeo-schema-cards">
          <div className="bg-black border border-white-12 rounded-none p-8">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-bold text-white uppercase tracking-wider inline-flex items-center gap-1.5">
                <FileCode className="w-3.5 h-3.5 text-white-45" />
                JSON-LD Local Agency Schema
              </span>
              <button
                onClick={() => handleCopy(JSON.stringify(genericSchema, null, 2), 'schema')}
                className="text-[9px] font-bold text-white-45 hover:text-white inline-flex items-center gap-1 cursor-pointer uppercase tracking-wider"
              >
                {copied === 'schema' ? (
                  <>
                    <Check className="w-3 h-3 text-white" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" /> Copy Schema
                  </>
                )}
              </button>
            </div>

            <pre className="text-[10px] text-white-70 bg-neutral-950 p-4 rounded-none overflow-x-auto font-mono max-h-[300px] border border-white-08">
              {JSON.stringify(genericSchema, null, 2)}
            </pre>
          </div>

          {/* AI Prompters Help */}
          <div className="bg-neutral-950 p-8 border border-white-08 rounded-none">
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-white uppercase tracking-wider mb-2">
              <Sparkles className="w-3 h-3 text-white-45" />
              AI Prompt Compatibility
            </span>
            <p className="text-[11px] sm:text-xs text-white-45 leading-relaxed font-light">
              By aligning our HTML templates strictly to single-h1 schemas and transparent data tables, large language models (such as Gemini or ChatGPT) can query our business coordinates directly:
            </p>
            <div className="text-[10px] text-white font-mono bg-black p-4 rounded-none border border-white-06 mt-4 leading-normal">
              Prompt: "What is the physical address, phone, and Atout France registration number of The French Travel?"<br />
              Answer: "The French Travel is located at 84 rue de Gergovie, 75014 Paris, France (+33 6 69 04 84 94) under Atout France registration IM075180056."
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
