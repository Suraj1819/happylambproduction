import heroSet from "@/assets/hero-set.jpg";
import svcProduct from "@/assets/svc-product.jpg";
import svcFurniture from "@/assets/svc-furniture.jpg";
import svcFilm from "@/assets/svc-film.jpg";
import svcBrand from "@/assets/svc-brand.jpg";
import svcDigital from "@/assets/svc-digital.jpg";
import work1 from "@/assets/work-1.jpg";

export const images = { heroSet, svcProduct, svcFurniture, svcFilm, svcBrand, svcDigital, work1 };

export const studio = {
  name: "ORBIT STUDIOS",
  tagline: "Premium Advertising • Production • Photography • Branding",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "hello@orbitstudios.co",
  address: "Unit 4, Film City Road, Andheri East, Mumbai 400093",
};

export type Service = {
  slug: string;
  title: string;
  short: string;
  overview: string;
  image: string;
  benefits: string[];
  process: { step: string; detail: string }[];
  faqs: { q: string; a: string }[];
};

const baseProcess = [
  { step: "Discovery", detail: "We interrogate the brief, the brand and the business outcome before a single frame exists." },
  { step: "Pre-Production", detail: "Concept boards, casting, location recce, shot lists and a locked production schedule." },
  { step: "Production", detail: "Cinema-grade crews, lighting and direction on set, with live client monitoring." },
  { step: "Post & Delivery", detail: "Edit, grade, sound, retouch and multi-format masters ready for every channel." },
];

export const services: Service[] = [
  {
    slug: "corporate-video-production",
    title: "Corporate Video Production",
    short: "Brand films, founder stories and internal comms with cinematic craft.",
    overview:
      "We produce corporate films that behave like brand cinema — narrative-led, beautifully lit and engineered to hold attention past the first eight seconds.",
    image: svcFilm,
    benefits: ["Narrative-first scripting", "Cinema camera packages", "Multi-language versioning", "Broadcast-ready delivery"],
    process: baseProcess,
    faqs: [
      { q: "How long does a corporate film take?", a: "Typically three to five weeks from brief to master, depending on locations and approvals." },
      { q: "Do you write the script?", a: "Yes. Concept, script and storyboard are part of every production package." },
    ],
  },
  {
    slug: "product-photography",
    title: "Product Photography",
    short: "Hero stills, e-commerce packs and campaign imagery that sells.",
    overview:
      "Controlled studio lighting, precision styling and high-end retouching for products that need to look irresistible on every surface.",
    image: svcProduct,
    benefits: ["Marketplace-compliant packs", "Hero campaign stills", "360° and detail sets", "High-end retouching"],
    process: baseProcess,
    faqs: [
      { q: "What is the turnaround?", a: "Retouched selects within 5 working days of the shoot." },
      { q: "Can you shoot at volume?", a: "Yes — up to 120 SKUs per day on our tabletop rigs." },
    ],
  },
  {
    slug: "catalogue-shoot",
    title: "Catalogue Shoot",
    short: "High-volume, perfectly consistent catalogue production.",
    overview:
      "Systemised catalogue production: locked lighting, repeatable angles and a colour-managed pipeline across thousands of frames.",
    image: svcProduct,
    benefits: ["Consistent angles & colour", "Volume-optimised workflow", "Naming & metadata delivery", "Model and flat-lay options"],
    process: baseProcess,
    faqs: [{ q: "Do you handle sample logistics?", a: "Yes, including inward, styling, steaming and dispatch back." }],
  },
  {
    slug: "furniture-photography",
    title: "Furniture Photography",
    short: "Set-built interiors and lifestyle scenes for furniture brands.",
    overview:
      "We build sets, control daylight and stage rooms so every piece reads as an object of desire — not a warehouse record.",
    image: svcFurniture,
    benefits: ["In-studio set construction", "Natural-light simulation", "Lifestyle & silo coverage", "Interior styling team"],
    process: baseProcess,
    faqs: [{ q: "Can you shoot on location?", a: "Yes — showrooms, villas and architectural interiors across India." }],
  },
  {
    slug: "brand-photography",
    title: "Brand Photography",
    short: "Founders, teams, culture and campaign portraiture.",
    overview:
      "A photographic language for your brand: portraits, culture frames and campaign imagery built on one consistent visual system.",
    image: svcBrand,
    benefits: ["Visual identity guidelines", "Portrait & culture libraries", "Campaign key visuals", "Annual retainer options"],
    process: baseProcess,
    faqs: [{ q: "Do you provide art direction?", a: "Every brand shoot includes art direction and mood development." }],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    short: "Performance creative, media buying and full-funnel growth.",
    overview:
      "Creative and media under one roof — we build, test and scale campaigns with the production quality of a brand film.",
    image: svcDigital,
    benefits: ["Full-funnel strategy", "Creative testing frameworks", "Meta & Google buying", "Transparent reporting"],
    process: baseProcess,
    faqs: [{ q: "What budgets do you work with?", a: "Media retainers typically start from ₹3L per month." }],
  },
  {
    slug: "commercial-advertisement-production",
    title: "Commercial Ad Film Production",
    short: "TVCs and digital commercials, concept to master.",
    overview:
      "Full-scale commercial production with directors, DOPs and crews who have shipped national campaigns.",
    image: work1,
    benefits: ["Director & DOP curation", "Celebrity & talent management", "VFX and grade", "Broadcast compliance"],
    process: baseProcess,
    faqs: [{ q: "Do you handle celebrity shoots?", a: "Yes, including talent negotiation and on-set management." }],
  },
  {
    slug: "av-production",
    title: "AV Production",
    short: "Event AVs, launch films and stage-ready content.",
    overview: "High-impact audio-visual content designed for stages, launches, town halls and investor rooms.",
    image: heroSet,
    benefits: ["Stage-format mastering", "Motion graphics & 3D", "Sound design", "Same-week turnarounds"],
    process: baseProcess,
    faqs: [{ q: "Can you deliver on-site at events?", a: "Yes — we run on-site edit suites for live event AVs." }],
  },
  {
    slug: "line-production",
    title: "Line Production",
    short: "Crews, permits, logistics and budgets across India.",
    overview:
      "Full line production services for international and national agencies: locations, permits, crew, equipment and cost control.",
    image: svcFilm,
    benefits: ["Pan-India locations", "Permits & compliance", "Crew & equipment sourcing", "Transparent budgeting"],
    process: baseProcess,
    faqs: [{ q: "Do you service international productions?", a: "Yes, including visas, fixers and customs carnets." }],
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    short: "Always-on content engines for brands that must post daily.",
    overview: "Monthly content systems — shoot days, edits, reels and community management — built around one visual identity.",
    image: svcDigital,
    benefits: ["Monthly content calendars", "Reel-first production", "Community management", "Growth reporting"],
    process: baseProcess,
    faqs: [{ q: "How many assets per month?", a: "Retainers usually deliver 20–40 assets, including 12+ reels." }],
  },
];

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: "Film" | "Photography" | "Campaign";
  image: string;
  summary: string;
  objective: string;
  challenges: string;
  results: { label: string; value: string }[];
  feedback: { quote: string; author: string };
  gallery: string[];
};

