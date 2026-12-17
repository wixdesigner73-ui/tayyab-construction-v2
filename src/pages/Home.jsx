import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo, { orgLd } from '../components/Seo';
import { Stat, Accordion, CTA, Arrow, SecHead } from '../components/ui';
import { useReveals } from '../components/hooks';
import { FOUR, STATS, PROJECTS, FAQS, PRINCIPLES, GALLERY, IMG, SITE } from '../data/site';
import { PAGES } from '../data/meta.mjs';

const CARD_IMG = ['villa.webp', 'towers.webp', 'towercrane.webp', 'warehouse.webp'];
const CHECKS = ['Comprehensive Services', 'Advanced Technology', 'Transparent Communication'];
const WHY = [
  { t: 'Planned Execution', d: 'Detailed site analysis, precise cost estimation and strategic material selection are integrated into the early stages to minimise risk.', img: 'plans.webp', stat: STATS[0] },
  { t: 'Quality Craftsmanship', d: 'Skilled labour, experienced supervisors and structured workflows keep every phase monitored without compromising workmanship.', img: 'rebar.webp', stat: STATS[1] },
  { t: 'Expertise And Experience', d: 'Over 20 years of practical field experience across residential, commercial, industrial and agricultural construction.', img: 'team.webp', stat: STATS[2] },
];

