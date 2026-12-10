/* The canonical origin. Change this one line when the domain is pointed at the site:
   it drives the canonical link, the Open Graph URL, the structured data and the sitemap. */
export const SITE = 'https://bigman.biz';

const TITLE = 'Wholesale Phones from Dubai | Bulk iPhone & Android Supplier — BigMan Trading';
const DESC =
  'BigMan Trading supplies new, refurbished and used phones in bulk from the Dubai Free Zone. ' +
  'Lots from 25 to 50,000 units, graded A to C, IMEI-listed before you pay, shipped to 48 countries.';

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
import { QA } from './page';

export const metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESC,
  applicationName: 'BigMan Trading',
  keywords: [
    'wholesale phones Dubai', 'bulk mobile phone supplier', 'refurbished phones wholesale',
    'used phone lots', 'IMEI listed stock', 'Dubai Free Zone phone trader',
    'bulk iPhone supplier', 'graded phones A B C', 'B2B phone sourcing',
  ],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, 'max-image-preview': 'large' },
  openGraph: {
    type: 'website',
    url: SITE,
    siteName: 'BigMan Trading',
    title: TITLE,
    description: DESC,
    locale: 'en_AE',
    images: [{ url: '/share.jpg', width: 1200, height: 630, alt: 'BigMan Trading, bulk phone sourcing from the Dubai Free Zone' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: ['/share.jpg'] },
};


const LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'LocalBusiness'],
      '@id': SITE + '#org',
      name: 'BigMan Trading',
      description: DESC,
      url: SITE,
      email: 'contact@bigman.biz',
      telephone: '+971565797900',
      image: SITE + '/share.jpg',
      logo: SITE + '/favicon.svg',
      priceRange: '$',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Dubai',
        addressRegion: 'Dubai',
        addressCountry: 'AE',
        streetAddress: 'Dubai Free Zone',
      },
      areaServed: 'Worldwide',
      openingHoursSpecification: [{
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00', closes: '19:00',
      }],
      contactPoint: [{
        '@type': 'ContactPoint',
        telephone: '+971565797900',
        email: 'contact@bigman.biz',
        contactType: 'sales',
        availableLanguage: ['English', 'Arabic'],
      }],
      makesOffer: [
        { '@type': 'Offer', name: 'New, sealed phones in bulk', category: 'Wholesale mobile phones' },
        { '@type': 'Offer', name: 'Refurbished phones graded A to C', category: 'Wholesale mobile phones' },
        { '@type': 'Offer', name: 'Used phones in mixed-grade lots', category: 'Wholesale mobile phones' },
        { '@type': 'Offer', name: 'Back-to-back phone deals', category: 'Wholesale mobile phones' },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': SITE + '#site',
      url: SITE,
      name: 'BigMan Trading',
      publisher: { '@id': SITE + '#org' },
      inLanguage: 'en',
    },
    {
      '@type': 'FAQPage',
      '@id': SITE + '#faq',
      mainEntity: QA.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ],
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
        <link rel="canonical" href={SITE + '/'} />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />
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
