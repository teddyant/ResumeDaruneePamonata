import { useEffect, useRef, useState } from 'react';

export const prefersReducedMotion = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch { return false; }
}

/* true while the element is on screen (used to pause the 3D scene) */
export function useOnScreen(margin = '0px') {
  const ref = useRef(null);
  const [on, setOn] = useState(true);
  useEffect(() => {
    if (!ref.current || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: margin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [margin]);
  return [ref, on];
}

/* adds .on to every .rv element once it scrolls into view */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.rv');
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) { els.forEach((n) => n.classList.add('on')); return; }
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('on'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -6% 0px' });
    els.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
}
