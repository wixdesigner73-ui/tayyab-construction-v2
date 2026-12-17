// Public address the site is served from. Set VITE_SITE_URL (no trailing slash) in the deploy workflow;
// switch it to the custom domain once DNS points at the site.
const ENV = import.meta.env || (typeof process !== 'undefined' ? process.env : {});
export const BASE = (ENV.VITE_SITE_URL || 'https://tayyabconstructioncompany.com').replace(/\/$/, '');
export const BRAND = 'Tayyab Construction Company';
export const PAGES = {
  '/': { title: 'Tayyab Construction Company | Construction Company in Pakistan', desc: 'Tayyab Construction Company delivers professionally planned residential, commercial, industrial and agricultural construction across Pakistan, with 20+ years of experience.' },
  '/about-us/': { title: 'About Us | Tayyab Construction Company', desc: 'A Pakistan-based construction firm delivering structured, reliable building solutions for over 20 years across residential, commercial, industrial and agricultural projects.' },
  '/our-services/': { title: 'Construction Services in Pakistan | Tayyab Construction Company', desc: 'End-to-end construction and consultancy services: residential, commercial, industrial, warehouse, agricultural, technical and finishing, and real estate consultancy.' },
  '/projects/': { title: 'Projects | Tayyab Construction Company', desc: 'Selected residential, storage and planning projects by Tayyab Construction Company, a construction company in Lahore and Islamabad, Pakistan.' },
  '/careers/': { title: 'Careers | Tayyab Construction Company', desc: 'Join a Pakistan-based construction company built on engineering discipline and practical field experience. Send your CV to the Tayyab Construction team.' },
  '/contact-us/': { title: 'Contact Us & Get a Quote | Tayyab Construction Company', desc: 'Request a construction quotation. Call +92 321 8889004 or email info@tayyabconstruction.com. Offices in Lahore and Islamabad, Pakistan.' },
  '/blogs/': { title: 'Blogs | Tayyab Construction Company', desc: 'Articles and updates from Tayyab Construction Company, a leading construction company in Pakistan.' },
  '/faqs/': { title: 'FAQs | Tayyab Construction Company', desc: 'Answers about construction services, planning, material analysis, service areas and how to request a quotation from Tayyab Construction Company.' },
  '/privacy-policy/': { title: 'Privacy Policy | Tayyab Construction Company', desc: 'How Tayyab Construction Company handles information submitted through its website and contact forms.' },
  '/terms-and-conditions/': { title: 'Terms and Conditions | Tayyab Construction Company', desc: 'Terms governing the use of the Tayyab Construction Company website.' },
  '/license-and-certificates/': { title: 'License and Certificates | Tayyab Construction Company', desc: 'Licenses and certificates of Tayyab Construction Company.' },
};

// Faceted navigation for the Projects page: every facet is its own crawlable, pre-rendered URL.
export const PROJECT_FACETS = [
  { slug: 'residential', label: 'Residential', cat: 'Residential' },
  { slug: 'warehouse-storage', label: 'Warehouse & Storage', cat: 'Warehouse & Storage' },
  { slug: 'architectural-planning', label: 'Architectural Planning', cat: 'Architectural Planning' },
];
for (const f of PROJECT_FACETS) PAGES[`/projects/category/${f.slug}/`] = { title: `${f.label} Projects | ${BRAND}`, desc: `${f.label} projects by Tayyab Construction Company, a construction company in Lahore and Islamabad, Pakistan.` };

// Search-friendly lengths: titles up to ~60 characters, descriptions up to ~158.
export const clipDesc = (d, max = 158) => {
  if (d.length <= max) return d;
  const cut = d.slice(0, max); const stop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('; '));
  return stop > 90 ? cut.slice(0, stop + 1) : cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:\-–]$/, '') + '…';
};
export const serviceTitle = (s0) => {
  const s = { ...s0, name: serviceName(s0) };
  const full = `${s.name} | ${BRAND}`;
  if (full.length <= 62) return full;
  const mid = `${s.name} | Tayyab Construction`;
  return mid.length <= 62 ? mid : `${s.name} in Pakistan`.length <= 62 ? `${s.name} in Pakistan` : s.name;
};

export const NAME_FIX = {
  'industrial-factory-construction-services': 'Industrial & Factory Construction Services',
  'warehouse-storage-construction-services': 'Warehouse & Storage Construction Services',
  'agricultural-livestock-construction-services': 'Agricultural & Livestock Construction Services',
  'pent-house-construction-services': 'Penthouse Construction Services',
};
export const serviceName = (s) => NAME_FIX[s.path.split('/').filter(Boolean).pop()] || s.name;
