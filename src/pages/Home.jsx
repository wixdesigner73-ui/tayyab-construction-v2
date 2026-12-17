import { Link } from 'react-router-dom';
import Seo, { orgLd } from '../components/Seo';
import { Stat, Accordion, CTA, Arrow, CircleArrow, SecHead, Words } from '../components/ui';
import { useReveals } from '../components/hooks';
import { FOUR, STATS, PROJECTS, FAQS, PRINCIPLES, GALLERY, IMG, SITE } from '../data/site';
import { PAGES } from '../data/meta.mjs';

const CARD_IMG = ['villa.webp', 'towers.webp', 'towercrane.webp', 'warehouse.webp'];
const CHECKS = ['Comprehensive Services', 'Advanced Technology', 'Transparent Communication'];
const WHY = [
  { t: 'Planned Execution', d: 'Detailed site analysis, precise cost estimation and strategic material selection are integrated into the early stages to minimise risk.', stat: STATS[0], icon: 'bulb' },
  { t: 'Quality Craftsmanship', d: 'Skilled labour, experienced supervisors and structured workflows keep every phase monitored without compromising workmanship.', stat: STATS[1], icon: 'hand' },
  { t: 'Expertise And Experience', d: 'Over 20 years of practical field experience across residential, commercial, industrial and agricultural construction.', stat: STATS[2], icon: 'medal' },
];
const WHY_IMG = ['site-tower.webp', 'rebar.webp', 'towercrane.webp'];
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const Icon = ({ k }) => (
  <svg width="54" height="54" viewBox="0 0 54 54" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {k === 'bulb' && <><path d="M27 6a14 14 0 00-8 25.5V37h16v-5.5A14 14 0 0027 6z" /><path d="M21 43h12M23 48h8" /></>}
    {k === 'hand' && <><path d="M6 34l10-4 10 4h8a4 4 0 010 8H20l-14-2z" /><path d="M27 8l3.2 6.5 7.2 1-5.2 5 1.2 7.1L27 24.2l-6.4 3.4 1.2-7.1-5.2-5 7.2-1z" /></>}
    {k === 'medal' && <><circle cx="27" cy="22" r="11" /><path d="M20 31l-4 15 11-5 11 5-4-15" /><path d="M23 22l3 3 5-6" /></>}
  </svg>
);

