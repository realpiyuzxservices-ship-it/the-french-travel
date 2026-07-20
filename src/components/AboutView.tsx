import { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, Instagram, Clock, ShieldCheck } from 'lucide-react';
import { BRAND_DETAILS, AFFILIATIONS } from '../data';

export default function AboutView() {
  const [parisTime, setParisTime] = useState('');

  // Ticking Paris Time Clock
  useEffect(() => {
    const updateParisTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Europe/Paris',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
      const formatter = new Intl.DateTimeFormat([], options);
      setParisTime(formatter.format(new Date()));
    };

    updateParisTime();
    const interval = setInterval(updateParisTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left" id="about-view-container">
      {/* Header */}
      <div className="max-w-3xl mb-12">
        <span className="text-[10px] font-bold tracking-[0.25em] text-white-45 uppercase block">The Brand Story</span>
        <h1 className="text-4xl sm:text-5xl font-light font-sans tracking-tight text-white mt-3">
          About Marie &amp; The French Travel
        </h1>
        <p className="text-sm sm:text-base text-white-70 mt-5 leading-relaxed font-light">
          The French Travel was born in Paris in 2018 out of a simple belief: luxury isn't a stock brochure hotel; it is walking down a historic Parisian street and feeling like you belong there.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Narrative */}
        <div className="lg:col-span-7 flex flex-col gap-6 font-light text-xs sm:text-sm text-white-70 leading-relaxed" id="about-narrative">
          <div className="glass-card-deep p-8 rounded-2xl border border-white/10">
            <h3 className="text-base sm:text-lg font-sans font-light text-white tracking-tight mb-4 uppercase">Our Core Philosophy</h3>
            <p className="mb-4">
              I founded The French Travel because I saw travelers checking off tourist checklists without ever sitting down for an espresso at a neighborhood café, or meeting the actual wine growers who cultivate France's heritage. 
            </p>
            <p className="mb-4">
              Our travel design is purely bespoke. When we charge a €300 Trip Crafting fee, we do so to ensure that we never accept hidden kickbacks from suppliers. Our recommendations are uncompromised and centered entirely around your distinct interests, pace, and curiosity.
            </p>
            <p>
              Whether it's opening the gates to a family-owned châteaux in the Loire Valley, securing private access to organic orchards in Normandy, or booking after-hours museum tours in Paris, we craft memories that linger for a lifetime.
            </p>
            
            <div className="mt-8 pt-5 border-t border-white/10 font-sans font-light text-white italic">
              — Marie DuPont, Founder &amp; Travel Designer
            </div>
          </div>

          {/* Licenses & Standards */}
          <div className="glass-card p-8 rounded-2xl border border-white/10">
            <h3 className="text-[10px] font-bold text-white uppercase tracking-wider mb-6">Official Standards &amp; Licenses</h3>
            <div className="flex flex-col gap-5">
              <div className="flex gap-4">
                <ShieldCheck className="w-5 h-5 text-white shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs font-bold text-white uppercase tracking-wider">Atout France Registered</span>
                  <span className="block text-[11px] text-white-45 mt-1 font-light leading-relaxed">Licensed under national registration number IM075180056 to conduct luxury custom tours and destination management.</span>
                </div>
              </div>
              <div className="flex gap-4">
                <ShieldCheck className="w-5 h-5 text-white shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs font-bold text-white uppercase tracking-wider">Full APST Guarantee</span>
                  <span className="block text-[11px] text-white-45 mt-1 font-light leading-relaxed">All customer deposits are 100% insured under professional financial bond regulations, offering maximum security.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact info, Live Paris Time, and Map Pin Details */}
        <div className="lg:col-span-5 flex flex-col gap-6" id="about-sidebar">
          {/* Real-time Ticking Clock */}
          <div className="glass-card-deep border border-white/20 rounded-2xl p-8 text-center">
            <Clock className="w-4 h-4 text-white mx-auto mb-3" />
            <span className="text-[9px] font-bold tracking-[0.2em] text-white uppercase">Paris Local Time</span>
            <div className="text-4xl sm:text-5xl font-sans font-bold text-white tracking-tight my-4 font-mono" id="paris-clock">
              {parisTime || '17:30:00'}
            </div>
            <span className="text-[10px] text-white-45 font-medium block">
              Marie is active and responding to emails.
            </span>
          </div>

          {/* Contact Directory */}
          <div className="glass-card border border-white/10 rounded-2xl p-8 flex flex-col gap-4">
            <h3 className="text-[10px] font-bold text-white uppercase tracking-wider mb-2">Contact &amp; Credentials</h3>
            
            <div className="flex items-center gap-3.5 text-xs text-white-70 font-light py-2.5 border-b border-white-08">
              <Mail className="w-4 h-4 text-white-45" />
              <a href={`mailto:${BRAND_DETAILS.email}`} className="hover:text-white hover:underline transition-all font-medium">
                {BRAND_DETAILS.email}
              </a>
            </div>

            <div className="flex items-center gap-3.5 text-xs text-white-70 font-light py-2.5 border-b border-white-08">
              <Phone className="w-4 h-4 text-white-45" />
              <a href={`tel:${BRAND_DETAILS.phone.replace(/\s+/g, '')}`} className="hover:text-white hover:underline transition-all font-medium">
                {BRAND_DETAILS.phone}
              </a>
            </div>

            <div className="flex items-start gap-3.5 text-xs text-white-70 font-light py-2.5 border-b border-white-08">
              <MapPin className="w-4 h-4 text-white-45 mt-0.5 shrink-0" />
              <div>
                <span className="font-medium">{BRAND_DETAILS.address}</span>
                <span className="block text-[10px] text-white-45 mt-0.5">Located in Paris' historic 14th arrondissement</span>
              </div>
            </div>

            <div className="flex items-center gap-3.5 text-xs text-white-70 font-light py-2.5">
              <Instagram className="w-4 h-4 text-white-45" />
              <a href={BRAND_DETAILS.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline transition-all inline-flex items-center gap-1 font-medium">
                @thefrenchtravel <span className="text-[10px] text-white-45">(Instagram)</span>
              </a>
            </div>
          </div>

          {/* Quick links to affiliate registers */}
          <div className="glass-card rounded-2xl p-8 border border-white/10">
            <h4 className="text-[10px] font-bold text-white uppercase tracking-wider mb-4">Affiliation Registers</h4>
            <div className="flex flex-col gap-2">
              {AFFILIATIONS.map((aff, aIdx) => (
                <a
                  key={aIdx}
                  href={aff.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-white-45 hover:text-white flex items-center justify-between py-2 border-b border-white-08 last:border-b-0 hover:translate-x-1 transition-transform"
                >
                  <span className="font-light">{aff.name}</span>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-white-45">verify &rarr;</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
