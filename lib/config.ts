/**
 * ABD EL GHAFOUR — Site Configuration
 * ------------------------------------
 * Central source of truth for all editable content.
 * Update this file to change copy, links, images, and contact details.
 *
 * IMPORTANT:
 * - Do not invent qualifications, results, locations, or claims.
 * - All coach photographs must come from the coach's authorized Instagram assets.
 *   See /public/images/coach/README.md for the image slot guide.
 */

export const siteConfig = {
  brand: {
    name: "ABD EL GHAFOUR",
    fullName: "ABD EL GHAFOUR FRIKECH",
    shortName: "ABD EL GHAFOUR",
    monogram: "AG",
    role: "Personal Fitness Coach",
    tagline: "The Art of Performance",
    statement: "FORGED BY DISCIPLINE.\nDEFINED BY PERFORMANCE.",
    heroSubline: "YOUR POTENTIAL. UNLIMITED.",
    location: "Kenitra, Morocco", // Based on public profile context (@pro_fit_kenitra). Confirm / edit as needed.
    email: "", // Add verified email address when available
  },

  links: {
    instagram: "https://www.instagram.com/coach.abd_el_ghafour/",
    instagramHandle: "@coach.abd_el_ghafour",
    // WhatsApp: add the verified number in international format without "+" or spaces.
    // Example: "212600000000"
    whatsappNumber: "",
    whatsappDisplay: "+212 XXX XXX XXX", // Display placeholder — update when number is verified
    whatsappMessage:
      "Hello Abd El Ghafour, I’d like to start a conversation about coaching.",
  },

  seo: {
    title: "ABD EL GHAFOUR — Personal Fitness Coach",
    description:
      "Discover the coaching philosophy and fitness approach of ABD EL GHAFOUR. Forged by discipline. Defined by performance.",
    siteUrl: "https://abdelghafour.com", // Update to the final deployed domain
    locale: "en_US",
  },

  images: {
    // Replace these with authorized photographs from the coach's Instagram.
    // See /public/images/coach/README.md
    hero: "/images/coach/hero/hero-placeholder.svg",
    aboutPortrait: "/images/coach/portraits/portrait-01.svg",
    aboutSecondary: "/images/coach/portraits/portrait-02.svg",
    philosophy: "/images/coach/editorial/editorial-01.svg",
    editorial: "/images/coach/editorial/editorial-02.svg",
    training: [
      "/images/coach/training/training-01.svg",
      "/images/coach/training/training-02.svg",
      "/images/coach/training/training-03.svg",
      "/images/coach/training/training-04.svg",
    ],
    lifestyle: [
      "/images/coach/lifestyle/lifestyle-01.svg",
      "/images/coach/lifestyle/lifestyle-02.svg",
    ],
  },

  nav: [
    { label: "HOME", href: "/" },
    { label: "ABOUT", href: "/about" },
    { label: "APPROACH", href: "/methodology" },
    { label: "CONTACT", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;

export function getWhatsAppUrl(): string {
  const whatsappNumber: string = siteConfig.links.whatsappNumber;
  const whatsappMessage: string = siteConfig.links.whatsappMessage;
  if (!whatsappNumber || whatsappNumber.trim() === "") {
    return "";
  }
  const digits = whatsappNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(whatsappMessage)}`;
}

export const homeContent = {
  hero: {
    eyebrow: "Personal Fitness Coach",
    title: "ABD EL\nGHAFOUR",
    // Mobile-friendly single-line variant handled in component
    statement: ["FORGED BY DISCIPLINE.", "DEFINED BY PERFORMANCE."],
    primaryCta: { label: "Explore my approach", href: "/methodology" },
    secondaryCta: { label: "Get in touch", href: "/contact" },
    scrollLabel: "Scroll",
  },

  philosophy: {
    eyebrow: "The Philosophy",
    headline: "DISCIPLINE IS A\nLIFESTYLE.",
    body: [
      "Discipline is not a moment of motivation. It is a standard — built quietly, repeated daily, and carried into everything you do.",
      "True performance begins long before the result is visible. It lives in consistency, in the decision to show up, and in the refusal to settle for less than your potential.",
    ],
    signature: "Abd El Ghafour",
  },

  approachPreview: {
    eyebrow: "The Approach",
    headline: "BUILT FOR\nPERFORMANCE.",
    intro:
      "A focused coaching approach shaped by strength, movement, and consistency. Every discipline serves one purpose: to build a stronger, more capable version of you.",
    cta: { label: "Discover the approach", href: "/methodology" },
  },

  signatureCta: {
    eyebrow: "Next Chapter",
    headline: "YOUR NEXT CHAPTER\nSTARTS WITH A\nDECISION.",
    body: "The first step is not a perfect plan. It is a conversation.",
    cta: { label: "Start a conversation", href: "/contact" },
  },
};

export const aboutContent = {
  eyebrow: "About",
  headline: "BEHIND THE\nDISCIPLINE.",
  intro:
    "Coach, athlete, and believer in the work that happens when no one is watching.",
  portraitCaption: "Abd El Ghafour Frikech — Personal Fitness Coach",
  biography: [
    "Abd El Ghafour Frikech is a personal fitness coach based in Kenitra, Morocco, driven by a simple conviction: discipline changes everything.",
    "His approach to training is rooted in consistency, intention, and respect for the process. Whether in the gym, on the road, or in a one-on-one session, he brings the same standard — focused work, honest effort, and a commitment to real progress.",
    "Beyond coaching, Abd El Ghafour lives the lifestyle he teaches. From strength training to boxing, biking, and running, his practice reflects a belief that performance is not a single discipline — it is a way of life.",
  ],
  philosophy: {
    headline: "THE STANDARD\nIS YOU.",
    body: "I don’t believe in shortcuts. I believe in showing up, doing the work, and building something that lasts — in the body and in the mind. Every person who trains with me deserves a coach who holds the same standard they’re asked to reach.",
    // This is an editorial brand statement written for the site voice.
    // Replace with a verified personal quote from the coach if desired.
    note: "Editorial brand statement — replace with a verified coach quote if preferred.",
  },
  // Verified from the coach's public Instagram bio (@coach.abd_el_ghafour).
  // Edit or expand only with confirmed information.
  milestones: [
    {
      label: "Discipline",
      value: "Strength & Musculation Coaching",
      detail: "Personal coaching focused on building strength and physical performance.",
    },
    {
      label: "Focus",
      value: "Private Coaching",
      detail: "One-on-one guidance tailored to the individual.",
    },
    {
      label: "Mindset",
      value: "Men's Physique Athlete",
      detail: "Competitive experience that informs a disciplined coaching perspective. (2022)",
    },
    {
      label: "Community",
      value: "Run Club Creator",
      detail: "Bringing people together through movement and shared effort.",
    },
  ],
  // Placeholders — only publish verified information.
  credentials: {
    headline: "CREDENTIALS & EXPERIENCE",
    note: "Add verified certifications, qualifications, and professional experience here. Do not publish unconfirmed claims.",
    items: [
      { label: "Certification", value: "To be confirmed" },
      { label: "Experience", value: "To be confirmed" },
      { label: "Specialization", value: "Strength Training / Private Coaching" },
      { label: "Based in", value: "Kenitra, Morocco" },
    ],
  },
};

export const methodologyContent = {
  eyebrow: "The Approach",
  headline: "THE METHOD\nBEHIND THE\nWORK.",
  intro:
    "Performance is not built on one thing. It is built on the right combination of strength, movement, conditioning, and consistency — applied with intention.",
  disciplines: [
    {
      number: "01",
      slug: "strength",
      title: "Strength\nTraining",
      shortTitle: "Strength",
      description:
        "The foundation of physical performance. Strength training builds the body’s capacity — not just to lift more, but to move better, endure longer, and carry discipline into every area of life.",
      focus: ["Musculation", "Progressive structure", "Performance mindset"],
      image: "/images/coach/training/training-01.svg",
    },
    {
      number: "02",
      slug: "conditioning",
      title: "Boxing &\nConditioning",
      shortTitle: "Conditioning",
      description:
        "Conditioning sharpens the engine. Through boxing and high-intensity work, the body learns to perform under pressure — with power, control, and resilience.",
      focus: ["Boxing", "Endurance", "Mental toughness"],
      image: "/images/coach/training/training-02.svg",
    },
    {
      number: "03",
      slug: "movement",
      title: "Movement &\nEndurance",
      shortTitle: "Movement",
      description:
        "Performance lives beyond the gym. Running, biking, and athletic movement build a body that is capable in the real world — not just in front of a mirror.",
      focus: ["Running", "Biking", "Athletic capacity"],
      image: "/images/coach/training/training-03.svg",
    },
    {
      number: "04",
      slug: "coaching",
      title: "Private\nCoaching",
      shortTitle: "Private Coaching",
      description:
        "Real progress is personal. One-on-one coaching means focused attention, honest feedback, and a plan built around the individual — not a template.",
      focus: ["1-on-1 guidance", "Personalized approach", "Accountability"],
      image: "/images/coach/training/training-04.svg",
    },
  ],
  closing: {
    headline: "NO TEMPLATES.\nJUST WORK.",
    body: "Every body is different. Every goal demands its own path. The method adapts — the standard doesn’t.",
  },
};

export const contactContent = {
  eyebrow: "Contact",
  headline: "LET’S BUILD\nSOMETHING\nSTRONGER.",
  intro:
    "Ready to take the next step? Start a conversation. No pressure, no noise — just a clear first move.",
  note: "Reach out on Instagram or WhatsApp. Every journey starts with a decision.",
  availability: "Available for private coaching inquiries.",
};
