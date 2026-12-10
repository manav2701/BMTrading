const HEAD_ENTER =
  "document.documentElement.classList.add('m-enter');setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700)";
const HEAD_MOMENTS =
  "document.documentElement.classList.add('mo-js');setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500)";
// the loader (the FC Bayern Academy pathway site's own recipe, the client's other brand): the decision is
// taken before the first paint, so a return visit and reduced motion never see it at all.
const HEAD_LOADER = `(function(){
  var h = document.documentElement, skip = false;
  try { skip = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  try { if (sessionStorage.getItem('bmIntroSeen')) skip = true; sessionStorage.setItem('bmIntroSeen','1'); } catch (e) {}
  if (skip) { h.classList.add('loader-off'); return; }
  h.classList.add('is-loading');
  var gone = false;
  function finish() {
    if (gone) return; gone = true;
    h.classList.remove('is-loading');
    var el = document.getElementById('site-loader');
    if (!el) return;
    el.classList.add('is-done');
    setTimeout(function(){ el.setAttribute('hidden',''); }, 1100);
  }
  setTimeout(finish, 1400);
})()`;

import Kit from './kit';

export const metadata = {
  title: 'BigMan Trading: bulk phone sourcing from the Dubai Free Zone',
  description:
    'New, refurbished and used handsets in lots from 25 to 50,000 units, graded and shipped from the Dubai Free Zone to 48 countries.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning data-type="service" data-radius="soft" data-buttons="solid" data-motion>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="site-kind" content="other" />
        <meta name="page-type" content="service" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="BigMan Trading: bulk phone sourcing from the Dubai Free Zone" />
        <meta
          property="og:description"
          content="New, refurbished and used handsets in lots from 25 to 50,000 units, graded and shipped from the Dubai Free Zone."
        />
        <meta property="og:image" content="/share.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <meta name="theme-color" content="#e9eaf4" />
        {/* <link rel="canonical" href="https://[the client's domain]/"> */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400..700&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <link rel="stylesheet" href="/assets/diagrams/diagram.css" />
        <link rel="stylesheet" href="/page.css" />
        <script dangerouslySetInnerHTML={{ __html: HEAD_LOADER }} />
        <script dangerouslySetInnerHTML={{ __html: HEAD_ENTER }} />
        <script dangerouslySetInnerHTML={{ __html: HEAD_MOMENTS }} />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/pinned-chapters/moment.js" />
        <link rel="modulepreload" href="/assets/moments/word-highlight/moment.js" />
        <link rel="modulepreload" href="/assets/system.js" />
        <link rel="modulepreload" href="/assets/motion/motion.js" />
        <link rel="modulepreload" href="/assets/layout/layout.js" />
        <link rel="modulepreload" href="/assets/diagrams/mount.js" />
      </head>
      <body suppressHydrationWarning>
        <div className="site-loader" id="site-loader" aria-hidden="true">
          <div className="site-loader__mark">
            <svg className="bm-build" viewBox="0 0 120 152" width="120" height="152" aria-hidden="true">
              <g className="bm-build__layer" style={{ '--i': 3 }}>
                <polygon points="0,94 60,128 60,146 0,112" fill="var(--bm-left)" />
                <polygon points="120,94 60,128 60,146 120,112" fill="var(--bm-right)" />
                <polygon points="60,60 120,94 60,128 0,94" fill="var(--bm-top)" />
              </g>
              <g className="bm-build__layer" style={{ '--i': 2 }}>
                <polygon points="0,76 60,110 60,128 0,94" fill="var(--bm-left)" />
                <polygon points="120,76 60,110 60,128 120,94" fill="var(--bm-right)" />
                <polygon points="60,42 120,76 60,110 0,76" fill="var(--bm-top)" />
              </g>
              <g className="bm-build__layer" style={{ '--i': 1 }}>
                <polygon points="0,58 60,92 60,110 0,76" fill="var(--bm-left)" />
                <polygon points="120,58 60,92 60,110 120,76" fill="var(--bm-right)" />
                <polygon points="60,24 120,58 60,92 0,58" fill="var(--bm-top)" />
              </g>
              <g className="bm-build__layer" style={{ '--i': 0 }}>
                <polygon points="0,40 60,74 60,92 0,58" fill="var(--bm-left)" />
                <polygon points="120,40 60,74 60,92 120,58" fill="var(--bm-right)" />
                <polygon points="60,6 120,40 60,74 0,40" fill="var(--bm-top)" />
                <polygon points="60,23 90,40 60,57 30,40" fill="var(--bm-pocket)" />
                <polygon className="bm-build__boss" points="60,32 77,42 60,52 43,42" fill="var(--bm-boss)" />
              </g>
            </svg>
            <p className="site-loader__word">BigMan Trading</p>
          </div>
        </div>
        {children}
        <Kit />
      </body>
    </html>
  );
}
