import { Link, useLocation } from 'react-router-dom';
import Linked from '../components/Linked';
import Seo, { orgLd } from '../components/Seo';
import { PageHero, CTA, Arrow, CircleArrow, Words, SecHead, Accordion, Stat, Pic } from '../components/ui';
import { useReveals } from '../components/hooks';
import { SERVICES, serviceByPath, childrenOf, CATEGORY_ORDER, STAGES4, QUALITY_POINTS, GALLERY, STATS, FAQS, SITE, IMG } from '../data/site';
import { PAGES, BASE, BRAND, serviceTitle, clipDesc } from '../data/meta.mjs';
import NotFound from './NotFound';

const pad = (n) => String(n).padStart(2, '0');
const short = (n) => n.replace(/ (Construction )?Services?$/i, '');

export function ServicesIndex() {
  useReveals('svc');
  const m = PAGES['/our-services/'];
  const cats = CATEGORY_ORDER.map(serviceByPath).filter(Boolean);
  return (
    <>
      <Seo {...m} path="/our-services/" jsonLd={orgLd} />
      <PageHero title="Our Construction Services" image={IMG('crane.webp')}
        intro="End-to-end construction and consultancy across Pakistan: residential, commercial, industrial, agricultural, warehouse and technical works."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]} />

      <section className="sec bp">
        <div className="wrap">
          <SecHead center eyebrow="What we do" title="Everything you need to build, under one roof" text="Choose a category to see the individual services, or jump straight to the one you need." />
          <div className="grid3 cats">
            {cats.map((c, i) => (
              <Link to={c.path} className="scard wide" key={c.path} data-reveal style={{ '--d': `${(i % 3) * 90}ms` }}>
                <Pic data-zoom src={c.image} loading="lazy" />
                <span className="scard-num">{pad(i + 1)}</span>
                <div className="scard-in"><h3>{c.name}</h3><p>{c.desc}</p><span className="more">{childrenOf(c.path).length} services <Arrow /></span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {cats.map((c, ci) => {
        const kids = childrenOf(c.path);
        return (
          <section className={`sec cat-sec ${ci % 2 === 0 ? 'soft' : ''}`} key={c.path} id={c.path.split('/').filter(Boolean).pop()}>
            <div className="wrap cat-grid">
              <div className="cat-copy">
                <span className="cat-n" data-reveal>{pad(ci + 1)}</span>
                <h2 className="rv" data-words><Words text={c.name} /></h2>
                <p data-reveal>{c.desc}</p>
                <Link to={c.path} className="btn btn-accent" data-reveal>Explore {short(c.name)}<CircleArrow /></Link>
              </div>
              <div className="kid-grid">
                {kids.map((k, i) => (
                  <Link to={k.path} className="kcard" key={k.path} data-reveal style={{ '--d': `${(i % 2) * 90}ms` }}>
                    <span className="kcard-img"><Pic data-zoom src={k.image} loading="lazy" /></span>
                    <span className="kcard-t">{k.name}</span>
                    <span className="kcard-go"><CircleArrow /></span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="stat-band">
        <div className="wrap stat-band-in">{STATS.map((s) => <Stat key={s.label} {...s} />)}</div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SecHead center eyebrow="How we work" title="Four stages, one point of contact" text="Every service follows the same disciplined path from first conversation to handover." />
          <ol className="steps">{STAGES4.map((st, i) => <li key={st.t} data-reveal style={{ '--d': `${i * 100}ms` }}><span className="step-n">{pad(i + 1)}</span><h3>{st.t}</h3><p>{st.d}</p></li>)}</ol>
        </div>
      </section>
      <CTA title="Discuss your construction requirements" text="Contact us today to review your project requirements." />
    </>
  );
}

const isHeading = (l) => l.length < 85 && !/[.:]$/.test(l);
function parse(lines) {
  const blocks = []; let cur = null;
  lines.forEach((l) => {
    if (isHeading(l)) { cur = { h: l, ps: [] }; blocks.push(cur); }
    else { if (!cur) { cur = { h: '', ps: [] }; blocks.push(cur); } cur.ps.push(l); }
  });
  return blocks;
}

export default function ServiceDetail() {
  const { pathname } = useLocation();
  const s = serviceByPath(pathname.endsWith('/') ? pathname : pathname + '/');
  useReveals(pathname);
  if (!s) return <NotFound />;

  const kids = childrenOf(s.path);
  const parent = s.parent && s.parent !== '/our-services/' ? serviceByPath(s.parent) : null;
  const top = s.parent === '/our-services/' ? s : parent;
  const kidNames = kids.map((k) => k.name.toLowerCase());
  let blocks = parse(s.body).filter((b) => !/^contact the /i.test(b.h) || b.ps.length);
  blocks = blocks.filter((b) => !kidNames.includes(b.h.toLowerCase()) && !(b.h === s.name && !b.ps.length));
  const scope = blocks.filter((b) => b.h && b.ps.length === 1 && b.ps[0].length < 170 && b.h.length < 60);
  const editorial = blocks.filter((b) => !scope.includes(b) && (b.ps.length || b.h));
  const related = (kids.length ? kids : SERVICES.filter((x) => x.parent === s.parent && x.path !== s.path)).slice(0, 6);
  const siblings = related.length ? related : SERVICES.filter((x) => x.parent === '/our-services/' && x.path !== s.path).slice(0, 3);
  const sideList = top ? [top, ...childrenOf(top.path)] : SERVICES.filter((x) => x.parent === '/our-services/');
  const photos = GALLERY.filter((g) => g.src !== s.image).slice(0, 3);
  const jsonLd = [orgLd, {
    '@context': 'https://schema.org', '@type': 'Service', name: s.name, serviceType: s.name, description: s.desc,
    provider: { '@type': 'GeneralContractor', name: BRAND, url: BASE }, areaServed: { '@type': 'Country', name: 'Pakistan' }, url: BASE + s.path,
  }, {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: BASE + '/' }, { '@type': 'ListItem', position: 2, name: 'Services', item: BASE + '/our-services/' }, ...(parent ? [{ '@type': 'ListItem', position: 3, name: parent.name, item: BASE + parent.path }] : []), { '@type': 'ListItem', position: parent ? 4 : 3, name: s.name, item: BASE + s.path }],
  }];
  const title = serviceTitle(s);
  const crumbs = [{ label: 'Home', to: '/' }, { label: 'Services', to: '/our-services/' }, ...(parent ? [{ label: parent.name, to: parent.path }] : []), { label: s.name }];
  const heading = s.h1 === s.name || s.h1.length > 90 ? s.name : s.h1;

  return (
    <>
      <Seo title={title} desc={clipDesc(s.desc)} path={s.path} image={s.image} jsonLd={jsonLd} />
      <PageHero title={heading} intro={s.intro} image={s.image} crumbs={crumbs}>
        <div className="phero-actions"><Link className="btn btn-accent" to="/contact-us/">Get a Quote<CircleArrow /></Link><a className="btn btn-ghost" href={SITE.phoneHref}>{SITE.phone}</a></div>
      </PageHero>

      <section className="sec sd-layout-sec">
        <div className="wrap sd-layout">
          <aside className="sd-side">
            <div className="side-list" data-slide="left">
              <h2>{top ? short(top.name) : 'Services'}</h2>
              <ul>
                {sideList.map((x) => (
                  <li key={x.path}><Link to={x.path} className={x.path === s.path ? 'on' : ''}>{x.name}<Arrow /></Link></li>
                ))}
              </ul>
            </div>
            <div className="side-cta" data-reveal>
              <span className="ico" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" /></svg></span>
              <h2>Discuss your project</h2>
              <p>Share drawings, a site location or a rough brief. The team will respond with next steps.</p>
              <a className="side-phone" href={SITE.phoneHref}>{SITE.phone}</a>
              <a className="side-mail" href={`mailto:${SITE.email}`}>{SITE.email}</a>
              <Link className="btn btn-accent" to="/contact-us/">Request a Quote<CircleArrow /></Link>
            </div>
          </aside>

          <div className="sd-body">
            <div className="sd-hero-img"><Pic data-parallax src={s.image} alt={`${s.name} by Tayyab Construction Company`} loading="lazy" /></div>
            <div className="sd-badges" data-reveal>
              {STATS.slice(0, 3).map((st) => <div key={st.label}><b>{st.n}{st.suffix}</b><span>{st.label}</span></div>)}
            </div>
            {editorial.map((b, i) => (
              <div className="sd-block" key={i} data-reveal>
                {b.h && <h2>{b.h}</h2>}
                {b.ps.map((p, k) => <p key={k}><Linked text={p} /></p>)}
              </div>
            ))}
            {!editorial.length && !scope.length && <div className="sd-block"><p><Linked text={s.desc} /></p></div>}

            {scope.length > 0 && (
              <div className="scope2">
                <h2 className="rv" data-words><Words text="What this service covers" /></h2>
                <ul>
                  {scope.map((b, i) => (
                    <li key={b.h} data-reveal style={{ '--d': `${(i % 2) * 90}ms` }}>
                      <span className="scope-ic">{pad(i + 1)}</span>
                      <div><h3>{b.h}</h3><p>{b.ps[0]}</p></div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="sd-feat">
              <div className="sd-feat-copy">
                <h2 className="rv" data-words><Words text="Quality checked before every stage" /></h2>
                <ul className="ticks" data-reveal>{QUALITY_POINTS.map((q) => <li key={q}>{q}</li>)}</ul>
              </div>
              <div className="sd-feat-img">{photos.slice(0, 2).map((g, i) => <div key={g.src} className={`sf sf${i}`} data-reveal><Pic data-zoom src={g.src} alt={g.alt} loading="lazy" /></div>)}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec soft bp sd-process">
        <div className="wrap">
          <SecHead center eyebrow="Planning and execution" title="Four stages, one point of contact" text="From the first conversation to the final handover, the same team stays with your project." />
          <ol className="steps">{STAGES4.map((st, i) => <li key={st.t} data-reveal style={{ '--d': `${i * 100}ms` }}><span className="step-n">{pad(i + 1)}</span><h3>{st.t}</h3><p>{st.d}</p></li>)}</ol>
        </div>
      </section>

      <section className="sec faq-s">
        <div className="wrap faq-s-grid">
          <div className="faq-s-copy">
            <p className="eyebrow" data-reveal>FAQs</p>
            <h2 className="rv" data-words><Words text="Questions about this service?" /></h2>
            <p data-reveal>Can't find what you need? Call or message the team and we will help you plan the next step.</p>
            <Link to="/contact-us/" className="btn btn-accent" data-reveal>Ask the team<CircleArrow /></Link>
          </div>
          <Accordion items={FAQS.slice(0, 5)} />
        </div>
      </section>

      <section className="sec soft sd-related">
        <div className="wrap">
          <SecHead center eyebrow="Related services" title={kids.length ? `${short(s.name)} services` : 'More services you may need'} />
          <div className="grid3 cats">
            {siblings.map((k, i) => (
              <Link to={k.path} className="scard wide" key={k.path} data-reveal style={{ '--d': `${(i % 3) * 90}ms` }}>
                <Pic data-zoom src={k.image} loading="lazy" />
                <div className="scard-in"><h3>{k.name}</h3><span className="more">View More <Arrow /></span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTA title={`Plan your ${short(s.name).toLowerCase()} project with confidence`} text="Tayyab Construction Company is ready to take on new construction projects across Pakistan. Contact the team to discuss requirements, planning considerations, and execution expectations." />
    </>
  );
}
