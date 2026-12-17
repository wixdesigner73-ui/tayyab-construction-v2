import { Fragment } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SERVICES } from '../data/site';

// Contextual internal linking: links the first mention of a service in running text to that service's page.
// Phrases come from the service catalogue itself, so links stay correct when services are added or renamed.
const bySlug = (slug) => SERVICES.find((s) => s.slug === slug);
const SHORT = {
  villa: 'villa-construction-services', apartment: 'apartment-construction-services', farmhouse: 'farmhouse-construction-services',
  penthouse: 'pent-house-construction-services', godown: 'godown-construction-services', 'cold storage': 'cold-storage-construction-services',
  warehouse: 'warehouse-construction-services', 'poultry farm': 'poultry-farm-construction-service', 'dairy shed': 'dairy-shed-construction-services',
  'cattle shed': 'cattle-shed-construction-company', 'goat shed': 'goat-shed-construction-company', 'rice mill': 'rice-mill-construction-services',
  'flour mill': 'flour-mill-construction-services', 'textile mill': 'textile-mill-construction-services', marquee: 'marquee-construction-services',
  'map drawing': 'map-drawing-services', 'architectural planning': 'map-drawing-services', 'interior finishing': 'interior-finishing-services',
  'exterior finishing': 'exterior-finishing-services', 'building material analysis': 'building-material-analysis-services',
  'building quality analysis': 'building-quality-analysis-services', 'real estate consultancy': 'real-estate-consultancy',
  'storage facility': 'warehouse-storage-construction-services', 'warehouse and storage': 'warehouse-storage-construction-services',
};
const phrases = (() => {
  const out = [];
  for (const s of SERVICES) if (s.path !== '/our-services/') out.push([s.name.toLowerCase().replace(/ services?$/, '').replace(/ company$/, ''), s.path]);
  for (const [k, slug] of Object.entries(SHORT)) { const s = bySlug(slug); if (s) out.push([k, s.path]); }
  const seen = new Set();
  return out.filter(([k]) => (seen.has(k) ? false : seen.add(k))).sort((a, b) => b[0].length - a[0].length);
})();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const re = new RegExp(`\\b(${phrases.map(([k]) => esc(k) + (/[a-z]$/.test(k) ? '(?:e?s)?' : '')).join('|')})\\b`, 'gi');
const target = (m) => { const k = m.toLowerCase(); const hit = phrases.find(([p]) => k === p || k === p + 's' || k === p + 'es'); return hit && hit[1]; };

export default function Linked({ text, max = 3 }) {
  const { pathname } = useLocation();
  if (typeof text !== 'string') return text;
  const used = new Set([pathname]);
  const out = []; let last = 0, n = 0, m;
  re.lastIndex = 0;
  while ((m = re.exec(text)) && n < max) {
    const to = target(m[0]);
    if (!to || used.has(to)) continue;
    used.add(to); n++;
    out.push(text.slice(last, m.index), <Link key={m.index} to={to} className="ilink">{m[0]}</Link>);
    last = m.index + m[0].length;
  }
  if (!n) return text;
  out.push(text.slice(last));
  return out.map((x, i) => <Fragment key={i}>{x}</Fragment>);
}
