import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { IMG, SITE, categories, childrenOf, CATEGORY_ORDER, PROJECTS } from '../data/site';
import { CircleArrow, Pic } from './ui';

const CATS = [...categories].sort((a, b) => CATEGORY_ORDER.indexOf(a.path) - CATEGORY_ORDER.indexOf(b.path));
const PAGES_MENU = [
  { label: 'Careers', to: '/careers/' }, { label: 'FAQs', to: '/faqs/' }, { label: 'License & Certificates', to: '/license-and-certificates/' },
  { label: 'Privacy Policy', to: '/privacy-policy/' }, { label: 'Terms & Conditions', to: '/terms-and-conditions/' },
];

export function Logo({ light = false }) {
  return (
    <Link to="/" className={`logo ${light ? 'light' : ''}`} aria-label="Tayyab Construction Company home">
      <span className="logo-mark"><Pic src={IMG('logo-transparent.webp')} alt="Tayyab Construction Company logo" width="34" height="41" /></span>
      <span className="logo-word">TAYYAB<small>CONSTRUCTION CO.</small></span>
    </Link>
  );
}

const Chevron = () => <svg width="10" height="6" viewBox="0 0 9 6" aria-hidden="true"><path d="M1 1l3.5 3.5L8 1" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [shut, setShut] = useState(false);
  const { pathname, hash } = useLocation();
  useEffect(() => { setOpen(false); setShut(true); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); }, [pathname, hash]);
  useEffect(() => { document.body.classList.toggle('lock', open); }, [open]);
  const cls = ({ isActive }) => (isActive ? 'active' : '');
  return (
    <header className={`hdr ${open ? 'open' : ''} ${shut ? 'shut' : ''}`}>
      {/* CSS-only menu toggle: works with JavaScript disabled */}
      <input type="checkbox" id="nav-toggle" className="nav-chk" checked={open} onChange={(e) => setOpen(e.target.checked)} aria-label="Toggle navigation menu" />
      <div className="hdr-in">
        <Logo light />
        <nav className="nav" aria-label="Primary" onMouseLeave={() => setShut(false)}>
          <NavLink to="/" end className={cls}>Home</NavLink>
          <NavLink to="/about-us/" className={cls}>About Us</NavLink>
          <div className="nav-item has-sub has-mega" onMouseEnter={() => setShut(false)}>
            <NavLink to="/our-services/" className={({ isActive }) => (isActive || pathname.startsWith('/our-services/') ? 'active' : '')}>Services<Chevron /></NavLink>
            <div className="sub mega" role="menu" aria-label="Services">
              <div className="mega-in">
                {CATS.map((c, i) => (
                  <div key={c.path} className="mega-col" style={{ '--i': i }}>
                    <Link to={c.path} className="mega-h" role="menuitem"><b>{String(i + 1).padStart(2, '0')}</b><span>{c.name.replace(/ Services$/, '')}</span></Link>
                    {childrenOf(c.path).map((k) => <Link key={k.path} to={k.path} role="menuitem" className="mega-l"><span>{k.name.replace(/ Services$/, '')}</span><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" /></svg></Link>)}
                  </div>
                ))}
                <div className="mega-feat" style={{ '--i': 7 }}>
                  <Pic src={IMG('crane.webp')} />
                  <div className="mf-body">
                    <p className="mf-t">Not sure where to start?</p>
                    <p>Tell us about your plot and plans. We will guide you.</p>
                    <Link to="/contact-us/" className="btn btn-accent" role="menuitem">Get a Free Quote</Link>
                    <a className="mf-tel" href={SITE.phoneHref}>{SITE.phone}</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="nav-item has-sub" onMouseEnter={() => setShut(false)}>
            <NavLink to="/projects/" className={cls}>Projects<Chevron /></NavLink>
            <div className="sub" role="menu" aria-label="Projects">
              {PROJECTS.map((p) => <Link key={p.title} to={`/projects/#${p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} role="menuitem">{p.title}</Link>)}
            </div>
          </div>
          <NavLink to="/blogs/" className={cls}>Blog</NavLink>
          <div className="nav-item has-sub" onMouseEnter={() => setShut(false)}>
            <button type="button" aria-haspopup="true" className={PAGES_MENU.some((m) => m.to === pathname) ? 'active' : ''}>Pages<Chevron /></button>
            <div className="sub" role="menu" aria-label="Pages">
              {PAGES_MENU.map((m) => <Link key={m.to} to={m.to} role="menuitem">{m.label}</Link>)}
            </div>
          </div>
        </nav>
        <Link to="/contact-us/" className="btn btn-accent hdr-cta">Contact Us</Link>
        <label className="burger" htmlFor="nav-toggle" aria-hidden="true"><span /><span /><span /></label>
      </div>
      <div className="mnav" aria-hidden={!open}>
        <Link to="/" tabIndex={open ? 0 : -1}>Home</Link>
        <Link to="/about-us/" tabIndex={open ? 0 : -1}>About Us</Link>
        <Link to="/our-services/" tabIndex={open ? 0 : -1}>Services</Link>
        <div className="mnav-sub">{CATS.map((c) => <Link key={c.path} to={c.path} tabIndex={open ? 0 : -1}>{c.name}</Link>)}</div>
        <Link to="/projects/" tabIndex={open ? 0 : -1}>Projects</Link>
        <Link to="/blogs/" tabIndex={open ? 0 : -1}>Blog</Link>
        <Link to="/careers/" tabIndex={open ? 0 : -1}>Careers</Link>
        <Link to="/faqs/" tabIndex={open ? 0 : -1}>FAQs</Link>
        <Link to="/contact-us/" tabIndex={open ? 0 : -1}>Contact Us</Link>
        <div className="mnav-foot"><a href={SITE.phoneHref}>{SITE.phone}</a><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
      </div>
    </header>
  );
}
