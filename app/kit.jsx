'use client';
import { useEffect } from 'react';

/* The design kit is plain ES modules that rewrite the nav, the hero and the moments as soon as the
   document is parsed. React hydrates after that, sees a tree it did not render and throws the page
   away, taking the mounted diagram with it. So the kit is loaded here instead: one effect, after
   hydration, in document order (async = false keeps module order). */
const SRC = [
  '/assets/system.js',
  '/assets/motion/motion.js',
  '/assets/layout/layout.js',
  '/assets/diagrams/mount.js',
];

export default function Kit() {
  useEffect(() => {
    if (document.querySelector('script[data-kit]')) return;
    for (const src of SRC) {
      const s = document.createElement('script');
      s.type = 'module';
      s.async = false;
      s.src = src;
      s.dataset.kit = '';
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
