import { ADDRESS_LINES as BUSINESS_ADDRESS_LINES, BUSINESS, MAP_URL as BUSINESS_MAP_URL } from '../data/business.ts';

export const SITE_URL = BUSINESS.siteUrl;
export const INFO_EMAIL = BUSINESS.infoEmail;
export const CONTACT_EMAIL = BUSINESS.contactEmail;
export const CONTACT_EMAILS = [BUSINESS.infoEmail, BUSINESS.contactEmail] as const;
export const SYNCHRONIC_URL = BUSINESS.synchronicUrl;
export const PHONE = BUSINESS.phone;
export const WHATSAPP_URL = BUSINESS.whatsappUrl;
export const ADDRESS = BUSINESS.address;
export const ADDRESS_LINES = BUSINESS_ADDRESS_LINES;
export const MAP_URL = BUSINESS_MAP_URL;
export const OG_IMAGE = BUSINESS.ogImage;

/** Opens a chat with a first message already written. */
export const WHATSAPP_CHAT_URL = `${WHATSAPP_URL}?text=${encodeURIComponent('Hi Synchronic, I’d like to discuss a project.')}`;