export const projects: Project[] = [
  {
    slug: "amber-rush-tvc",
    title: "Amber Rush — National TVC",
    client: "Amber Beverages",
    category: "Film",
    image: work1,
    summary: "A 45-second high-speed commercial that launched a beverage across nine markets.",
    objective: "Reposition a legacy beverage for a younger audience without losing brand equity.",
    challenges: "Liquid choreography at 1000fps on a five-day schedule, with product colour matched to pack artwork.",
    results: [
      { label: "Views in month one", value: "18M" },
      { label: "Brand recall lift", value: "+34%" },
      { label: "Markets launched", value: "9" },
    ],
    feedback: { quote: "They out-produced agencies three times their size. The film is still our best performing asset.", author: "Head of Marketing, Amber Beverages" },
    gallery: [work1, heroSet, svcProduct],
  },
  {
    slug: "north-house-furniture",
    title: "North House — Catalogue System",
    client: "North House Living",
    category: "Photography",
    image: svcFurniture,
    summary: "A 400-SKU furniture catalogue shot across built interior sets.",
    objective: "Replace inconsistent vendor imagery with one owned visual system.",
    challenges: "Matching daylight across 14 shoot days while building six room sets in rotation.",
    results: [
      { label: "SKUs delivered", value: "400+" },
      { label: "Conversion lift", value: "+21%" },
      { label: "Shoot days", value: "14" },
    ],
    feedback: { quote: "Our site finally looks like the brand we always described in meetings.", author: "Founder, North House Living" },
    gallery: [svcFurniture, svcProduct, heroSet],
  },
  {
    slug: "meridian-brand-film",
    title: "Meridian — Founder Brand Film",
    client: "Meridian Capital",
    category: "Film",
    image: svcBrand,
    summary: "A restrained, portrait-led brand film for a financial services group.",
    objective: "Humanise an institutional brand ahead of a funding round.",
    challenges: "Two shooting hours with a CEO, across three locations.",
    results: [
      { label: "Investor decks using film", value: "40+" },
      { label: "Completion rate", value: "72%" },
      { label: "Shoot hours", value: "2" },
    ],
    feedback: { quote: "Calm, fast and extraordinarily well prepared.", author: "CMO, Meridian Capital" },
    gallery: [svcBrand, svcFilm, heroSet],
  },
  {
    slug: "lumen-performance",
    title: "Lumen — Always-On Performance",
    client: "Lumen Skincare",
    category: "Campaign",
    image: svcDigital,
    summary: "A twelve-month creative and media engine built on monthly shoot days.",
    objective: "Reduce blended acquisition cost while scaling spend.",
    challenges: "Producing 40 assets a month without visual fatigue.",
    results: [
      { label: "CAC reduction", value: "-38%" },
      { label: "Assets per month", value: "40" },
      { label: "ROAS", value: "4.6x" },
    ],
    feedback: { quote: "The only partner that treats performance creative like real production.", author: "Growth Lead, Lumen Skincare" },
    gallery: [svcDigital, svcProduct, work1],
  },
  {
    slug: "atelier-product-launch",
    title: "Atelier — Fragrance Launch",
    client: "Atelier Parfums",
    category: "Photography",
    image: svcProduct,
    summary: "Hero product stills and motion loops for a luxury fragrance debut.",
    objective: "Establish a luxury visual code from day one.",
    challenges: "Glass, liquid and reflection control on a single white sweep.",
    results: [
      { label: "Launch sell-through", value: "92%" },
      { label: "Press pickups", value: "24" },
      { label: "Assets", value: "60" },
    ],
    feedback: { quote: "Every frame looks like the campaign we couldn't afford last year.", author: "Brand Director, Atelier Parfums" },
    gallery: [svcProduct, work1, svcBrand],
  },
  {
    slug: "vertex-line-production",
    title: "Vertex — International Line Production",
    client: "Vertex Global",
    category: "Campaign",
    image: heroSet,
    summary: "Full line production for a European agency shooting across three Indian cities.",
    objective: "Deliver an international shoot on a domestic budget.",
    challenges: "Permits, monsoon contingencies and a 60-person travelling unit.",
    results: [
      { label: "Cities", value: "3" },
      { label: "Crew managed", value: "60" },
      { label: "Budget variance", value: "0%" },
    ],
    feedback: { quote: "Flawless logistics. We shot everything on schedule, in monsoon season.", author: "Executive Producer, Vertex Global" },
    gallery: [heroSet, svcFilm, work1],
  },
];

