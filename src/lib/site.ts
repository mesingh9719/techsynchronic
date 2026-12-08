export const SITE_URL = 'https://www.techsynchronic.com';
export const INFO_EMAIL = 'info@techsynchronic.com';
export const CONTACT_EMAIL = 'contact@techsynchronic.com';
export const CONTACT_EMAILS = [INFO_EMAIL, CONTACT_EMAIL] as const;
export const SYNCHRONIC_URL = 'https://thesynchronic.tech/';
export const ADDRESS = {
  street: 'B-85, Sector 63',
  city: 'Noida',
  region: 'Uttar Pradesh',
  postalCode: '201301',
  country: 'IN',
  countryName: 'India',
} as const;
export const ADDRESS_LINES = [ADDRESS.street, `${ADDRESS.city}, ${ADDRESS.region} ${ADDRESS.postalCode}`, ADDRESS.countryName] as const;
export const MAP_URL = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('B-85, Sector 63, Noida, Uttar Pradesh 201301, India');
export const OG_IMAGE = { path: '/og-image.png', width: 1200, height: 630, alt: 'TechSynchronic — custom software, web and mobile app development in Noida, India' } as const;
