/**
 * Central site configuration.
 * Fill in the placeholders below once confirmed by the company.
 * Empty values hide the related UI gracefully (no broken links).
 */
export const siteConfig = {
  name: 'TradZone',
  tagline: 'Master the Markets',
  description:
    'TradZone Trading Institute offers structured stock market education through online and classroom courses for beginners, intermediate and advanced learners.',
  logo: '/images/tradzone-logo.jpeg',

  // Company contact information (configurable — verify locality spelling before final publish).
  phoneDisplay: '79047 59527',
  phoneHref: 'tel:+917904759527',
  email: 'Tradzone05@gmail.com',
  addressLines: [
    'No. 6, Thandhai Periyar Street,',
    'Oil Mill, Rajivpuram,',
    'Tiruvallur – 602001,',
    'Tamil Nadu, India.',
  ],
  city: 'Tiruvallur',

  // WhatsApp: country code + number, digits only.
  whatsappNumber: '919751520108',
  whatsappPrefill: 'Hello Tradzone, I would like to enquire about your stock market courses.',

  // Google Maps embed. A full place URL takes precedence; otherwise a text query is used.
  mapsQuery: "https://www.google.com/maps/place/13%C2%B007'20.4%22N+79%C2%B054'49.4%22E/@13.1223282,79.9111363,17z/data=!3m1!4b1!4m4!3m3!8m2!3d13.1223282!4d79.9137112?hl=en&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",

  // Social media links. Empty string = icon shown but NOT clickable until a real URL is configured.
  socialLinks: {
    instagram: 'https://www.instagram.com/tradzone_ins?bqrl=MW05eWV0a284NWFseA==',
    youtube: 'https://youtube.com/@tradzone_m2m?si=L31QaQKuv1E_tPBy',
    linkedin: '',
    telegram: '',
  },

  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
  },
};

export const isEmailConfigured = () =>
  Boolean(siteConfig.emailjs.serviceId && siteConfig.emailjs.templateId && siteConfig.emailjs.publicKey);

export const whatsappLink = () =>
  siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(siteConfig.whatsappPrefill)}`
    : '/contact';

export const mapsEmbedSrc = () => {
  if (!siteConfig.mapsQuery) return '';
  if (siteConfig.mapsQuery.startsWith('http')) {
    // Google Maps place links cannot be iframed directly (X-Frame-Options).
    // Extract the place coordinates and use the embeddable output=embed endpoint.
    const place = siteConfig.mapsQuery.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
    const view = siteConfig.mapsQuery.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
    const coords = place || view;
    return coords
      ? `https://www.google.com/maps?q=${coords[1]},${coords[2]}&z=17&output=embed`
      : `https://www.google.com/maps?q=${encodeURIComponent(siteConfig.city || 'TradZone')}&output=embed`;
  }
  return `https://www.google.com/maps?q=${encodeURIComponent(siteConfig.mapsQuery)}&output=embed`;
};

/** Clickable Google Maps link (opens in new tab). */
export const mapsLink = () => siteConfig.mapsQuery || '';

/** Google Maps directions link to the office coordinates. */
export const mapsDirectionsLink = () => {
  const lat = '13.1223282';
  const lng = '79.9137112';
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
};
