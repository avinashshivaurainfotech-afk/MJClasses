// The one place for the site address and MJ Classes' contact details. The pages, WhatsApp
// links, Marathi text, SEO tags, robots.txt and sitemap.xml are all filled in from here.

// Moving to the owner's domain? Change only this line (no slash at the end), then rebuild.
export const SITE_URL = 'https://mj-classes-x21c.vercel.app';

export const business = {
  phone: '+91 7559444923',
  tel: '+917559444923',
  whatsapp: '917559444923',
  days: 'Monday to Friday',
  daysMr: 'सोमवार ते शुक्रवार',
  hours: '3:00 PM – 6:30 PM',
  hoursMr: 'दुपारी ३:०० ते सायंकाळी ६:३०',
  address: 'Shop No. 19, Gera World of Joy Rd, Kharadi, Pune, Maharashtra. 412207',
  addressMr: 'शॉप नं. १९, गेरा वर्ल्ड ऑफ जॉय रोड, खराडी, पुणे, महाराष्ट्र. ४१२२०७',
  maps: 'https://maps.app.goo.gl/zUra8xJKFNMLhSep9',
  instagram: 'https://www.instagram.com/mjclasseskharadi/',
};

/** Values for the {{TOKENS}} in site.html. */
export const markupTokens = {
  PHONE: business.phone,
  TEL: `tel:${business.tel}`,
  WHATSAPP: `https://wa.me/${business.whatsapp}`,
  DAYS: business.days,
  HOURS: business.hours,
  ADDRESS: business.address,
  MAPS: business.maps,
  MAP_EMBED: `https://maps.google.com/maps?q=${encodeURIComponent(business.address)}&output=embed`,
  INSTAGRAM: business.instagram,
};

export const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'MJ Classes',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/favicon-192.png`,
  image: `${SITE_URL}/og-image.jpg`,
  telephone: business.tel,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Shop No. 19, Gera World of Joy Rd, Kharadi',
    addressLocality: 'Pune',
    addressRegion: 'Maharashtra',
    postalCode: '412207',
    addressCountry: 'IN',
  },
  hasMap: business.maps,
  sameAs: [business.instagram],
};
