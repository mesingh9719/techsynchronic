// Single source of truth for Synchronic business facts.
// Update values here to propagate across JSON-LD, pages, footer, contact page, and llms.txt.
// Keep strictly factual: do not invent metrics, dates, team names, or external URLs.

export const BUSINESS = {
  brand: 'Synchronic',
  // Name used until December 2026. Keeps search engines and past visitors connected to the new one.
  formerBrand: 'TechSynchronic',
  // Registered name, confirmed by the owner on 2026-12-25.
  legalName: 'SYNCHRONIC (OPC) PRIVATE LIMITED',
  siteUrl: 'https://www.techsynchronic.com',
  synchronicUrl: 'https://thesynchronic.tech/',
  phone: '+91 9650266046',
  phoneHref: 'tel:+919650266046',
  whatsappDigits: '919650266046',
  whatsappUrl: 'https://wa.me/919650266046',
  // TODO(owner): Confirm primary email if different from info@techsynchronic.com / contact@techsynchronic.com.
  infoEmail: 'info@techsynchronic.com',
  contactEmail: 'contact@techsynchronic.com',
  // Office address, confirmed by the owner on 2026-12-22.
  address: {
    street: 'B-85, Sector 63',
    city: 'Noida',
    region: 'Uttar Pradesh',
    postalCode: '201301',
    country: 'IN',
    countryName: 'India',
  },
  // TODO(owner): Add foundingDate in YYYY or YYYY-MM format.
  foundingDate: '',
  // TODO(owner): Add founder name and role.
  founder: {
    name: '',
    role: '',
  },
  // TODO(owner): Add verified profile URLs (LinkedIn, GitHub, Google Business Profile, Facebook, Clutch/GoodFirms).
  sameAs: ['https://www.facebook.com/61575104760226/'] as string[],
  areasServed: ['Noida', 'Delhi NCR', 'India', 'Worldwide (remote)'] as const,
  // Trial and prices must match https://thesynchronic.tech/pricing (checked 2026-12-22).
  synchronicTrial: {
    label: '14 days',
    ctaText: 'Try Synchronic CRM free for 14 days',
    answerText: '14-day free trial, no card needed',
    schemaDescription: '14-day free trial with no card required',
  },
  synchronicPlansText: 'Free plan available. Paid plans start at ₹999 per month plus GST, with a 14-day free trial and no card needed.',
  // Starting price confirmed by the owner on 2026-12-22.
  websiteOffer: {
    price: 4500,
    label: 'Simple brand websites from ₹4,500',
    text: 'Simple brand websites start at ₹4,500, including domain and hosting for the first year.',
    includes: [
      'Up to 5 pages',
      'Domain and hosting for the first year',
      '2 rounds of changes',
      'Floating WhatsApp button',
      'Contact form enquiries sent straight to your email',
    ],
  },
  techStack: {
    // TODO(owner): Confirm if any additional backend/cloud tools should be listed under Custom Software.
    customSoftware: ['React & TypeScript', 'Node.js & PostgreSQL', 'WhatsApp Business API', 'Razorpay & REST APIs'] as const,
    webDevelopment: ['React & TypeScript', 'Node.js & PostgreSQL', 'Technical SEO'] as const,
    uiUxDesign: ['Figma Design Systems', 'Clickable Prototypes', 'Responsive UX'] as const,
    // TODO(owner): Confirm exact mobile frameworks used (e.g., React Native, Flutter, Kotlin, or Swift).
    mobileApps: ['Android & iOS', 'Cross-Platform Apps', 'Cloud API Backend'] as const,
    // TODO(owner): Confirm hosting/cloud platforms used (e.g., AWS, Vercel, VPS).
    hosting: [] as string[],
  },
  knowsAbout: [
    'Custom software development',
    'CRM development',
    'ERP development',
    'Learning management systems (LMS)',
    'Web application development',
    'SaaS product development',
    'UI/UX design',
    'Mobile app development',
    'WhatsApp Business API integration',
    'React',
    'TypeScript',
    'Node.js',
    'PostgreSQL',
    'REST APIs',
    'Razorpay integration',
    'Figma',
    'Technical SEO',
  ] as const,
  engagementModels: ['Fixed-Scope Project', 'Phased Product & SaaS Build', 'Ongoing Support & Growth'] as const,
  // TODO(owner): Add typical project/MVP timelines (e.g., MVP 6-10 weeks) only if factual and consistent.
  typicalTimelines: '',
  // TODO(owner): Confirm Restaurant POS with table QR menu product name, live URL, and features to enable /products/restaurant-pos/.
  otherProducts: {
    restaurantPos: {
      name: '',
      url: '',
    },
  },
  ogImage: {
    path: '/og-image.png',
    width: 1200,
    height: 630,
    alt: 'Synchronic — custom software, web and mobile app development in Noida, India',
  },
  logoPath: '/favicon.svg',
} as const;

export const ADDRESS_LINES = [
  BUSINESS.address.street,
  `${BUSINESS.address.city}, ${BUSINESS.address.region} ${BUSINESS.address.postalCode}`,
  BUSINESS.address.countryName,
] as const;

export const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(
    `${BUSINESS.address.street}, ${BUSINESS.address.city}, ${BUSINESS.address.region} ${BUSINESS.address.postalCode}, ${BUSINESS.address.countryName}`,
  );
