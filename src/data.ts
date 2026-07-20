import { Destination, TourTab, FAQItem, Review, JournalPost } from './types';

export const BRAND_DETAILS = {
  name: "The French Travel",
  tagline: "Live France Like You Belong Here",
  founder: "Marie",
  email: "marie@thefrenchtravel.com",
  phone: "+33 6 69 04 84 94",
  address: "84 rue de Gergovie, 75014 Paris, France",
  instagram: "https://www.instagram.com/thefrenchtravel/",
  established: 2018,
  stats: "150+ Five-Star Journeys · Since 2018",
  shortAbout: "Bespoke trips, private tours, and concierge service across France — crafted around you, not pulled from a brochure."
};

export const AFFILIATIONS = [
  { name: "Atout France", url: "https://www.atout-france.fr" },
  { name: "APST", url: "https://apst.travel/" },
  { name: "Les Entreprises du Voyage", url: "https://edv.travel/" },
  { name: "Office du Tourisme de Paris", url: "https://parisjetaime.com/eng/" },
  { name: "GREAT France", url: "https://www.greatfrance.fr" }
];

export const DESTINATIONS: Destination[] = [
  {
    id: "paris",
    name: "Paris",
    tagline: "The Art of Living",
    description: "City of Light — tailored private art gallery viewings, secret interior courtyards, and Michelin-starred culinary tours guided by local food writers.",
    highlights: ["VIP Louvre & Musée d'Orsay entries", "Hidden Marais secret courtyard walks", "Aged cheese & fine wine tasting cellars"],
    bestTime: "April to October",
    idealDuration: "4 - 6 Days",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=60"
  },
  {
    id: "normandy",
    name: "Normandy",
    tagline: "Cliffs, Cider & History",
    description: "Coastal heritage and deep history — private local guides for D-Day landing beaches, Mont Saint-Michel during sunset tides, and organic cider estates.",
    highlights: ["Private guided D-Day history tour", "Mont Saint-Michel evening bypass", "Artisanal Calvados distillery tastings"],
    bestTime: "May to September",
    idealDuration: "3 - 4 Days",
    image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=800&q=60"
  },
  {
    id: "champagne",
    name: "Champagne",
    tagline: "Vineyards & Historic Cellars",
    description: "Exclusive vineyard estates and private tastings — access historic, chalk-excavated cellars in Reims and Épernay with multi-generational legacy growers.",
    highlights: ["Grand Cru chalk-cellar private access", "Tasting with independent boutique growers", "UNESCO Champagne avenue strolls"],
    bestTime: "June to October",
    idealDuration: "2 - 3 Days",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=60"
  },
  {
    id: "provence",
    name: "Provence",
    tagline: "Lavender Paths & Hilltop Villages",
    description: "Lavender pathways and Roman architecture — tour historic olive oil mills, Luberon private hilltop village guides, and authentic farmhouse lunches.",
    highlights: ["Luberon Valley private medieval village tour", "Bespoke olive oil mill press tastings", "Private cooking with fresh market produce"],
    bestTime: "June to July (Lavender) or September",
    idealDuration: "4 - 5 Days",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=60"
  },
  {
    id: "french-riviera",
    name: "French Riviera",
    tagline: "The Glittering Azure Coast",
    description: "Azure coastlines and private yachts — exclusive access to historical artist villas in Saint-Paul-de-Vence and coastal beach hideaways.",
    highlights: ["Private catamaran sail along Estérel cliffs", "Saint-Paul-de-Vence gallery walkthroughs", "Perched Eze village private guide"],
    bestTime: "May to October",
    idealDuration: "4 - 6 Days",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=60"
  },
  {
    id: "loire-valley",
    name: "Loire Valley",
    tagline: "Renaissance Castles & Royal Estates",
    description: "Renaissance châteaux and royal cellars — private early morning hot air balloon flights above Chenonceau and exclusive private estate wine tastings.",
    highlights: ["Private hot air balloon over châteaux", "Exclusive entry to family-owned castles", "Vouvray wine tasting in tufa caves"],
    bestTime: "April to October",
    idealDuration: "3 - 4 Days",
    image: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=800&q=60"
  },
  {
    id: "bordeaux",
    name: "Bordeaux",
    tagline: "Grand Cru Appellations",
    description: "Grand Cru wine estates and classical architecture — private sommelier tours of Saint-Émilion and exclusive tastings inside the cellars of legacy château owners.",
    highlights: ["Saint-Émilion private vineyard bike tour", "Grand Cru Classé private barrel tastings", "Seafood tasting at Bassin d'Arcachon"],
    bestTime: "May to October",
    idealDuration: "3 - 5 Days",
    image: "https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?auto=format&fit=crop&w=800&q=60"
  }
];

