export type HeroSlide = {
  eyebrow: string;
  title: string;
  accent: string;
  text: string;
  image: string;
};

export type GalleryItem = {
  title: string;
  category: string;
  image: string;
  alt: string;
};

export type SiteContent = {
  slides: HeroSlide[];
  gallery: GalleryItem[];
};

export const defaultSiteContent: SiteContent = {
  slides: [
    {
      eyebrow: "Professional cleaning across the U.S.A.",
      title: "A cleaner space.",
      accent: "A lighter day.",
      text: "Reliable residential and commercial cleaning tailored to your property, priorities, and schedule.",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=2200&q=85",
    },
    {
      eyebrow: "Residential cleaning",
      title: "Come home to",
      accent: "beautifully clean.",
      text: "Thoughtful routine, deep, move-in, and move-out cleaning that gives you more time for what matters.",
      image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=2200&q=85",
    },
    {
      eyebrow: "Commercial and facility cleaning",
      title: "Professional spaces.",
      accent: "Consistently cared for.",
      text: "Dependable office, property, post-construction, and customized cleaning for businesses and facilities.",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2200&q=85",
    },
  ],
  gallery: [
    { title: "Detailed home care", category: "Residential", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=82", alt: "Professional cleaner carefully cleaning a bright residential room" },
    { title: "Welcoming workplaces", category: "Commercial", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=82", alt: "Clean and bright modern office environment" },
    { title: "Move-ready spaces", category: "Property Care", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=82", alt: "Clean furnished apartment prepared for residents" },
    { title: "Careful surface cleaning", category: "Detail Cleaning", image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1200&q=82", alt: "Cleaning professional wiping a surface with care" },
    { title: "Fresh shared spaces", category: "Facility Cleaning", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=82", alt: "Orderly professional shared workspace" },
    { title: "Turnover-ready interiors", category: "Rental Cleaning", image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=82", alt: "Clean modern rental apartment interior" },
  ],
};

export const serviceGroups = [
  {
    id: "residential",
    title: "Residential Cleaning",
    description: "Dependable care for homes, apartments, and condominiums, shaped around your schedule and priorities.",
    icon: "home",
    services: ["Apartment cleaning", "Condominium cleaning", "House cleaning", "Routine cleaning", "Customized deep cleaning", "Move-in cleaning", "Move-out cleaning"],
  },
  {
    id: "commercial",
    title: "Commercial Cleaning",
    description: "Consistent professional cleaning that helps workplaces, shared spaces, and facilities stay orderly and welcoming.",
    icon: "building",
    services: ["Commercial office cleaning", "Workplace cleaning", "Apartment complex common-area cleaning", "Property management cleaning support", "Facility cleaning"],
  },
  {
    id: "specialized",
    title: "Specialized Cleaning",
    description: "Focused support for projects, transitions, rentals, properties, and events that need a tailored cleaning plan.",
    icon: "sparkles",
    services: ["Post-construction cleaning", "Airbnb cleaning", "Vacation rental turnover cleaning", "Real estate property preparation", "After-Party Cleanup", "Customized cleaning plans"],
  },
] as const;

export const featuredServices = [
  ["Routine Home Cleaning", "Reliable recurring care for houses, apartments, and condominiums.", "home"],
  ["Commercial Cleaning", "Professional upkeep for offices, workplaces, common areas, and facilities.", "building"],
  ["Move-In & Move-Out", "Detailed cleaning that helps make property transitions feel more manageable.", "key"],
  ["After-Party Cleanup", "Thorough post-event cleaning that helps restore your space efficiently.", "party"],
  ["Post-Construction", "Focused removal of dust and surface debris after construction or renovation.", "hardhat"],
  ["Rental Turnovers", "Dependable cleaning support for Airbnb and vacation rental properties.", "calendar"],
] as const;

export const industries = [
  ["Homeowners", "home"], ["Renters", "key"], ["Apartment & condominium residents", "building"],
  ["Property owners", "property"], ["Property managers", "clipboard"], ["Commercial offices", "briefcase"],
  ["Airbnb hosts", "calendar"], ["Vacation rental operators", "luggage"], ["Real estate professionals", "house"],
  ["Facility managers", "settings"], ["Construction companies", "hardhat"], ["Apartment complexes", "buildings"],
  ["Recurring-service businesses", "repeat"], ["Event hosts", "party"],
] as const;

export const values = [
  ["Professionalism", "We treat every property and client relationship with respect and thoughtful care.", "badge"],
  ["Integrity", "We communicate honestly and approach every service with accountability.", "shield"],
  ["Consistency", "We focus on dependable standards and close attention to the agreed scope.", "check"],
  ["Reliability", "We value clear communication, organized support, and responsible follow-through.", "clock"],
  ["Attention to Detail", "We notice the small things that help a space feel genuinely cared for.", "search"],
  ["Customer-First Service", "We listen carefully and shape practical plans around each client’s needs.", "heart"],
] as const;

export const navItems = [
  ["Home", "/"], ["About", "/about"], ["Services", "/services"],
  ["Industries", "/industries"], ["Service Areas", "/service-areas"],
  ["Gallery", "/gallery"], ["FAQs", "/faq"], ["Contact", "/contact"],
] as const;

export const serviceOptions = [
  "Apartment Cleaning", "Condominium Cleaning", "House Cleaning", "Routine Cleaning",
  "Customized Deep Cleaning", "Move-In Cleaning", "Move-Out Cleaning", "Commercial Office Cleaning",
  "Workplace Cleaning", "Common-Area Cleaning", "Property Management Cleaning Support", "Facility Cleaning",
  "Post-Construction Cleaning", "Airbnb Cleaning", "Vacation Rental Turnover Cleaning",
  "Real Estate Property Preparation", "After-Party Cleanup", "Customized Cleaning Plan",
];
