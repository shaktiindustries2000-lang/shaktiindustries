// Placeholder company details. Move to the database/admin panel in Phase 4.
export const site = {
  name: 'Shakti Industries',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  phone: '+91 00000 00000', email: 'info@example.com',
  whatsapp: '910000000000', // digits only, with country code
  address: 'Update your factory address here',
  tagline: 'Complete Solutions for Paint Manufacturing Machinery',
};
export const waLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