export const TOUR_TABS: TourTab[] = [
  {
    id: "museum",
    title: "Museum After-Hours",
    tagline: "Art without the rush",
    description: "Experience the Louvre, Musée d'Orsay, or Centre Pompidou with licensed art historians, choosing routes that bypass standard tourist queues for private appreciation.",
    highlights: ["Skip-the-line designated entrance", "Personalized curation focusing on your interests", "Private evening museum viewings"]
  },
  {
    id: "district",
    title: "Hidden Districts",
    tagline: "Authentic Paris neighborhoods",
    description: "Walk the secret paths of Montmartre, discover Saint-Germain-des-Prés' historical literary cafés, or explore hidden 17th-century courtyards in the Marais.",
    highlights: ["Hidden vineyard of Montmartre", "Artisan atelier visits in Belleville", "Architectural secrets of Île de la Cité"]
  },
  {
    id: "gourmet",
    title: "Gourmet Tasting",
    tagline: "The culinary soul of France",
    description: "Private baking masterclasses with award-winning boulangers, organic market tours, and custom cheese-aging cellar tastings paired with vintage French wines.",
    highlights: ["Croissant & baguette hands-on masterclass", "Private cheese-cave sommelier pairing", "Pastry crawl in sweet Saint-Germain"]
  },
  {
    id: "daytrips",
    title: "Day Excursions",
    tagline: "Beyond the city limits",
    description: "Private chauffeured day trips to Versailles (including the King's private apartments) or Monet's iconic gardens in Giverny during the peaceful early morning hours.",
    highlights: ["Versailles private royal quarters bypass", "Monet's lily ponds before public opening", "Chantilly castle & whipped cream workshop"]
  }
];

