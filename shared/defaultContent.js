export const agencyBrand = {
  name: "NewTech Agency",
  shortName: "NewTech",
  tagline: "Practical digital products for modern businesses",
  heroKicker: "Design. Build. Launch."
};

export const defaultSiteSettings = {
  agencyName: agencyBrand.name,
  shortName: agencyBrand.shortName,
  tagline: agencyBrand.tagline,
  heroKicker: agencyBrand.heroKicker,
  description:
    "We build fast websites, polished web apps, and conversion-focused digital experiences for startups, local businesses, and founders who want a reliable delivery team.",
  siteLogo: {
    url: "",
    alt: "NewTech Agency logo"
  },
  sidebarCollapsedLogo: {
    url: "",
    alt: "NewTech Agency compact logo"
  },
  favicon: {
    url: "",
    alt: "NewTech Agency favicon"
  },
  contactEmail: "hello@newtechagency.com",
  contactPhone: "+91 98765 43210",
  address: "Remote-first, India",
  primaryCta: "Get a Quote",
  secondaryCta: "View Work",
  footerNote: "Built with a small team mindset and a delivery-first approach.",
  smtpHost: "",
  smtpPort: 0,
  smtpUser: "",
  smtpPass: "",
  mailFrom: "NewTech Agency <no-reply@newtech.local>",
  inquiryTo: "hello@newtech.local",
  socials: {
    linkedin: "https://www.linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com"
  },
  stats: [
    { label: "Projects delivered", value: "40+" },
    { label: "Average turnaround", value: "14 days" },
    { label: "Client satisfaction", value: "98%" }
  ],
  processSteps: [
    {
      title: "Discover",
      description: "We understand your business, goals, audience, and constraints before writing a single line."
    },
    {
      title: "Design",
      description: "We shape the layout, visual direction, and UX flow so the site feels sharp and trustworthy."
    },
    {
      title: "Build",
      description: "We ship a responsive MERN stack implementation with content management and inquiry handling."
    },
    {
      title: "Launch",
      description: "We test, deploy, and hand over a maintainable system your team can confidently run."
    }
  ],
  techLogos: []
};

export function normalizeSiteSettings(settings = {}) {
  return {
    ...defaultSiteSettings,
    ...settings,
    siteLogo: {
      ...defaultSiteSettings.siteLogo,
      ...(settings.siteLogo || {})
    },
    sidebarCollapsedLogo: {
      ...defaultSiteSettings.sidebarCollapsedLogo,
      ...(settings.sidebarCollapsedLogo || {})
    },
    favicon: {
      ...defaultSiteSettings.favicon,
      ...(settings.favicon || {})
    },
    socials: {
      ...defaultSiteSettings.socials,
      ...(settings.socials || {})
    }
  };
}

export const defaultServices = [
  {
    title: "Website Development",
    description: "Fast, responsive marketing websites and business platforms built for clarity and conversion.",
    icon: "01",
    featured: true,
    order: 1,
    price: "From Rs 25k",
    features: ["Next.js frontend", "SEO-ready structure", "Responsive UI", "Performance tuning"]
  },
  {
    title: "Web App Development",
    description: "Custom dashboards, internal tools, and client portals designed around your workflow.",
    icon: "02",
    featured: true,
    order: 2,
    price: "Custom",
    features: ["Role-based access", "MongoDB data layer", "API design", "Admin workflows"]
  },
  {
    title: "UI / UX Design",
    description: "Intentional interfaces, design systems, and landing pages that feel modern and coherent.",
    icon: "03",
    featured: true,
    order: 3,
    price: "From Rs 15k",
    features: ["Wireframes", "Design tokens", "Visual polish", "Conversion-focused structure"]
  },
  {
    title: "Maintenance & Growth",
    description: "Ongoing support, updates, and iterative improvements after launch.",
    icon: "04",
    featured: false,
    order: 4,
    price: "Monthly",
    features: ["Fixes and updates", "Content changes", "Analytics support", "Feature iterations"]
  }
];

