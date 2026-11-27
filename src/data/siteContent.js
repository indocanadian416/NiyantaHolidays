// ─────────────────────────────────────────────────────────────
//  NIYANTA HOLIDAYS — EDITABLE SITE CONTENT
//  Change text, destinations, package details, email or Instagram
//  here. You don't need to touch any other file.
// ─────────────────────────────────────────────────────────────

// Helper for Unsplash images (free to use under the Unsplash License).
const img = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const brand = {
  name: 'Niyanta Holidays',
  tagline: 'Redefining the way you travel.',
  email: 'inq@niyantaholidays.com',
  instagram: 'https://www.instagram.com/niyantaholidays',
  instagramHandle: '@niyantaholidays',
};

export const navLinks = [
  { label: 'Destinations', href: '#destinations' },
  { label: 'Packages', href: '#packages' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const hero = {
  eyebrow: 'Boutique holiday planning',
  headline: 'Handcrafted Holidays, Planned Around You.',
  subheadline:
    'Niyanta Holidays creates personalized journeys with expert planning, curated stays, and seamless travel support.',
  primaryCta: 'Plan My Holiday',
  secondaryCta: 'Explore Destinations',
  image: img('photo-1507525428034-b723cf961d3e', 2000),
  imageAlt: 'Turquoise sea meeting a quiet white-sand beach at golden hour',
};

export const trustPoints = [
  'Personalized itineraries',
  'Curated hotels and experiences',
  'Visa and travel-document support',
  'Flight and train booking assistance',
  'End-to-end trip support',
];

export const about = {
  eyebrow: 'About us',
  title: 'Your ideas, turned into a journey worth remembering.',
  paragraphs: [
    'Every great holiday starts as a feeling — a beach you keep picturing, a city you have always wanted to walk through, a celebration that deserves somewhere special. At Niyanta Holidays, we take that feeling and shape it into a carefully planned journey.',
    'We listen first. Then we guide you through choosing the right destination, the right season and the right pace, and look after the details that make travel feel effortless: handpicked stays, meaningful experiences, flights, trains, visas and transfers.',
    'From the first conversation to the day you fly home, you have a real person on your side — someone who knows your plans and is ready to help.',
  ],
  cta: 'Start Planning Your Trip',
  image: img('photo-1476514525535-07fb3b4ae5f1', 1000),
  imageAlt: 'Traveller on a wooden boat crossing a calm mountain lake',
  stats: [
    { value: '1:1', label: 'Personal trip planner' },
    { value: '100%', label: 'Tailored itineraries' },
    { value: '24/7', label: 'On-trip support' },
  ],
};

// icon: one of 'compass' | 'suitcase' | 'plane' | 'passport' | 'train' | 'heart'
export const services = [
  { icon: 'compass', title: 'Custom Holiday Planning', text: 'Trips designed from scratch around your interests, pace and budget.' },
  { icon: 'suitcase', title: 'Curated Packages', text: 'Thoughtfully built international and domestic holidays, ready to personalize.' },
  { icon: 'plane', title: 'Flights & Hotels', text: 'The right routes and handpicked stays, booked and coordinated for you.' },
  { icon: 'passport', title: 'Visa Assistance', text: 'Clear guidance on documents and applications, so nothing is left to chance.' },
  { icon: 'train', title: 'Train Ticket Booking', text: 'Scenic rail journeys and intercity trains, arranged as part of your trip.' },
  { icon: 'heart', title: 'Honeymoons & Special Occasions', text: 'Romantic escapes, anniversaries and milestones, planned with care.' },
];

// gradient is shown behind each image (and in place of it if it ever fails to load)
export const destinations = [
  {
    name: 'Vietnam',
    description: 'Emerald bays, lantern-lit old towns and some of Asia’s most memorable food.',
    image: img('photo-1528127269322-539801943592', 900),
    imageAlt: 'Traditional boats among limestone karsts in Ha Long Bay, Vietnam',
    gradient: 'linear-gradient(135deg, #2f6f6a, #0b1f3a)',
  },
  {
    name: 'Dubai',
    description: 'Desert sunsets, skyline dining and effortless luxury on the Arabian Gulf.',
    image: img('photo-1512453979798-5ea266f8880c', 900),
    imageAlt: 'Dubai skyline with modern towers at dusk',
    gradient: 'linear-gradient(135deg, #c9a227, #6b4e2e)',
  },
  {
    name: 'Maldives',
    description: 'Overwater villas, glass-clear lagoons and complete, unhurried privacy.',
    image: img('photo-1514282401047-d79a71a590e8', 900),
    imageAlt: 'Overwater villas above a turquoise lagoon in the Maldives',
    gradient: 'linear-gradient(135deg, #48a6a7, #0b1f3a)',
  },
  {
    name: 'Bali',
    description: 'Rice terraces, temple ceremonies, cliffside villas and slow island days.',
    image: img('photo-1537996194471-e657df975ab4', 900),
    imageAlt: 'Bali temple gate framed by tropical greenery',
    gradient: 'linear-gradient(135deg, #5b7f4a, #22352a)',
  },
  {
    name: 'Europe',
    description: 'Grand capitals, coastal villages and rail journeys across a dozen cultures.',
    image: img('photo-1499856871958-5b9627545d1a', 900),
    imageAlt: 'Parisian street with the Eiffel Tower in the distance',
    gradient: 'linear-gradient(135deg, #7b8794, #2b2f36)',
  },
  {
    name: 'Kerala, India',
    description: 'Houseboats on quiet backwaters, misty tea hills and Ayurvedic retreats.',
    image: img('photo-1602216056096-3b40cc0c9944', 900),
    imageAlt: 'Houseboat gliding along palm-lined backwaters in Kerala, India',
    gradient: 'linear-gradient(135deg, #3f7d4e, #143022)',
  },
];

export const featuredPackage = {
  eyebrow: 'Featured journey',
  name: 'Vietnam Discovery',
  duration: '9 nights',
  route: 'Hanoi to Ho Chi Minh City',
  style: 'Curated small-group or private journey',
  intro:
    'A north-to-south journey through Vietnam’s most beautiful moments — from the energy of Hanoi’s Old Quarter and a night among Ha Long Bay’s limestone peaks to the lanterns of Hoi An and the buzz of Saigon.',
  highlights: [
    { place: 'Hanoi', note: 'Old Quarter walks, street-food tasting and French-colonial boulevards' },
    { place: 'Ha Long Bay', note: 'Overnight cruise among towering limestone islands' },
    { place: 'Hoi An', note: 'Lantern-lit ancient town, tailors, cooking and countryside cycling' },
    { place: 'Ho Chi Minh City', note: 'Markets, history and an optional Mekong Delta day trip' },
  ],
  inclusions: [
    'Handpicked accommodation',
    'Guided experiences',
    'Airport transfers',
    'Itinerary planning',
    'On-trip support',
  ],
  pricingNote:
    'Final pricing depends on travel dates, hotel category, number of travellers, and customization.',
  cta: 'Request Itinerary & Pricing',
  image: img('photo-1559592413-7cec4d0cae2b', 1200),
  imageAlt: 'Colourful lanterns glowing over a street in Hoi An, Vietnam',
};

export const whyChooseUs = [
  { title: 'Personalized planning', text: 'Not one-size-fits-all packages — every itinerary is shaped around you.' },
  { title: 'Curated recommendations', text: 'Stays and experiences matched to your budget and travel style.' },
  { title: 'Clear, responsive support', text: 'Straight answers, quick replies and someone to call on while you travel.' },
  { title: 'Everything in one place', text: 'Help with flights, hotels, visas and train bookings, coordinated together.' },
];

// SAMPLE TESTIMONIALS — placeholders for layout only. These are NOT real
// customer reviews. Replace them with genuine feedback once you have it.
export const testimonials = [
  {
    quote: 'Every hotel felt like it had been chosen just for us. The honeymoon was relaxed from start to finish — we never had to think about logistics.',
    name: 'Ananya & Rohan',
    trip: 'Honeymoon · Bali',
    initials: 'AR',
  },
  {
    quote: 'Planning a trip for six people across three generations sounded stressful. Niyanta made it simple and kept everyone happy.',
    name: 'Meera S.',
    trip: 'Family holiday · Kerala',
    initials: 'MS',
  },
  {
    quote: 'Visa help, train tickets and a beautiful itinerary — all handled with clear communication. I’d happily plan my next trip the same way.',
    name: 'Daniel K.',
    trip: 'Solo journey · Europe',
    initials: 'DK',
  },
];

export const instagramSection = {
  title: 'Follow the Journey',
  text: 'Follow Niyanta Holidays on Instagram for destination ideas, travel inspiration and our newest packages.',
  cta: 'Follow on Instagram',
  images: [
    { src: img('photo-1469854523086-cc02fe5d8800', 600), alt: 'Open road winding through a desert landscape', gradient: 'linear-gradient(135deg,#c9a227,#0b1f3a)' },
    { src: img('photo-1488646953014-85cb44e25828', 600), alt: 'Travel map, camera and passport laid out on a table', gradient: 'linear-gradient(135deg,#48a6a7,#0b1f3a)' },
    { src: img('photo-1506929562872-bb421503ef21', 600), alt: 'Palm trees over a calm tropical beach', gradient: 'linear-gradient(135deg,#d8c3a5,#2f6f6a)' },
    { src: img('photo-1502602898657-3e91760cbb34', 600), alt: 'Paris at sunset viewed across the rooftops', gradient: 'linear-gradient(135deg,#7b8794,#2b2f36)' },
  ],
};

export const tripTypes = ['Honeymoon', 'Family', 'Group', 'Solo', 'Business', 'Other'];

export const budgetOptions = [
  'Under $2,000 per person',
  '$2,000 – $4,000 per person',
  '$4,000 – $7,000 per person',
  '$7,000+ per person',
  'Not sure yet',
];

export const footer = {
  copyright: '© 2026 Niyanta Holidays. All rights reserved.',
  disclaimer: 'Travel packages, availability, pricing, and inclusions are subject to confirmation.',
};
