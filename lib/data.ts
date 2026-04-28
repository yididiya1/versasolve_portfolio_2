export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Team", href: "#team" },
  { label: "Testimonials", href: "#stories" },
  { label: "Contact", href: "#contact" },
];

export const mobileNavLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Locations", href: "#locations" },
  { label: "Stories", href: "#stories" },
  { label: "Blog", href: "#blog" },
];

export type HeroStat = { value: string; label: string };

export const heroStats: HeroStat[] = [
  { value: "97%", label: "Patient satisfaction" },
  { value: "8,400+", label: "Patients served annually" },
  { value: "18 yrs", label: "Serving coastal Maine" },
];

export type Location = {
  name: string;
  address: string;
  hours: string;
  phone: string;
};

export const locations: Location[] = [
  {
    name: "Rockland Community Clinic",
    address: "214 Main Street, Rockland, ME 04841",
    hours: "Mon–Fri 8am–6pm, Sat 9am–1pm",
    phone: "(207) 555-0101",
  },
  {
    name: "Ellsworth Health Center",
    address: "88 Court Street, Ellsworth, ME 04605",
    hours: "Mon–Fri 8am–5pm",
    phone: "(207) 555-0102",
  },
  {
    name: "Machias Family Clinic",
    address: "12 Court Street, Machias, ME 04654",
    hours: "Tue, Thu, Fri 9am–4pm",
    phone: "(207) 555-0103",
  },
  {
    name: "Deer Isle Outreach Site",
    address: "Community Center, Deer Isle, ME 04627",
    hours: "Wed 10am–3pm (rotating)",
    phone: "(207) 555-0104",
  },
];

export type Story = {
  name: string;
  role: string;
  tag: string;
  quote: string;
  image: string;
};

export const stories: Story[] = [
  {
    name: "Maria T.",
    role: "Patient, Machias",
    tag: "Patient since 2018",
    quote:
      "When my husband lost his job, we didn't know what we'd do for healthcare. Coastal Family didn't ask about insurance at the door — they asked how we were doing. That made all the difference. Our kids haven't missed a checkup since.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "James Elkins",
    role: "Community Health Worker",
    tag: "Staff · 9 years",
    quote:
      "I grew up fishing out of Stonington. I know these families. When someone hasn't seen a doctor in six years because they couldn't afford it, and we can get them in — that's why I come to work every day.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Cody Fisher",
    role: "Regular Visitor",
    tag: "Patient since 2020",
    quote:
      "I finally feel confident about my health after years of avoiding the doctor. The team made every step stress-free and supportive. I never once felt judged for not having insurance.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80",
  },
];

export const partners: string[] = [
  "MaineHealth",
  "HRSA",
  "Penobscot Bay Medical",
  "Down East Community Hospital",
  "Maine DHHS",
  "Robert Wood Johnson Foundation",
];

export type BlogPost = {
  category: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
};

export const blogPosts: BlogPost[] = [
  {
    category: "Community Health",
    title: "5 Daily Habits for a Healthier Heart You Deserve.",
    date: "Jan 25, 2025",
    excerpt:
      "Adopt simple daily habits like balanced eating, regular exercise, and stress management to strengthen your heart and promote long-term wellness.",
    image:
      "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1600&q=80",
  },
  {
    category: "Preventive Care",
    title: "Top Benefits of Regular Health Checkups.",
    date: "Jan 25, 2025",
    excerpt:
      "Discover how routine health checkups help detect illness early, prevent serious diseases, and promote long-term physical and emotional wellness.",
    image:
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1600&q=80",
  },
  {
    category: "Behavioral Health",
    title: "The Link Between Stress & Physical Health.",
    date: "Jan 25, 2025",
    excerpt:
      "Understand how unmanaged stress affects your body and why regular health checkups are vital for early detection and building long-term resilience.",
    image:
      "https://images.unsplash.com/photo-1499728603263-13726abce5fd?auto=format&fit=crop&w=1600&q=80",
  },
];

export const footerLinks = {
  quickLinks: ["Home", "About", "Services", "Locations", "Blog", "Contact"],
  services: [
    "Primary Care",
    "Behavioral Health",
    "Family Services",
    "Sliding Scale Fees",
    "Patient Portal",
    "New Patients",
  ],
  legal: ["About", "Careers", "Contact", "Privacy", "Accessibility"],
};

export const socialLinks = [
  { label: "X (Twitter)", short: "X", href: "#" },
  { label: "Facebook", short: "f", href: "#" },
  { label: "Instagram", short: "in", href: "#" },
];

export const values = [
  "Compassion",
  "Collaboration",
  "Transparency",
  "Flexibility",
  "Excellence",
] as const;

export const sectionImages = {
  hero: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=2400&q=80",
  about:
    "https://images.unsplash.com/photo-1573497019418-b400bb3ab074?auto=format&fit=crop&w=1400&q=80",
  services:
    "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=1400&q=80",
  missionBand:
    "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=2400&q=80",
} as const;
