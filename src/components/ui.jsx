import { Fragment, useState } from 'react';
import { Link } from 'react-router-dom';
import Linked from './Linked';
import { altOf, sizeOf } from '../data/alt';
import { useCountUp, useInView, gsap, ScrollTrigger, reducedMotion } from './hooks';

export function Stat({ n, suffix, label }) {
  const [ref, seen] = useInView();
  const v = useCountUp(n, seen);
  return (
    <div className="stat" ref={ref}>
      <div className="stat-n">{v}<sup>{suffix}</sup></div>
      <div className="stat-l">{label}</div>
    </div>
  );
}

export function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="acc">
      {items.map((it, i) => (
        <div className={`acc-item ${open === i ? 'open' : ''}`} key={it.q}>
          <h3>
            <button aria-expanded={open === i} aria-controls={`acc-${i}`} id={`acc-b-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
              <span>{it.q}</span><svg className="acc-ar" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><path d="M3 11h15M12 5l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </h3>
          <div className="acc-panel" id={`acc-${i}`} role="region" aria-labelledby={`acc-b-${i}`}>
            <div><p><Linked text={it.a} /></p></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Words({ text }) {
  return text.split(' ').map((w, i) => <Fragment key={i}><span className="wd"><span style={{ '--i': i }}>{w}</span></span>{' '}</Fragment>);
}

export function CircleArrow() {
  return <svg className="carr" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="8.6" stroke="currentColor" strokeWidth="1.5" /><path d="M6.5 10h7M10.5 7l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function Arrow() {
  return <svg className="arr" width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M3 9h12M10 4l5 5-5 5" stroke="currentColor" strokeWidth="1.8" /></svg>;
}

export function SecHead({ eyebrow, title, text, center = false, children }) {
  return (
    <div className={`sec-head ${center ? 'center' : ''}`}>
      {eyebrow && <p className="eyebrow" data-reveal>{eyebrow}</p>}
      <h2 className="rv" data-words><Words text={title} /></h2>
      {text && <p className="lead" data-reveal><Linked text={text} /></p>}
      {children}
    </div>
  );
}

// Inner-page banner: rounded image, dark overlay, centred title + breadcrumb
export function PageHero({ title, intro, image, children, crumbs = [] }) {
  return (
    <section className="phero">
      <div className="phero-box">
        {image && <img className="phero-bg" src={image} alt={altOf(image)} {...sizeOf(image)} fetchPriority="high" decoding="async" />}
        <div className="phero-in">
          <h1 data-words className="rv"><Words text={title} /></h1>
          {crumbs.length > 0 && (
            <nav className="crumbs" aria-label="Breadcrumb">
              <ol>{crumbs.map((c, i) => <li key={i} aria-current={c.to ? undefined : "page"}>{c.to ? <Link to={c.to}>{c.label}</Link> : c.label}</li>)}</ol>
            </nav>
          )}
          {intro && <p className="lead" data-reveal><Linked text={intro} /></p>}
          {children}
        </div>
      </div>
    </section>
  );
}

export function CTA({ title = "Let's build something great together!", text = 'Tell us about your construction requirements and let Tayyab Construction Company help you plan your next project.', label = 'Get Free Quote' }) {
  return (
    <section className="cta-sec">
      <div className="wrap">
        <div className="cta-box">
          <div className="cta-copy">
            <h2 className="rv" data-words><Words text={title} /></h2>
            <p data-reveal>{text}</p>
            <Link className="btn btn-accent" to="/contact-us/" data-reveal>{label}<CircleArrow /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export { gsap, ScrollTrigger, reducedMotion };

// Every site image goes through Pic: descriptive alt text from one place, plus intrinsic width/height (no layout shift).
export function Pic({ src, alt, ...rest }) {
  return <img src={src} alt={alt || altOf(src)} {...sizeOf(src)} decoding="async" {...rest} />;
}
