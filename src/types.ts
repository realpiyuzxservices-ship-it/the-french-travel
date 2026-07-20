export interface Destination {
  id: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  bestTime: string;
  idealDuration: string;
  image?: string;
  longDescription?: string;
  localSecret?: string;
}

export interface TourTab {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  tripType: string;
  rating: number;
  date: string;
  text: string;
}

export interface JournalPost {
  id: string;
  title: string;
  slug: string;
  date: string;
  category: string;
  readTime: string;
  excerpt: string;
  content: string;
}

export interface Inquiry {
  id: string;
  email: string;
  destination: string;
  duration: string;
  style: string;
  travelerCount: string;
  budget: string;
  timestamp: string;
  status: 'pending' | 'reviewed';
}