export const FAQS: FAQItem[] = [
  {
    category: "Pricing & Customization",
    question: "How much does a custom trip to France cost?",
    answer: "Our customized luxury trips typically average between €800 and €2,500+ per day for a party of two. This includes hand-selected boutique lodging, private drivers/first-class trains, personal local guides, unique curated activities, and our 24/7 concierge support."
  },
  {
    category: "Pricing & Customization",
    question: "What is the trip crafting fee?",
    answer: "We charge a non-refundable €300 travel design fee to begin researching and outlining your custom itinerary. This covers expert consultations, route planning, guide sourcing, and endless revisions until your digital roadbook is absolutely perfect."
  },
  {
    category: "Services",
    question: "Do you plan private tours in Paris?",
    answer: "Yes, we design private museum, district, and culinary tours across Paris. All private excursions are conducted by hand-picked, certified local historians, sommeliers, and professional guides who speak fluent English."
  },
  {
    category: "Logistics",
    question: "When should we begin planning our journey?",
    answer: "We recommend starting 4 to 9 months before your scheduled travel date. This ensures peak availability for the finest boutique luxury hotels, top private guides, and exclusive after-hours castle or museum admissions."
  },
  {
    category: "Logistics",
    question: "What exactly is the Roadbook?",
    answer: "Your custom Roadbook is a beautiful, highly detailed itinerary supplied digitally (and physically upon request). It contains every travel confirmation, personalized recommendations, custom walking routes, restaurant bookings, and historical context for every stop."
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    author: "Eleanor & Thomas K.",
    location: "New York, USA",
    tripType: "Bespoke Honeymoon in Champagne & Riviera",
    rating: 5,
    date: "June 2025",
    text: "Marie crafted an absolutely flawless itinerary. Tasting Champagne with a 4th-generation grower in their private home cellar was a life-defining experience. Every detail from train connections to boutique hotel host recommendations was executed seamlessly."
  },
  {
    id: "rev-2",
    author: "The Sterling Family",
    location: "Sydney, Australia",
    tripType: "Family History Tour in Normandy & Loire",
    rating: 5,
    date: "September 2024",
    text: "Our children were fully engaged during our private D-Day beaches tour, thanks to Marie sourcing a specialized family-focused historian. The hot air balloon flight over Chenonceau Château was pure magic. Highly recommend their bespoke services!"
  },
  {
    id: "rev-3",
    author: "David & Sarah L.",
    location: "London, UK",
    tripType: "Bordeaux Sommelier Route & Dordogne",
    rating: 5,
    date: "May 2025",
    text: "As wine collectors, we wanted extreme wine cellar access. The sommelier Marie appointed guided us to family-owned Saint-Émilion estates that usually don't accept public visits. Exemplary organization and incredibly warm service."
  },
  {
    id: "rev-4",
    author: "Prof. Kenneth M.",
    location: "Boston, USA",
    tripType: "Paris Art & Secret District Immersion",
    rating: 5,
    date: "October 2025",
    text: "Our third journey with The French Travel, and yet again we were amazed. The Giverny garden tour before public hours was outstandingly serene. Marie's responsive concierge support makes navigating France feel entirely effortless."
  }
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: "post-1",
    title: "How to Taste Champagne Like a French Sommelier",
    slug: "taste-champagne-sommelier",
    date: "July 12, 2026",
    category: "Wine & Gastronomy",
    readTime: "4 min read",
    excerpt: "Ditch the big houses and seek independent grower champagnes (Recoltant-Manipulant) for authentic terroir expression.",
    content: "When traveling to Champagne, many visitors rush directly to the commercial houses in Reims. While beautiful, the true magic of the region lies in the Montagne de Reims and Côte des Blancs slopes, where small independent grower-producers ('Recoltant-Manipulant') bottle their own harvests. Look for the small 'RM' code on the label. To taste correctly, ensure the glass is shaped like a tulip—never a flat coupe—to let the complex brioche and white peach aromas gather beautifully."
  },
  {
    id: "post-2",
    title: "Bypassing the Crowds at Mont Saint-Michel",
    slug: "bypassing-crowds-mont-saint-michel",
    date: "June 28, 2026",
    category: "Travel Guides",
    readTime: "5 min read",
    excerpt: "The secret to enjoying France's tidal wonder isn't the morning bypass; it is the midnight walk across the causeway.",
    content: "Mont Saint-Michel is one of France's most iconic views, but at 2 PM on a summer day, the narrow medieval streets can feel overwhelmed. Our guidance is simple: arrive at 6:30 PM. As day-trippers return to their tour buses, the island empties. Walk up to the Abbey in the golden light, dine on a wood-fired omelet, and stroll across the pedestrian bridge under a clear, starry Normandy sky. The reflection of the illuminated abbey on the damp sand is breathtaking."
  },
  {
    id: "post-3",
    title: "Understanding the €300 Trip Crafting Philosophy",
    slug: "trip-crafting-philosophy",
    date: "May 15, 2026",
    category: "Inside the Brand",
    readTime: "3 min read",
    excerpt: "Why the finest bespoke itineraries require transparent design fees rather than hidden commission markups.",
    content: "At The French Travel, we pride ourselves on absolute pricing transparency. Unlike traditional agencies that markup hotel rates by 20% or bury secret commissions in package prices, we work for you. Our initial €300 Trip Crafting fee ensures we allocate uncompromised expert hours to tailor-designing your itinerary from scratch. We secure authentic rates, match you with genuine local guides, and deliver a truly bespoke roadbook with zero conflict of interest."
  }
];

export const CORPORATE_SERVICES = [
  {
    title: "Executive Incentives",
    description: "High-end bespoke itineraries in French wine regions, featuring private vineyard stay takeovers and private helicopter transfers.",
    deliverable: "Custom group travel coordination for up to 24 guests."
  },
  {
    title: "High-Impact Team Building",
    description: "Private cooking masterclasses in Parisian lofts or interactive museum scavenger hunts led by art historians.",
    deliverable: "Designed to inspire collaboration and celebrate performance."
  },
  {
    title: "Exclusive Private Dinners",
    description: "Securing private châteaux, historic wine caves, or high-end private yachts on the Seine for bespoke banquets.",
    deliverable: "Impeccable catering, Michelin chefs, and custom entertainment."
  },
  {
    title: "Virtual French Masterclasses",
    description: "Interactive champagne, wine, or artisanal cheese masterclasses shipped directly to your employees' doorsteps globally.",
    deliverable: "Hosted live from Paris by our resident certified sommeliers."
  }
];
