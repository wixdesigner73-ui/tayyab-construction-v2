import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import { ScrollTrigger } from './components/hooks';
import { ScrollBar, Cursor, useFx } from './components/Fx';
import { SITE } from './data/site';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import ServiceDetail, { ServicesIndex } from './pages/Services';
import { About, Projects, Careers, Contact, Blogs, Faqs, Privacy, Terms, Licenses } from './pages/Pages';
import { SERVICES } from './data/site';

function Scroller() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
    const t = setTimeout(() => { ScrollTrigger.refresh(); if (hash) { const el = document.getElementById(decodeURIComponent(hash.slice(1))); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }, 350);
    return () => clearTimeout(t);
  }, [pathname, hash]);
  // layout shifts (webfont, lazy images, route content) move pinned sections: re-measure
  useEffect(() => {
    let timer;
    const refresh = () => { clearTimeout(timer); timer = setTimeout(() => ScrollTrigger.refresh(), 150); };
    const ro = new ResizeObserver(refresh);
    ro.observe(document.getElementById('main'));
    document.fonts && document.fonts.ready.then(refresh);
    window.addEventListener('load', refresh);
    return () => { ro.disconnect(); clearTimeout(timer); window.removeEventListener('load', refresh); };
  }, []);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  useFx();
  return (
    <>
      <ScrollBar />
      <Cursor />
      <a className="wa-fab" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C8.8 3 3 8.7 3 15.8c0 2.3.6 4.5 1.8 6.4L3 29l7-1.8c1.8 1 3.9 1.5 6 1.5 7.2 0 13-5.7 13-12.8S23.200 3 16 3zm0 23.400c-1.900 0-3.800-.5-5.400-1.500l-.4-.2-4.100 1.100 1.100-4-.3-.4c-1.100-1.700-1.600-3.600-1.600-5.600C5.300 9.900 10.100 5.300 16 5.300s10.700 4.600 10.700 10.500S21.900 26.400 16 26.400zm5.900-7.800c-.3-.2-1.900-.9-2.200-1-.3-.1-.5-.2-.7.200-.2.300-.8 1-1 1.200-.2.200-.4.200-.7.100-.3-.2-1.400-.5-2.600-1.600-1-.9-1.600-1.900-1.800-2.200-.2-.3 0-.5.100-.7l.5-.6c.2-.2.200-.3.300-.6.100-.2.100-.4 0-.6-.1-.2-.7-1.700-1-2.300-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.100-.9.400-.3.300-1.100 1.100-1.100 2.600s1.100 3 1.300 3.200c.2.200 2.200 3.400 5.300 4.700.7.3 1.300.5 1.700.6.700.2 1.400.2 1.900.1.600-.1 1.900-.8 2.100-1.500.3-.7.300-1.400.2-1.500-.1-.1-.3-.2-.6-.4z"/></svg><span>Chat with us</span></a>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <Scroller />
      <main id="main" key={pathname} className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us/" element={<About />} />
          <Route path="/our-services/" element={<ServicesIndex />} />
          {SERVICES.filter((s) => s.path !== '/our-services/').map((s) => <Route key={s.path} path={s.path} element={<ServiceDetail />} />)}
          <Route path="/projects/" element={<Projects />} />
          <Route path="/projects/category/:slug/" element={<Projects />} />
          <Route path="/careers/" element={<Careers />} />
          <Route path="/contact-us/" element={<Contact />} />
          <Route path="/blogs/" element={<Blogs />} />
          <Route path="/faqs/" element={<Faqs />} />
          <Route path="/privacy-policy/" element={<Privacy />} />
          <Route path="/terms-and-conditions/" element={<Terms />} />
          <Route path="/license-and-certificates/" element={<Licenses />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