function Hero() {
  return (
    <section className="hero-wrap">
      <div className="hero">
        <div className="hero-bgw"><div className="hero-bg" data-parallax style={{ backgroundImage: `url(${IMG('towercrane.webp')})` }} /></div>
        <div className="hero-in">
          <h3 className="eyebrow light" data-reveal>Welcome to Tayyab Construction</h3>
          <h1 data-words><Words text="Building your vision from ground to completion." /></h1>
          <p data-reveal style={{ '--d': '300ms' }}>Tayyab Construction Company delivers professionally planned residential, commercial, industrial and agricultural construction solutions across Pakistan.</p>
          <div className="hero-btns" data-reveal style={{ '--d': '450ms' }}>
            <Link to="/contact-us/" className="btn btn-accent">Get Started<CircleArrow /></Link>
            <Link to="/projects/" className="btn btn-outline">View Projects<CircleArrow /></Link>
          </div>
        </div>
      </div>
      <div className="hero-stats wrap">
        <div className="stats-card" data-reveal>{STATS.map((s) => <Stat key={s.label} {...s} />)}</div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="sec about-h">
      <div className="wrap about-h-grid">
        <div className="about-h-img" data-slide="left">
          <div className="imgbox"><img data-parallax src={IMG('site-foundation.webp')} alt="Tayyab Construction supervisor inspecting foundation reinforcement" loading="lazy" /></div>
          <div className="about-badge"><b>20+</b><span>Years of experience</span></div>
        </div>
        <div className="about-h-copy">
          <h3 className="eyebrow" data-reveal>About Us</h3>
          <h2 className="rv" data-words><Words text="Reliable construction that lasts a lifetime" /></h2>
          <p data-reveal>Tayyab Construction Company is a Pakistan-based firm delivering structured, reliable building solutions. Each project is approached with a clear focus on functionality, durability and long-term performance, so every structure aligns with client expectations and local conditions.</p>
          <div className="soft-box" data-reveal>
            <ul className="checks">{CHECKS.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
          <div className="about-actions" data-reveal>
            <Link to="/contact-us/" className="btn btn-accent">Get Free Quote<CircleArrow /></Link>
            <a className="callbox" href={SITE.phoneHref}><span className="ico" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" /></svg></span><span><small>Call support center 24X7</small><b>{SITE.phone}</b></span></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="sec soft bp services-h">
      <div className="wrap">
        <SecHead center eyebrow="Our Services" title="Our construction services" text="We specialise in a wide range of construction services, including residential, commercial, industrial and agricultural projects." />
        <div className="grid4">
          {FOUR.map((f, i) => (
            <Link to={f.to} className="scard" key={f.to} data-reveal style={{ '--d': `${i * 90}ms` }}>
              <img data-zoom src={IMG(CARD_IMG[i])} alt="" loading="lazy" />
              <div className="scard-in"><h3>{f.title}</h3><p>{f.text}</p><span className="more">View More <Arrow /></span></div>
            </Link>
          ))}
        </div>
        <div className="center-btn" data-reveal><Link to="/our-services/" className="btn btn-accent">View All Services<CircleArrow /></Link></div>
      </div>
    </section>
  );
}

function Why() {
  const cells = [];
  [0, 1, 2].forEach((i) => {
    const text = (
      <article className="wcard" key={`t${i}`} data-reveal style={{ '--d': `${i * 100}ms` }}>
        <span className="wicon"><Icon k={WHY[i].icon} /></span>
        <h3>{WHY[i].t}</h3><p>{WHY[i].d}</p>
        <div className="wmetric"><Stat {...WHY[i].stat} /></div>
      </article>
    );
    const img = <div className="wimg" key={`i${i}`} data-reveal style={{ '--d': `${i * 100}ms` }}><img data-zoom src={IMG(WHY_IMG[i])} alt="" loading="lazy" /></div>;
    cells.push(i % 2 === 0 ? [text, img] : [img, text]);
  });
  // row 1: text, image, text   row 2: image, text, image
  const row1 = [cells[0][0], cells[0][1], cells[2][0]];
  const row2 = [cells[1][0], cells[1][1], cells[2][1]];
  return (
    <section className="sec why-h">
      <div className="wrap">
        <SecHead center eyebrow="Why choose us?" title="Why we're your best choice" text="Developed around close collaboration with clients, our approach combines industry knowledge, field experience and disciplined execution on every site." />
        <div className="why3">{row1}{row2}</div>
      </div>
    </section>
  );
}

function ProjectsH() {
  return (
    <section className="sec soft bp projects-h">
      <div className="wrap">
        <SecHead center eyebrow="Our Projects" title="Explore our diverse range of projects" text="A selection of work from Tayyab Construction Company's portfolio." />
        <div className="grid4">
          {PROJECTS.slice(0, 4).map((p, i) => (
            <Link to={`/projects/#${slug(p.title)}`} className="scard tall" key={p.title} data-reveal style={{ '--d': `${i * 90}ms` }}>
              <img data-zoom src={p.img} alt={`${p.title} by Tayyab Construction Company`} loading="lazy" />
              <div className="scard-in"><h3>{p.title}</h3><p>{p.cat}</p><span className="more">View More <Arrow /></span></div>
            </Link>
          ))}
        </div>
        <div className="center-btn" data-reveal><Link to="/projects/" className="btn btn-dark">View All Projects<CircleArrow /></Link></div>
      </div>
    </section>
  );
}

function Principles() {
  return (
    <section className="sec testi">
      <div className="wrap">
        <SecHead center eyebrow="How we work" title="The principles we build by" text="Our approach to every project, from planning to handover." />
        <div className="grid3 snap">
          {PRINCIPLES.map((p, i) => (
            <figure className="tcard" key={p.t} data-reveal style={{ '--d': `${i * 100}ms` }}>
              <span className="tq" aria-hidden="true">“</span>
              <blockquote><p>{p.d}</p></blockquote>
              <figcaption><img src={GALLERY[i + 1].src} alt="" loading="lazy" /><span><b>{p.t}</b><small>Tayyab Construction Company</small></span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqH() {
  return (
    <section className="sec soft bp faq-h">
      <div className="wrap">
        <SecHead center eyebrow="FAQs" title="Got questions? We've got answers" text="Answers to the questions we hear most from clients across Pakistan." />
        <div className="faq-h-grid">
          <div className="faq-collage" data-slide="left">
            {GALLERY.slice(0, 4).map((g, i) => <div className={`fc fc${i}`} key={g.src}><img data-zoom src={g.src} alt={g.alt} loading="lazy" /></div>)}
            <span className="fc-badge" aria-hidden="true"><img src={IMG('logo.jpg')} alt="" /></span>
          </div>
          <div data-slide="right"><Accordion items={FAQS.slice(0, 4)} /></div>
        </div>
      </div>
    </section>
  );
}

function Blog() {
  return (
    <section className="sec blog-h">
      <div className="wrap">
        <SecHead center eyebrow="News & Blog" title="Articles & blog posts" text="Updates and guides from Tayyab Construction Company." />
        <div className="grid2">
          <article className="bcard" data-reveal>
            <Link to="/blogs/" className="bcard-img"><img data-zoom src={IMG('towers.webp')} alt="" loading="lazy" /></Link>
            <div className="bcard-body"><time dateTime="2025-12-16">December 16, 2025</time><h3><Link to="/blogs/">Best Construction Company in Pakistan</Link></h3><Link to="/blogs/" className="more">Read more <Arrow /></Link></div>
          </article>
          <article className="bcard" data-reveal style={{ '--d': '100ms' }}>
            <Link to="/blogs/" className="bcard-img"><img data-zoom src={IMG('tameer.webp')} alt="" loading="lazy" /></Link>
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
