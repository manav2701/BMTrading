/* type: service (site-kind other)
   deal: hero centred over one wide frame, nav nav-centre, close close-type,
         footer footer-visit, rhythm surface-pairs, buttons solid
   moments: pinned-chapters on #case, word-highlight on #promise
   palette: warm neutrals round the client's own filmic frames (page.css :root)
   figures: tools/build-cube.mjs (the BigMan case, the client's cube monogram drawn as the case it
            stands for, carrying the BM badge), tools/build-map.mjs (Natural Earth 110m, public domain)
   photographs: the client's own stock and freight frames, cut by tools/build-photos.mjs */
import {
  I_PACKAGE, I_WRENCH, I_LAYERS, I_REPEAT,
  I_CLIPBOARD_LIST, I_FILE_TEXT, I_SEARCH_CHECK, I_PLANE_TAKEOFF,
  I_SHIELD_CHECK, I_GLOBE,
} from './icons';

const WA_NUMBER = '971565797900';
const WA_TEXT = encodeURIComponent('Hello BigMan Trading. I am after a quote. Models: ; Volume: ; Country: .');
const WA_HREF = `https://wa.me/${WA_NUMBER}?text=${WA_TEXT}`;

const WA_ICON = (
  <svg className="ic ic-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
);

const ARROW = (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

const MARK = (
  <span className="bm-mark" aria-hidden="true" />
);
const photo = (name, w, h, alt) => ({
  src: `/assets/img/${name}-1024.webp`,
  set: `/assets/img/${name}-640.webp 640w, /assets/img/${name}-1024.webp 1024w, /assets/img/${name}-1600.webp 1600w`,
  w, h, alt,
});

/* the four trade lines: the menu, the cards, the case chapters and the form all read from here */
const LINES = [
  {
    no: '01', key: 'new', name: 'New, sealed', icon: I_PACKAGE,
    menu: 'Sealed factory boxes',
    head: 'New phones, sealed from distribution',
    body: 'Factory-sealed, in the original box, any region variant. The seal is broken by your customer, not by us.',
    card: 'Factory-sealed stock in the original box, any region variant, from 25 units.',
    spec: 'Sealed · original box · from 25 units',
    tray: 'Top drawer: sealed cartons, still under their seal strips.',
    img: photo('bm-sealed', 1792, 1008, 'A dealer at the stock bench with sealed phone cartons set out in front of the racking'),
  },
  {
    no: '02', key: 'refurbished', name: 'Refurbished', icon: I_WRENCH,
    menu: 'Graded A, B or C',
    head: 'Refurbished phones, graded A to C',
    body: 'Every unit is opened, tested and stamped. Grade A carries a 12-month warranty, battery 85% or more and OEM parts.',
    card: 'Opened, tested and stamped on our own bench. Grade A carries a 12-month warranty.',
    spec: 'Grade A · battery 85%+ · 12-month warranty',
    tray: 'Bench drawer: opened boards beside the rail of driver bits.',
    img: photo('bm-bench', 1728, 1152, 'A handset turned over in both hands on the bench by the window, being checked'),
  },
  {
    no: '03', key: 'used', name: 'Used lots', icon: I_LAYERS,
    menu: 'Mixed grades, IMEI listed',
    head: 'Used phones in mixed-grade lots',
    body: 'Tested and IMEI-listed before packing. The grade split is written into the quote. From 100 units.',
    card: 'Mixed-grade lots, tested and IMEI-listed before packing. From 100 units.',
    spec: 'Mixed grades · IMEI sheet · from 100 units',
    tray: 'Deep drawer: leaning stacks, each one stamped where it sits.',
    img: photo('bm-desk', 1792, 1008, 'Two traders across a table, each going through a handset from the same lot'),
  },
  {
    no: '04', key: 'back-to-back', name: 'Back-to-back', icon: I_REPEAT,
    menu: 'Matched seller, ships direct',
    head: 'Back-to-back phone deals',
    body: 'You give the model and the volume. We match a seller, hold the paperwork and the lot ships direct.',
    card: 'You name the model and the volume. We match a seller and the lot ships direct.',
    spec: 'No stock held · seller matched · ships direct',
    tray: 'Nothing stored: two ports, the route between them and the margin we take on it.',
    img: photo('bm-freight', 1792, 1008, 'A loader pushing cartons into the forward hold of a freighter at first light'),
  },
];

const STEPS = [
  { no: '01', icon: I_CLIPBOARD_LIST, name: 'Send your list', line: 'The models, the volume and the country they land in.', meta: ['Models', 'Volume', 'Destination'] },
  { no: '02', icon: I_FILE_TEXT, name: 'Read the quote', line: 'Price, incoterm and the grade split, inside one working day.', meta: ['Unit price', 'Incoterm', 'Grade split'] },
  { no: '03', icon: I_SEARCH_CHECK, name: 'We match and grade', line: 'Stock found, tested and IMEI-listed before it is packed.', meta: ['IMEI sheet', 'Photographs', 'Grade stamp'] },
  { no: '04', icon: I_PLANE_TAKEOFF, name: 'It ships', line: 'Cleared in the free zone and flown out of DXB.', meta: ['Free-zone clearance', 'Airway bill'] },
];

const BRANDS = ['apple', 'samsung', 'google', 'xiaomi', 'honor'];
const BRAND_NAME = { apple: 'Apple', samsung: 'Samsung', google: 'Google', xiaomi: 'Xiaomi', honor: 'Honor' };

export const QA = [
  ['What is the smallest lot?', 'Twenty-five units on new and refurbished stock. A hundred units on used lots.'],
  ['When do I see the IMEI sheet?', 'With the quote, before any money moves.'],
  ['Do you give credit terms?', 'After a third clean transaction. Before that, bank transfer or escrow.'],
  ['Who clears the goods?', 'You do on EXW, FOB and CIF. We do on DDP.'],
];

/* #case: the figure is the case itself, with this line's tray run out of it and the four
   lines named down the side, the one being read lit. No photographs on it: the case is
   the drawing of what the trays hold, and the photographs have their own cards above. */
function CaseStage({ line, idx }) {
  return (
    <figure className="mo-pc__visual bm-stage">
      <span className="bm-stage__glow" aria-hidden="true" />
      <img
        className="bm-stage__case"
        src={`/assets/iso/case-${line.key}.svg`}
        alt={`The BigMan flight case with the ${line.name.toLowerCase()} drawer run out of it`}
        width="660"
        height="560"
        loading={idx === 0 ? undefined : 'lazy'}
      />
      <ol className="bm-keys" aria-hidden="true">
        {LINES.map((o) => (
          <li className="bm-key" key={o.key} data-on={o.key === line.key ? '' : undefined}>
            <span className="bm-key__no">{o.no}</span>
            <span className="bm-key__name">{o.name}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

export default function Page() {
  return (
    <>
      <header className="nav nav--centre">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">Skip to content</a>
          <a className="nav__logo" href="#top">{MARK}BigMan Trading</a>
          <nav className="nav__links" aria-label="Main">
            <div className="nav__item">
              <a className="nav__link" href="#trade">
                Trade{' '}
                <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <div className="nav__menu">
                <div className="wrap grid">
                  {LINES.map((l) => (
                    <a className="bm-menu-card span-3" href="#trade" key={l.key}>
                      <span className="bm-menu-card__thumb">
                        <img src={l.img.src} srcSet={l.img.set} sizes="260px" alt="" width={l.img.w} height={l.img.h} loading="lazy" />
                      </span>
                      <span className="bm-menu-card__head"><b aria-hidden="true">{l.no}</b>{l.name}</span>
                      <span className="bm-menu-card__sub">{l.menu}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="nav__item"><a className="nav__link" href="#case">Our lines</a></div>
            <div className="nav__item"><a className="nav__link" href="#process">Process</a></div>
            <div className="nav__item"><a className="nav__link" href="#coverage">Coverage</a></div>
            <div className="nav__item"><a className="nav__link" href="#grades">Grades</a></div>
          </nav>
          <div className="nav__actions">
            <a className="btn btn--wa" href={WA_HREF}>{WA_ICON}WhatsApp</a>
            <a className="btn btn--primary" href="#quote">Get a quote</a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>
        </div>
      </header>

      <main id="top">
        {/* HERO: the line on the page's own ground, one wide frame of the work under it */}
        <section className="hero bm-hero" data-enter aria-labelledby="hero-h">
          <div className="wrap bm-hero__inner">
            <p className="hero__kicker"><span className="dot" aria-hidden="true"></span>Dubai Free Zone &middot; shipping to 48 countries</p>
            <h1 id="hero-h">Wholesale phones,<br />shipped from Dubai.</h1>
            <p className="hero__lead">
              New, refurbished and used handsets in lots from 25 to 50,000 units. You read the grade
              split and the IMEI sheet before any money moves.
            </p>
            <div className="btn-row bm-hero__cta">
              <a className="btn btn--primary" href="#quote">Get a quote{ARROW}</a>
              <a className="btn btn--wa" href={WA_HREF}>{WA_ICON}WhatsApp the desk</a>
            </div>
          </div>

          {/* three cards under the line: what buyers say, what a lot looks like, the numbers */}
          <div className="bm-deck">
            <figure className="bm-deck__card bm-deck__card--say">
              <img className="bm-deck__g" src="/assets/brands/google.svg" alt="Google" width="26" height="26" />
              <p className="bm-deck__stars" aria-label="Rated 5 out of 5">
                <span aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
              </p>
              <blockquote className="bm-deck__quote">Graded exactly as written, and it shipped the week they said.</blockquote>
              <figcaption className="bm-deck__meta">5.0 on Google &middot; wholesale buyers</figcaption>
            </figure>

            <figure className="bm-deck__card bm-deck__card--shot">
              <img
                src="/assets/img/bm-lot-840.webp"
                srcSet="/assets/img/bm-lot-560.webp 560w, /assets/img/bm-lot-840.webp 840w, /assets/img/bm-lot-1120.webp 1120w"
                sizes="(max-width: 767px) 58vw, 300px"
                alt="Sealed phone cartons stacked on a desk beside a handset out of its box"
                width="1152" height="1728" fetchPriority="high"
              />
              <figcaption className="bm-deck__shotcap">A lot, as it leaves the desk.</figcaption>
            </figure>

            <ul className="bm-deck__card bm-deck__card--facts">
              <li><b>25 to 50,000</b><span>units a lot</span></li>
              <li><b>48</b><span>countries shipped</span></li>
              <li><b>1 day</b><span>to a written quote</span></li>
            </ul>
          </div>

          <a className="bm-scroll" href="#trade" aria-label="Go to the phones we supply">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10m0 0 4-4m-4 4-4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
        </section>

        {/* #trade: the four lines as four big frames, stepped so the eye walks them */}
        <section className="section" id="trade" style={{ '--h': 2 }} aria-labelledby="trade-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="trade-h">The phones we supply</h2>
              <p>Four lines of stock. Each one is quoted the same way: a price, an incoterm and the grade split, written down.</p>
            </div>
            <ul className="bm-lines">
              {LINES.map((l) => (
                <li className="bm-lines__item" key={l.key}>
                  <a className="bm-card" href="#quote">
                    <span className="bm-card__frame">
                      <img src={l.img.src} srcSet={l.img.set} sizes="(max-width: 767px) 100vw, 46vw" alt={l.img.alt} width={l.img.w} height={l.img.h} loading="lazy" />
                      <span className="bm-card__no" aria-hidden="true">{l.no}</span>
                    </span>
                    <span className="bm-card__body">
                      <span className="bm-card__head">
                        <span className="bm-chip" aria-hidden="true">{l.icon}</span>
                        <span className="t-card">{l.name}</span>
                      </span>
                      <span className="bm-card__copy">{l.card}</span>
                      <span className="bm-card__spec">{l.spec}</span>
                      <span className="bm-card__go">Get a quote{ARROW}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <ul className="bm-brands__row" aria-label="Brands we move">
              {BRANDS.map((b) => (
                <li key={b}><img src={`/assets/brands/${b}.svg`} alt={BRAND_NAME[b]} width="26" height="26" loading="lazy" /></li>
              ))}
            </ul>
          </div>
        </section>

        {/* #case: the client's own cube, drawn as the case it stands for. One tray per line:
            the figure is the key to the four lines above, and it reads as you scroll. */}
        <section className="section ground-inverse bm-casesec" id="case" style={{ '--h': 2 }} data-moment="pinned-chapters" aria-labelledby="case-h">
          <div className="wrap mo-pc__grid">
            <div className="mo-pc__text">
              <p className="t-label">Our mark</p>
              <h2 id="case-h">One drawer per line</h2>
              <p className="bm-casesec__lead">Our mark is a flight case on a pallet. Each drawer holds one of the four lines; open one and you see what is in it.</p>
              <ol className="mo-pc__steps">
                {LINES.map((l, i) => (
                  <li className="mo-pc__step" key={l.key}>
                    <p className="bm-step__no" aria-hidden="true">Line {l.no} / 04</p>
                    <h3>{l.head}</h3>
                    <p>{l.body}</p>
                    <p className="bm-step__tray">{l.tray}</p>
                    <CaseStage line={l} idx={i} />
                  </li>
                ))}
              </ol>
              <div className="btn-row">
                <a className="btn btn--primary" href="#quote">Get a quote{ARROW}</a>
                <a className="btn" href="#process">How an order runs</a>
              </div>
            </div>
            <div className="mo-pc__visuals frame"></div>
          </div>
        </section>

        {/* #process */}
        <section className="section" id="process" aria-labelledby="process-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="process-h">The order process</h2>
              <p>Send a model list and a volume. The quote carries the price, the incoterm and the grade split.</p>
            </div>
            <figure className="bm-plate">
              <img
                src="/assets/img/bm-freight-1600.webp"
                srcSet="/assets/img/bm-freight-640.webp 640w, /assets/img/bm-freight-1024.webp 1024w, /assets/img/bm-freight-1600.webp 1600w"
                sizes="(max-width: 1023px) 100vw, 88vw"
                alt="A loader pushing cartons into the forward hold of a freighter at first light"
                width="1792" height="1008" loading="lazy"
              />
              <figcaption className="bm-plate__cap">
                <span className="bm-plate__eyebrow">Out of DXB</span>
                <span className="bm-plate__line">Cleared in the free zone and flown the same week.</span>
              </figcaption>
            </figure>
            <ol className="bm-rail grid">
              {STEPS.map((s) => (
                <li className="bm-rail__step span-3" key={s.no}>
                  <span className="bm-line__tile" aria-hidden="true">{s.icon}</span>
                  <span className="bm-line__no" aria-hidden="true">{s.no}</span>
                  <h3 className="t-card">{s.name}</h3>
                  <p>{s.line}</p>
                  <ul className="bm-rail__meta">{s.meta.map((m) => <li key={m}>{m}</li>)}</ul>
                </li>
              ))}
            </ol>
            <div className="btn-row"><a className="btn btn--primary" href="#quote">Get a quote{ARROW}</a></div>
          </div>
        </section>

        {/* #promise: word-highlight, on the inverse ground */}
        <section className="section statement ground-inverse bm-promise" id="promise" data-moment="word-highlight" aria-label="What we hold to">
          <div className="wrap">
            <p className="t-label">What we hold to</p>
            <p className="mo-wh__text">The grade we write on the invoice is the grade in the box. A lot graded B here is <strong>graded B everywhere</strong> it lands, and a unit dead on arrival comes back to us.</p>
            <dl className="bm-hold">
              <div><dt>14 days</dt><dd>To send a grade A unit back, counted from the day the lot lands.</dd></div>
              <div><dt>30 days</dt><dd>On a grade B or C unit dead on arrival: replaced or credited.</dd></div>
              <div><dt>Per unit</dt><dd>An IMEI and a grade written against every handset in the lot.</dd></div>
            </dl>
          </div>
        </section>

        {/* #coverage */}
        <section className="section" id="coverage" aria-labelledby="coverage-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="coverage-h">Shipping coverage</h2>
              <p>A free-zone desk beside the airport, so a lot can clear and fly the same week.</p>
            </div>
            <figure className="bm-map">
              <img src="/assets/iso/world.svg" alt="A dotted world map with Dubai marked and routes drawn from it to west, east and southern Africa, south and east Asia, Europe, Turkey and Latin America" width="1200" height="470" loading="lazy" />
            </figure>
            <ul className="rows bm-rows--2">
              <li><span className="rows__name">Countries shipped<small>Africa, Asia, the Gulf, Europe, Latin America</small></span><span className="rows__value">48</span></li>
              <li><span className="rows__name">Lot size<small>One pallet to a full container</small></span><span className="rows__value">25 to 50,000</span></li>
              <li><span className="rows__name">Incoterms<small>You pick at quote stage</small></span><span className="rows__value">EXW, FOB, CIF, DDP</span></li>
              <li><span className="rows__name">Payment<small>Crypto on B2B terms, after KYC</small></span><span className="rows__value">T/T or escrow</span></li>
            </ul>
            <div className="btn-row"><a className="btn" href="#grades">What a grade means{ARROW}</a></div>
          </div>
        </section>

        {/* #grades */}
        <section className="section" id="grades" aria-labelledby="grades-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="grades-h">Phone grades</h2>
              <p>Every unit is tested, IMEI-listed and stamped with its grade before it leaves the bench.</p>
            </div>
            <div className="grid grid--top">
            <div className="span-5">
              <ul className="rows">
                <li><span className="rows__name">Grade A<small>Original or OEM parts, battery 85% or more</small></span><span className="rows__value">12-month warranty</span></li>
                <li><span className="rows__name">Grade B and C<small>Every mark and fault listed per unit</small></span><span className="rows__value">Priced to the grade</span></li>
                <li><span className="rows__name">Returns, grade A<small>From the day the lot lands</small></span><span className="rows__value">14 days</span></li>
                <li><span className="rows__name">Returns, grade B and C<small>Dead on arrival, replaced or credited</small></span><span className="rows__value">30 days</span></li>
              </ul>
              <ul className="bm-assure">
                <li><span className="bm-chip" aria-hidden="true">{I_SHIELD_CHECK}</span>Tested and stamped on our own bench</li>
                <li><span className="bm-chip" aria-hidden="true">{I_GLOBE}</span>Region variant confirmed before despatch</li>
              </ul>
            </div>
            <figure className="bm-tall span-6 start-7">
              <img
                src="/assets/img/bm-bench-1024.webp"
                srcSet="/assets/img/bm-bench-640.webp 640w, /assets/img/bm-bench-1024.webp 1024w, /assets/img/bm-bench-1600.webp 1600w"
                sizes="(max-width: 1023px) 100vw, 46vw"
                alt="A handset turned over in both hands on the bench, checked before it is graded"
                width="1728" height="1152" loading="lazy"
              />
            </figure>
            </div>
          </div>
        </section>

        {/* #quote */}
        <section className="section" id="quote" aria-labelledby="quote-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="quote-h">Your quote request</h2>
              <p>Send the models and the volume. We come back with the price, the grade split and the incoterm.</p>
            </div>
            <div className="grid grid--top">
            <div className="span-5">
              <div className="bm-panel">
              <form
                className="form bm-form"
                action="https://formsubmit.co/contact@bigman.biz"
                method="post"
                data-endpoint="https://formsubmit.co/ajax/contact@bigman.biz"
                data-sending="Sending"
                data-sent="Your request is in. We answer inside one working day."
                data-failed="That did not send. Write to contact@bigman.biz instead."
                noValidate
              >
                <input type="hidden" name="_subject" value="Quote request from bigman.biz" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />
                <div className="field"><label htmlFor="f-name">Name</label>
                  <input id="f-name" name="name" type="text" autoComplete="name" required aria-describedby="f-name-err" />
                  <p className="field__error" id="f-name-err" hidden>Write the name we should reply to.</p></div>
                <div className="field"><label htmlFor="f-company">Company</label>
                  <input id="f-company" name="company" type="text" autoComplete="organization" required aria-describedby="f-company-err" />
                  <p className="field__error" id="f-company-err" hidden>Write the company that is buying.</p></div>
                <div className="field"><label htmlFor="f-email">Email</label>
                  <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required aria-describedby="f-email-err" />
                  <p className="field__error" id="f-email-err" hidden>Write an email address we can reply to, with an @ in it.</p></div>
                <div className="field"><label htmlFor="f-line">Trade line</label>
                  <select id="f-line" name="line" required aria-describedby="f-line-err" defaultValue="New, sealed">
                    {LINES.map((l) => <option key={l.key} value={l.name}>{l.name}</option>)}
                  </select>
                  <p className="field__error" id="f-line-err" hidden>Pick the line you are buying on.</p></div>
                <div className="field"><label htmlFor="f-incoterm">Incoterm</label>
                  <select id="f-incoterm" name="incoterm" required aria-describedby="f-incoterm-err" defaultValue="FOB DXB">
                    <option value="EXW Dubai">EXW Dubai</option>
                    <option value="FOB DXB">FOB DXB</option>
                    <option value="CIF">CIF</option>
                    <option value="DDP">DDP</option>
                  </select>
                  <p className="field__error" id="f-incoterm-err" hidden>Pick how the lot should travel.</p></div>
                <div className="field field--wide"><label htmlFor="f-models">Models</label>
                  <textarea id="f-models" name="models" rows="3" autoComplete="off" required aria-describedby="f-models-err"></textarea>
                  <p className="field__error" id="f-models-err" hidden>Write the models you want, one line each.</p></div>
                <div className="field"><label htmlFor="f-volume">Units</label>
                  <input id="f-volume" name="volume" type="text" inputMode="numeric" autoComplete="off" required aria-describedby="f-volume-err" />
                  <p className="field__error" id="f-volume-err" hidden>Write how many units, as a number.</p></div>
                <div className="btn-row">
                  <button className="btn btn--primary" type="submit">Get a quote{ARROW}</button>
                  <a className="btn btn--wa" href={WA_HREF}>{WA_ICON}Send on WhatsApp</a>
                </div>
                <p className="form__status" role="status" data-form-status></p>
                <p className="t-small muted">The desk reads every request itself. Or write to <a className="link" href="mailto:contact@bigman.biz">contact@bigman.biz</a>.</p>
              </form>
              </div>
            </div>
            <div className="span-6 start-7 quote__side">
              <dl className="qa-set">
                {QA.map(([q, a]) => (
                  <div key={q}><dt>{q}</dt><dd>{a}</dd></div>
                ))}
              </dl>
            </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer closing footer--visit" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">Your stock list</h2>
              <p className="t-lead">A quote carries the price, the grade split and the incoterm, inside one working day.</p>
            </div>
            <div className="btn-row">
              <a className="btn btn--primary" href="#quote">Get a quote{ARROW}</a>
              <a className="btn btn--wa" href={WA_HREF}>{WA_ICON}WhatsApp the desk</a>
            </div>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-6 stack-4">
                <address className="footer__address">Dubai Free Zone, Dubai, United Arab Emirates</address>
                <p><a className="link" href="https://www.openstreetmap.org/search?query=Dubai%20Free%20Zone%20Dubai">See the area</a></p>
              </div>
              <div className="span-6 start-7 stack-4">
                <h3>Reach the desk</h3>
                <div className="socials">
                  <a href={WA_HREF} aria-label="BigMan Trading on WhatsApp">{WA_ICON}</a>
                  <a href="mailto:contact@bigman.biz" aria-label="Write to contact@bigman.biz">
                    <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                  </a>
                  <a href="tel:+971565797900" aria-label="Call +971 56 579 7900">
                    <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" /></svg>
                  </a>
                </div>
                <ul className="reach">
                  <li>WhatsApp and phone <a className="link" href={WA_HREF}>+971 56 579 7900</a></li>
                  <li>Email <a className="link" href="mailto:contact@bigman.biz">contact@bigman.biz</a></li>
                  <li>Hours <span>Monday to Saturday, 9am to 7pm GST</span></li>
                </ul>
              </div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 BigMan Trading FZ-LLC</span>
              <details className="credits">
                <summary>Icons by Lucide; land data from Natural Earth</summary>
                <p>Icons from Lucide (ISC). The coverage map is drawn from Natural Earth 110m land (public domain). The photographs are the clientThe photographs are the client&rsquo;s own campaign frames.rsquo;s own. Manufacturer marks are the property of their owners and name the stock we trade.</p>
              </details>
            </div>
          </div>
        </div>
        <a className="bm-wa" href={WA_HREF} aria-label="Message the BigMan Trading desk on WhatsApp">
          {WA_ICON}<span className="bm-wa__word">WhatsApp</span>
        </a>
      </footer>
    </>
  );
}
