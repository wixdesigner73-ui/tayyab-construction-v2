import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap, ScrollTrigger, reducedMotion } from './hooks';

const fine = () => typeof matchMedia !== 'undefined' && matchMedia('(hover: hover) and (pointer: fine)').matches;

// thin accent progress line at the very top of the page
export function ScrollBar() {
  const ref = useRef(null);
  useEffect(() => {
    const f = () => { const h = document.documentElement.scrollHeight - innerHeight; if (ref.current) ref.current.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`; };
    f(); addEventListener('scroll', f, { passive: true }); addEventListener('resize', f);
    return () => { removeEventListener('scroll', f); removeEventListener('resize', f); };
  }, []);
  return <div className="sbar" aria-hidden="true"><i ref={ref} /></div>;
}

// soft "magic cursor" ball that trails the pointer and swells over links / buttons
export function Cursor() {
  const ball = useRef(null);
  useEffect(() => {
    if (!fine() || reducedMotion()) return;
    const el = ball.current; let x = -100, y = -100, cx = -100, cy = -100, raf = 0;
    const move = (e) => { x = e.clientX; y = e.clientY; el.classList.add('on'); };
    const over = (e) => { const t = e.target.closest && e.target.closest('a, button, input, select, textarea, [data-cursor]'); el.classList.toggle('big', !!t); };
    const out = () => el.classList.remove('on');
    const down = () => el.classList.add('press'); const up = () => el.classList.remove('press');
    const loop = () => { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`; raf = requestAnimationFrame(loop); };
    loop();
    addEventListener('mousemove', move, { passive: true }); addEventListener('mouseover', over, { passive: true });
    document.documentElement.addEventListener('mouseleave', out); addEventListener('mousedown', down); addEventListener('mouseup', up);
    return () => { cancelAnimationFrame(raf); removeEventListener('mousemove', move); removeEventListener('mouseover', over); document.documentElement.removeEventListener('mouseleave', out); removeEventListener('mousedown', down); removeEventListener('mouseup', up); };
  }, []);
  return <div className="cursor" ref={ball} aria-hidden="true"><i /></div>;
}

// scroll-driven effects: image parallax, image zoom-reveal, magnetic buttons
export function useFx() {
  const { pathname } = useLocation();
  // lazy-loaded images fade in once they have actually loaded
  useEffect(() => {
    const on = (e) => { if (e.target && e.target.tagName === 'IMG') e.target.classList.add('ld'); };
    document.addEventListener('load', on, true);
    return () => document.removeEventListener('load', on, true);
  }, []);
  useEffect(() => { requestAnimationFrame(() => document.querySelectorAll('img').forEach((i) => { if (i.complete && i.naturalWidth) i.classList.add('ld'); })); }, [pathname]);
  useEffect(() => {
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      document.querySelectorAll('.phero-box').forEach((el) => gsap.fromTo(el, { backgroundPositionY: '30%' }, { backgroundPositionY: '70%', ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } }));
      document.querySelectorAll('[data-parallax]').forEach((el) => {
        gsap.fromTo(el, { yPercent: -7, scale: 1.14 }, { yPercent: 7, scale: 1.14, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      document.querySelectorAll('[data-zoom]').forEach((el) => {
        gsap.fromTo(el, { scale: 1.3 }, { scale: 1, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: el.parentElement, start: 'top 88%', once: true } });
      });
      document.querySelectorAll('[data-slide]').forEach((el) => {
        const dir = el.dataset.slide === 'right' ? 70 : -70;
        gsap.fromTo(el, { x: dir, opacity: 0 }, { x: 0, opacity: 1, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
      });
    });
    let off = () => {};
    if (fine()) {
      const btns = () => document.querySelectorAll('.btn');
      const mm = (e) => {
        btns().forEach((b) => {
          const r = b.getBoundingClientRect(); const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
          const dx = e.clientX - cx, dy = e.clientY - cy; const near = Math.hypot(dx, dy) < Math.max(r.width, 90) * 0.75;
          gsap.to(b, { x: near ? dx * 0.22 : 0, y: near ? dy * 0.3 : 0, duration: near ? 0.3 : 0.6, ease: near ? 'power2.out' : 'elastic.out(1,.5)', overwrite: 'auto' });
        });
      };
      addEventListener('mousemove', mm, { passive: true });
      off = () => removeEventListener('mousemove', mm);
    }
    return () => { off(); ctx.revert(); };
  }, [pathname]);
}
