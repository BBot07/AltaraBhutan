// The business as search engines see it (JSON-LD on every public page). Keep in step with the footer and enquiry page.
export const socialProfiles = {
  facebook: 'https://www.facebook.com/altarabhutan',
  instagram: 'https://www.instagram.com/altarabhutan',
  tiktok: 'https://www.tiktok.com/@altara.bhutan',
};

export const business = (site: URL) => ({
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  '@id': new URL('/#business', site).toString(),
  name: 'Altara Bhutan',
  url: new URL('/', site).toString(),
  logo: new URL('/assets/images/logo/logo.svg', site).toString(),
  image: new URL('/assets/images/image/taktshang.webp', site).toString(),
  email: 'hello@altarabhutan.com',
  telephone: '+97517590787',
  sameAs: Object.values(socialProfiles),
  address: { '@type': 'PostalAddress', streetAddress: 'Jalikhar', addressLocality: 'Jakar', addressRegion: 'Bumthang', postalCode: '34001', addressCountry: 'BT' },
});
