import { Link } from 'react-router-dom';
import { Logo } from './Header';
import { SITE, CATEGORY_ORDER, serviceByPath } from '../data/site';

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-contact">
          <div className="ftr-ci">
            <span className="ico" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" /></svg></span>
            <div><p className="ftr-t">Call Support Center 24/7</p><a href={SITE.phoneHref}>{SITE.phone}</a></div>
          </div>
          <div className="ftr-ci">
            <span className="ico" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg></span>
            <div><p className="ftr-t">Write To Us</p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
          </div>
          <Link to="/contact-us/" className="btn btn-accent">Get in touch with us</Link>
        </div>
        <div className="ftr-grid">
          <div className="ftr-brand">
            <Logo />
            <p>Professional construction, finishing, architectural planning, building material analysis and real estate consultancy, delivered with precision and accountability across Pakistan.</p>
          </div>
          <div>
            <h2>Our Services</h2>
            <ul>{CATEGORY_ORDER.map((p) => { const s = serviceByPath(p); return s ? <li key={p}><Link to={p}>{s.name.replace(/ Services$/, '')}</Link></li> : null; })}</ul>
          </div>
          <div>
            <h2>Company</h2>
            <ul>
              <li><Link to="/about-us/">About Us</Link></li><li><Link to="/our-services/">Services</Link></li><li><Link to="/projects/">Projects</Link></li>
              <li><Link to="/blogs/">Blog</Link></li><li><Link to="/careers/">Careers</Link></li><li><Link to="/faqs/">FAQs</Link></li>
            </ul>
          </div>
          <div>
            <h2>Contact Us</h2>
            <ul>
              <li><a href={SITE.phoneHref}>{SITE.phone}</a></li>
              <li><a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp us</a></li>
              <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li>{SITE.locations}</li>
            </ul>
          </div>
        </div>
        <div className="ftr-bot">
          <span>Copyright © {SITE.year} Tayyab Construction Company. All rights reserved.</span>
          <span className="ftr-legal"><Link to="/privacy-policy/">Privacy Policy</Link><Link to="/terms-and-conditions/">Terms and Conditions</Link><Link to="/license-and-certificates/">License and Certificates</Link></span>
        </div>
      </div>
    </footer>
  );
}