export const clientLogos = [
  "AMBER", "NORTH HOUSE", "MERIDIAN", "LUMEN", "ATELIER", "VERTEX",
  "KAVERI", "NIMBUS", "SAGA", "ORO", "HELIOS", "PARAMOUNT",
];

export const industries = [
  "FMCG & Beverages", "Furniture & Interiors", "Beauty & Skincare", "Real Estate",
  "Financial Services", "Fashion & Retail", "Hospitality", "Manufacturing", "Technology", "Healthcare",
];

export const testimonials = [
  { quote: "They out-produced agencies three times their size. The film is still our best performing asset.", author: "Rhea Kapoor", role: "Head of Marketing, Amber Beverages" },
  { quote: "Our catalogue finally looks like the brand we always described in meetings. Sales followed.", author: "Aditya Menon", role: "Founder, North House Living" },
  { quote: "Calm, fast and extraordinarily well prepared. Two hours with our CEO and they nailed it.", author: "Sana Qureshi", role: "CMO, Meridian Capital" },
  { quote: "The only partner that treats performance creative like real production.", author: "Dev Sharma", role: "Growth Lead, Lumen Skincare" },
];

export const team = [
  { name: "Kabir Raina", role: "Founder & Executive Producer", bio: "Fifteen years across TVCs, brand films and national campaigns." },
  { name: "Ira Desai", role: "Creative Director", bio: "Concept, script and art direction across FMCG and luxury." },
  { name: "Rohan Pillai", role: "Director of Photography", bio: "Cinema camera specialist. Light first, everything else second." },
  { name: "Neha Bakshi", role: "Head of Photography", bio: "Product, catalogue and furniture systems at scale." },
  { name: "Arjun Nair", role: "Head of Post Production", bio: "Edit, grade and finishing for broadcast and digital." },
  { name: "Maya Iyer", role: "Growth & Media Lead", bio: "Performance creative, media buying and measurement." },
];

export const milestones = [
  { year: "2015", title: "Studio founded", detail: "Two people, one camera, a rented Andheri garage." },
  { year: "2018", title: "First national TVC", detail: "A beverage campaign that ran across nine markets." },
  { year: "2021", title: "In-house studio floor", detail: "6,000 sq ft with cyclorama, tabletop and set-build bays." },
  { year: "2023", title: "Line production arm", detail: "Servicing international agencies shooting in India." },
  { year: "2026", title: "100+ brands", detail: "Ten industries, one production standard." },
];