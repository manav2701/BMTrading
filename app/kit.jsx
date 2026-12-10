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

/* A pinned chapter only opens as you scroll past it, which leaves a reader who wants the fourth
   line scrolling blind. So each chapter heading becomes a button that scrolls the page to the
   place where that chapter is the one being read. */
function wireChapters() {
  for (const section of document.querySelectorAll('[data-moment="pinned-chapters"]')) {
    const steps = [...section.querySelectorAll('.mo-pc__step')];
    if (steps.length < 2) return;
    steps.forEach((step, i) => {
      const head = step.querySelector('h3');
      if (!head || head.dataset.bmJump) return;
      head.dataset.bmJump = '';
      head.tabIndex = 0;
      head.setAttribute('role', 'button');
      const go = () => {
        const range = Math.max(0, section.offsetHeight - window.innerHeight);
        const top = section.offsetTop + ((i + 0.5) / steps.length) * range;
        window.scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      };
      head.addEventListener('click', go);
      head.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
      });
    });
  }
}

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
    const t = setTimeout(wireChapters, 300);
    return () => clearTimeout(t);
  }, []);
  return null;
}