function Hero() {
  return (
    <section className="hero-wrap">
      <div className="hero" style={{ backgroundImage: `url(${IMG('towercrane.webp')})` }}>
        <div className="hero-in">
          <h3 className="eyebrow light">Welcome to Tayyab Construction</h3>
          <h1>Building your vision from ground to completion.</h1>
          <p>Tayyab Construction Company delivers professionally planned residential, commercial, industrial and agricultural construction solutions across Pakistan.</p>
          <div className="hero-btns">
            <Link to="/contact-us/" className="btn btn-accent">Get Started</Link>
            <Link to="/projects/" className="btn btn-outline">View Projects</Link>
          </div>
        </div>
      </div>
      <div className="hero-stats wrap">
        <div className="stats-card">{STATS.map((s) => <Stat key={s.label} {...s} />)}</div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="sec about-h">
      <div className="wrap about-h-grid">
        <div className="about-h-img" data-reveal>
          <img src={IMG('site-foundation.webp')} alt="Tayyab Construction supervisor inspecting foundation reinforcement" loading="lazy" />
          <div className="about-badge"><b>20+</b><span>Years of experience</span></div>
        </div>
        <div className="about-h-copy">
          <h3 className="eyebrow" data-reveal>About Us</h3>
          <h2 className="rv" data-reveal>Reliable construction that lasts a lifetime</h2>
          <p data-reveal>Tayyab Construction Company is a Pakistan-based firm delivering structured, reliable building solutions. Each project is approached with a clear focus on functionality, durability and long-term performance, so every structure aligns with client expectations and local conditions.</p>
          <div className="soft-box" data-reveal>
            <ul className="checks">{CHECKS.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
          <div className="about-actions" data-reveal>
            <Link to="/contact-us/" className="btn btn-accent">Get Free Quote</Link>
            <a className="callbox" href={SITE.phoneHref}><span className="ico" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" /></svg></span><span><small>Call support center 24X7</small><b>{SITE.phone}</b></span></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="sec soft services-h">
      <div className="wrap">
        <SecHead center eyebrow="Our Services" title="Our construction services" text="We specialise in a wide range of construction services, including residential, commercial, industrial and agricultural projects." />
        <div className="grid4">
          {FOUR.map((f, i) => (
            <article className="card" key={f.to} data-reveal style={{ '--d': `${i * 80}ms` }}>
              <Link to={f.to} className="card-img"><img src={IMG(CARD_IMG[i])} alt={f.title} loading="lazy" /></Link>
              <div className="card-body">
                <h3><Link to={f.to}>{f.title}</Link></h3>
                <p>{f.text}</p>
                <Link to={f.to} className="more">View More <Arrow /></Link>
              </div>
            </article>
          ))}
        </div>
        <div className="center-btn" data-reveal><Link to="/our-services/" className="btn btn-accent">View All Services</Link></div>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section className="sec why-h">
      <div className="wrap why-grid">
        <div className="why-head">
          <h3 className="eyebrow" data-reveal>Why choose us?</h3>
          <h2 className="rv" data-reveal>Why we're your best choice</h2>
          <p className="lead" data-reveal>Developed around close collaboration with clients, our approach combines industry knowledge, field experience and disciplined execution on every site.</p>
          <Link to="/about-us/" className="btn btn-accent" data-reveal>About Us</Link>
        </div>
        <div className="why-list">
          {WHY.map((w, i) => (
            <article className="why-item" key={w.t} data-reveal style={{ '--d': `${i * 80}ms` }}>
              <div className="why-t"><span className="why-n">{String(i + 1).padStart(2, '0')}</span><h3>{w.t}</h3><p>{w.d}</p></div>
              <div className="why-m"><b>{w.stat.n}{w.stat.suffix}</b><span>{w.stat.label}</span></div>
              <img src={IMG(w.img)} alt="" loading="lazy" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsH() {
  return (
    <section className="sec soft projects-h">
      <div className="wrap">
        <SecHead center eyebrow="Our Projects" title="Explore our diverse range of projects" text="A selection of work from Tayyab Construction Company's portfolio." />
        <div className="grid4 p4">
          {PROJECTS.slice(0, 4).map((p, i) => (
            <article className="pcard" key={p.title} data-reveal style={{ '--d': `${i * 80}ms` }}>
              <Link to="/projects/" className="pcard-img"><img src={p.img} alt={`${p.title} by Tayyab Construction Company`} loading="lazy" /></Link>
              <div className="pcard-body"><h4><Link to="/projects/">{p.title}</Link></h4><p>{p.cat}</p><Link to="/projects/" className="more">View More <Arrow /></Link></div>
            </article>
          ))}
        </div>
        <div className="center-btn" data-reveal><Link to="/projects/" className="btn btn-accent">View All Projects</Link></div>
      </div>
    </section>
  );
}

function Principles() {
  const [i, setI] = useState(0);
  useEffect(() => { const id = setInterval(() => setI((v) => (v + 1) % PRINCIPLES.length), 6500); return () => clearInterval(id); }, []);
  const p = PRINCIPLES[i];
  return (
    <section className="sec testi">
      <div className="wrap testi-grid">
        <div>
          <h3 className="eyebrow" data-reveal>How we work</h3>
          <h2 className="rv" data-reveal>The principles we build by</h2>
          <p className="lead" data-reveal>Our approach to every project, from planning to handover.</p>
          <div className="dots" role="tablist" aria-label="Principles" data-reveal>{PRINCIPLES.map((x, k) => <button key={x.t} role="tab" aria-selected={k === i} aria-label={x.t} className={k === i ? 'on' : ''} onClick={() => setI(k)} />)}</div>
        </div>
        <figure className="testi-card" key={i}>
          <blockquote><p>{p.d}</p></blockquote>
          <figcaption><img src={GALLERY[i % GALLERY.length].src} alt="" /><span><b>{p.t}</b><small>Tayyab Construction Company</small></span></figcaption>
        </figure>
      </div>
    </section>
  );
}

function FaqH() {
  return (
    <section className="sec faq-h">
      <div className="wrap faq-h-grid">
        <div className="faq-h-copy">
          <h3 className="eyebrow" data-reveal>FAQs</h3>
          <h2 className="rv" data-reveal>Got questions? We've got answers</h2>
          <div className="faq-imgs" data-reveal>{GALLERY.slice(0, 4).map((g) => <img key={g.src} src={g.src} alt={g.alt} loading="lazy" />)}</div>
        </div>
        <Accordion items={FAQS.slice(0, 4)} />
      </div>
    </section>
  );
}

function Blog() {
  return (
    <section className="sec soft blog-h">
      <div className="wrap">
        <SecHead center eyebrow="News & Blog" title="Articles & blog posts" text="Updates and guides from Tayyab Construction Company." />
        <div className="grid2">
          <article className="bcard" data-reveal>
            <Link to="/blogs/" className="bcard-img"><img src={IMG('towers.webp')} alt="" loading="lazy" /></Link>
            <div className="bcard-body"><time dateTime="2025-12-16">December 16, 2025</time><h3><Link to="/blogs/">Best Construction Company in Pakistan</Link></h3><Link to="/blogs/" className="more">Read more <Arrow /></Link></div>
          </article>
          <article className="bcard" data-reveal style={{ '--d': '80ms' }}>
            <Link to="/blogs/" className="bcard-img"><img src={IMG('tameer.webp')} alt="" loading="lazy" /></Link>
            <div className="bcard-body"><time>Construction guide</time><h3><Link to="/blogs/">Tameer — Bunyad Se Takmeel Tak</Link></h3><Link to="/blogs/" className="more">Read more <Arrow /></Link></div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  useReveals('home');
  const m = PAGES['/'];
  return (
    <>
      <Seo {...m} path="/" jsonLd={orgLd} />
      <Hero />
      <About />
      <Services />
      <Why />
      <ProjectsH />
      <CTA />
      <Principles />
      <FaqH />
      <Blog />
    </>
  );
}