export const defaultProjects = [
  {
    title: "Northwind Commerce",
    category: "E-commerce",
    client: "Retail Startup",
    summary: "A conversion-focused storefront with product storytelling, checkout clarity, and performance-first UI.",
    description:
      "We rebuilt the storefront with a cleaner category experience, mobile-friendly product cards, and a faster path to checkout.",
    stack: ["Next.js", "Node.js", "MongoDB"],
    featured: true,
    order: 1,
    link: "https://example.com",
    coverImage:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    images: [
      {
        url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
        alt: "Commerce dashboard",
        caption: "Admin and analytics overview"
      },
      {
        url: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1200&q=80",
        alt: "Product listing page",
        caption: "Mobile-first product browsing"
      }
    ],
    results: ["22% more leads", "1.8x faster load", "Lower drop-off on mobile"]
  },
  {
    title: "Pulse Clinic",
    category: "Healthcare",
    client: "Clinic Chain",
    summary: "A professional service website with appointment flows and trust-building content.",
    description:
      "The site balances authority and warmth, making it easy for patients to understand services and book quickly.",
    stack: ["React", "Express", "MongoDB"],
    featured: true,
    order: 2,
    link: "https://example.com",
    coverImage:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80",
    images: [
      {
        url: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80",
        alt: "Clinic hero section",
        caption: "Clear service communication"
      },
      {
        url: "https://images.unsplash.com/photo-1580281657527-47f249e8f9f0?auto=format&fit=crop&w=1200&q=80",
        alt: "Doctor profile cards",
        caption: "Trust-building team presentation"
      }
    ],
    results: ["Better booking flow", "Clearer service paths", "Polished brand presence"]
  },
  {
    title: "Atlas Studio",
    category: "Creative",
    client: "Design Agency",
    summary: "A bold portfolio site that showcases work, process, and team credibility.",
    description:
      "We created a gallery-rich, editorial portfolio experience with strong typography and project storytelling.",
    stack: ["Next.js", "Framer Motion", "MongoDB"],
    featured: false,
    order: 3,
    link: "https://example.com",
    coverImage:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
    images: [
      {
        url: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80",
        alt: "Creative workspace",
        caption: "Editorial visual direction"
      },
      {
        url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
        alt: "Team workshop",
        caption: "Process and collaboration"
      }
    ],
    results: ["Stronger visual identity", "Better engagement", "Premium presentation"]
  },
  {
    title: "BuilderOps",
    category: "SaaS",
    client: "B2B SaaS",
    summary: "A SaaS landing experience with social proof, feature explanation, and admin content control.",
    description:
      "The page was optimized for lead generation with clean sections, concise copy, and clear CTAs.",
    stack: ["Next.js", "Node.js", "MongoDB"],
    featured: false,
    order: 4,
    link: "https://example.com",
    coverImage:
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80",
    images: [
      {
        url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
        alt: "SaaS metrics view",
        caption: "Feature-led product storytelling"
      },
      {
        url: "https://images.unsplash.com/photo-1531498860502-7c67cf02f657?auto=format&fit=crop&w=1200&q=80",
        alt: "Team meeting",
        caption: "Launch-ready collaboration"
      }
    ],
    results: ["More demo requests", "Clearer product story", "Stronger lead capture"]
  }
];

export const defaultTestimonials = [
  {
    name: "Ankit Sharma",
    role: "Founder, Retail Startup",
    quote:
      "The team kept the process simple and delivered a website that looked premium from day one.",
    company: "Northwind Commerce"
  },
  {
    name: "Priya Nair",
    role: "Operations Lead, Healthcare",
    quote:
      "We needed clarity, speed, and a professional presence. The result exceeded our expectations.",
    company: "Pulse Clinic"
  },
  {
    name: "Rohan Mehta",
    role: "Creative Director",
    quote:
      "Strong design taste plus practical execution. Exactly the mix we wanted for our agency site.",
    company: "Atlas Studio"
  }
];


