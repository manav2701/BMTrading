/* type: service (site-kind other)
   deal: hero split (re-dealt from film), nav nav-split, close close-type (re-dealt from close-photo),
         footer footer-visit, rhythm surface-pairs, buttons solid, mark ring (not used: the client has
         its own logo, the BM cube), grounds none (kind other)
   moments: pinned-chapters on #trade, word-highlight on #promise
   palette: the client's own brand colours through start.mjs brand (PLAN.md line 2) */

const MARK = (
  <svg className="bm-mark" viewBox="0 0 120 152" aria-hidden="true">
    <polygon points="0,40 60,74 60,122 0,88" fill="#4e585e" />
    <polygon points="120,40 60,74 60,122 120,88" fill="#92a4ad" />
    <polygon points="60,6 120,40 60,74 0,40" fill="currentColor" />
    <polygon points="60,23 90,40 60,57 30,40" fill="#192026" />
    <polygon points="60,32 77,42 60,52 43,42" fill="#00244a" />
  </svg>
);

export default function Page() {
  return (
    <>
      <header className="nav nav--split">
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
                  <a className="menu-card span-3" href="#trade">
                    <div className="panel"><img className="frame__img" src="/assets/iso/case-new.svg" alt="A tray of sealed cartons in the BigMan case" width="660" height="560" loading="lazy" /></div>
                    <span className="t-card">New</span>
                    <span>Sealed, from distribution</span>
                  </a>
                  <a className="menu-card span-3" href="#trade">
                    <div className="panel"><img className="frame__img" src="/assets/iso/case-refurbished.svg" alt="A tray of opened handsets and tools in the BigMan case" width="660" height="560" loading="lazy" /></div>
                    <span className="t-card">Refurbished</span>
                    <span>Grade A, B or C</span>
                  </a>
                  <a className="menu-card span-3" href="#trade">
                    <div className="panel"><img className="frame__img" src="/assets/iso/case-used.svg" alt="A tray of stacked used handsets in the BigMan case" width="660" height="560" loading="lazy" /></div>
                    <span className="t-card">Used</span>
                    <span>Mixed-grade lots</span>
                  </a>
                  <a className="menu-card span-3" href="#trade">
                    <div className="panel"><img className="frame__img" src="/assets/iso/case-back-to-back.svg" alt="An empty tray wired between two ports in the BigMan case" width="660" height="560" loading="lazy" /></div>
                    <span className="t-card">Back-to-back</span>
                    <span>No stock held</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="nav__item"><a className="nav__link" href="#process">Process</a></div>
            <div className="nav__item"><a className="nav__link" href="#coverage">Coverage</a></div>
            <div className="nav__item"><a className="nav__link" href="#grades">Grades</a></div>
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary" href="#quote">Get a quote</a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>
        </div>
      </header>

      <main id="top">
        {/* HERO: split (assets/layout/hero-split.html) */}
        <section className="hero hero--split" data-enter aria-labelledby="hero-h">
          <div className="wrap"><div className="hero-text grid hero__grid">
            <div className="hero__text span-6">
              <p className="hero__kicker"><span className="dot" aria-hidden="true"></span>Dubai Free Zone, shipping to 48 countries</p>
              <h1 id="hero-h">Bulk phone sourcing for importers</h1>
              <p className="hero__lead">New, refurbished and used handsets in lots from 25 to 50,000 units. You see the grade and the IMEI sheet before you pay.</p>
              <div className="btn-row">
                <a className="btn btn--primary" href="#quote">Get a quote</a>
                <a className="btn btn--secondary" href="#trade">See what we trade</a>
              </div>
            </div>
            <div className="hero__media span-6 start-7">
              <img src="/assets/img/bm-bench-1256.webp" srcSet="/assets/img/bm-bench-628.webp 628w, /assets/img/bm-bench-1256.webp 1256w" sizes="(max-width: 1023px) 100vw, 46vw" alt="A handset open on a repair bench under a lamp, its board and screwdrivers beside it" width="1256" height="1436" fetchPriority="high" />
              <div className="ly-float">
                <div className="ly-float__row"><span className="ly-live">Grade A</span><span>Battery 85%+</span></div>
                <div className="ly-float__title">12-month warranty, IMEI listed per unit</div>
              </div>
            </div>
          </div></div>
        </section>

        {/* #trade: pinned-chapters. The four trays of the BigMan case are the four trade lines; one
            slides out in each figure. Drawn from the client's own cube monogram (tools/build-cube.mjs). */}
        <section className="section" id="trade" style={{ '--h': 2 }} data-moment="pinned-chapters" aria-labelledby="trade-h">
          <div className="wrap mo-pc__grid">
            <div className="mo-pc__text">
              <h2 id="trade-h">What we trade</h2>
              <ol className="mo-pc__steps">
                <li className="mo-pc__step">
                  <h3>New phones, sealed from distribution</h3>
                  <p>Factory-sealed, in the original box. Any region variant. No minimum order.</p>
                  <figure className="mo-pc__visual mo-pc__visual--lit"><img src="/assets/iso/case-new.svg" alt="A tray of sealed cartons running out of the BigMan case" width="660" height="560" loading="lazy" /></figure>
                </li>
                <li className="mo-pc__step">
                  <h3>Refurbished phones, graded A to C</h3>
                  <p>Grade A: a 12-month warranty, battery 85% or more, OEM parts.</p>
                  <figure className="mo-pc__visual mo-pc__visual--lit"><img src="/assets/iso/case-refurbished.svg" alt="A tray of opened handsets and bits running out of the BigMan case" width="660" height="560" loading="lazy" /></figure>
                </li>
                <li className="mo-pc__step">
                  <h3>Used phones in mixed-grade lots</h3>
                  <p>Tested and IMEI-listed. The grade split is in the quote. From 100 units.</p>
                  <figure className="mo-pc__visual mo-pc__visual--lit"><img src="/assets/iso/case-used.svg" alt="A tray of stacked used handsets running out of the BigMan case" width="660" height="560" loading="lazy" /></figure>
                </li>
                <li className="mo-pc__step">
                  <h3>Back-to-back phone deals</h3>
                  <p>You give the model and the volume. We match a seller and ship direct.</p>
                  <figure className="mo-pc__visual mo-pc__visual--lit"><img src="/assets/iso/case-back-to-back.svg" alt="An empty tray wired between two ports of the BigMan case" width="660" height="560" loading="lazy" /></figure>
                </li>
              </ol>
              <div className="btn-row"><a className="btn btn--primary" href="#quote">Get a quote</a></div>
            </div>
            <div className="mo-pc__visuals frame"></div>
          </div>
        </section>

        {/* #process: the page's one section without a picture */}
        <section className="section" id="process" aria-labelledby="process-h">
          <div className="wrap grid grid--top">
            <div className="span-6">
              <div className="section-head">
                <h2 id="process-h">The four steps of an order</h2>
                <p>Send a model list and a volume. The quote carries the price, the incoterm and the grade split.</p>
              </div>
              <div className="btn-row"><a className="btn btn--primary" href="#quote">Get a quote</a></div>
            </div>
            <div className="span-6 start-7">
              <ul className="rows rows--steps">
                <li><span className="rows__name">Brief<small>The models, the volume and the country</small></span><span className="rows__value">01</span></li>
                <li><span className="rows__name">Quote<small>Price, incoterm and the grade split</small></span><span className="rows__value">02</span></li>
                <li><span className="rows__name">Match and grade<small>Stock found, tested and IMEI-listed</small></span><span className="rows__value">03</span></li>
                <li><span className="rows__name">Ship<small>Cleared and flown out of DXB</small></span><span className="rows__value">04</span></li>
              </ul>
            </div>
          </div>
        </section>

        {/* #promise: word-highlight (assets/moments/_demo/in-page.html) */}
        <section className="section statement" id="promise" data-moment="word-highlight" aria-label="What we hold to">
          <div className="wrap">
            <p className="t-label">What we hold to</p>
            <p className="mo-wh__text">The grade we write on the invoice is the grade in the box. A lot graded B here is <strong>graded B everywhere</strong> it lands, and a unit dead on arrival comes back to us.</p>
          </div>
        </section>

        {/* #coverage */}
        <section className="section" id="coverage" aria-labelledby="coverage-h">
          <div className="wrap grid grid--top">
            <div className="span-6">
              <div className="section-head">
                <h2 id="coverage-h">Dubai in, 48 countries out</h2>
                <p>A free-zone desk beside the airport, so a lot can clear and fly the same week.</p>
              </div>
              <ul className="rows">
                <li><span className="rows__name">Countries shipped<small>Africa, Asia, the Gulf, Europe, Latin America</small></span><span className="rows__value">48</span></li>
                <li><span className="rows__name">Lot size<small>One pallet to a full container</small></span><span className="rows__value">25 to 50,000</span></li>
                <li><span className="rows__name">Incoterms<small>You pick at quote stage</small></span><span className="rows__value">EXW, FOB, CIF, DDP</span></li>
                <li><span className="rows__name">Payment<small>Crypto on B2B terms, after KYC</small></span><span className="rows__value">T/T or escrow</span></li>
              </ul>
            </div>
            <figure className="sided span-6 start-7">
              <img src="/assets/img/bm-dubai-1600.webp" srcSet="/assets/img/bm-dubai-960.webp 960w, /assets/img/bm-dubai-1600.webp 1600w" sizes="(max-width: 1023px) 100vw, 1200px" alt="Dubai at night from the air, the airport and the freight roads lit along the coast" width="1600" height="894" loading="lazy" />
            </figure>
          </div>
        </section>

        {/* #grades */}
        <section className="section" id="grades" aria-labelledby="grades-h">
          <div className="wrap grid grid--top">
            <div className="span-6">
              <div className="section-head">
                <h2 id="grades-h">What a phone grade means here</h2>
                <p>Every unit is tested, IMEI-listed and stamped with its grade before it leaves the bench.</p>
              </div>
              <ul className="rows">
                <li><span className="rows__name">Grade A<small>Original or OEM parts, battery 85% or more</small></span><span className="rows__value">12-month warranty</span></li>
                <li><span className="rows__name">Grade B and C<small>Every mark and fault listed per unit</small></span><span className="rows__value">Priced to the grade</span></li>
                <li><span className="rows__name">Returns, grade A<small>From the day the lot lands</small></span><span className="rows__value">14 days</span></li>
                <li><span className="rows__name">Returns, grade B and C<small>Dead on arrival, replaced or credited</small></span><span className="rows__value">30 days</span></li>
              </ul>
            </div>
            <figure className="sided span-6 start-7">
              <img src="/assets/img/photo-f129470457.webp" srcSet="/assets/img/photo-f129470457-500.webp 500w, /assets/img/photo-f129470457-960.webp 960w, /assets/img/photo-f129470457.webp 1280w" sizes="(max-width: 1023px) 100vw, 1200px" alt="A handset screen filling the frame, lit so the glass and the pixels show" width="1280" height="811" loading="lazy" />
            </figure>
          </div>
        </section>

        {/* #quote: the form (assets/starter.html, booking-form) */}
        <section className="section" id="quote" aria-labelledby="quote-h">
          <div className="wrap grid grid--top">
            <div className="span-6">
              <div className="section-head">
                <h2 id="quote-h">Send us a model list</h2>
                <p>Send the models and the volume. We come back with the price, the grade split and the incoterm.</p>
              </div>
              <form className="form" action="mailto:contact@bigman.biz" method="post" encType="text/plain" data-endpoint="" data-sent="Your request is in." noValidate>
                <div className="field"><label htmlFor="f-name">Name</label>
                  <input id="f-name" name="name" type="text" autoComplete="name" required aria-describedby="f-name-err" />
                  <p className="field__error" id="f-name-err" hidden>Write the name we should reply to.</p></div>
                <div className="field"><label htmlFor="f-company">Company</label>
                  <input id="f-company" name="company" type="text" autoComplete="organization" required aria-describedby="f-company-err" />
                  <p className="field__error" id="f-company-err" hidden>Write the company that is buying.</p></div>
                <div className="field"><label htmlFor="f-email">Email</label>
                  <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required aria-describedby="f-email-err" />
                  <p className="field__error" id="f-email-err" hidden>Write an email address with an @, like name@example.com.</p></div>
                <div className="field"><label htmlFor="f-models">Models</label>
                  <input id="f-models" name="models" type="text" autoComplete="off" required aria-describedby="f-models-err" />
                  <p className="field__error" id="f-models-err" hidden>Write the models you want, one line each.</p></div>
                <div className="field"><label htmlFor="f-volume">Units</label>
                  <input id="f-volume" name="volume" type="text" inputMode="numeric" autoComplete="off" required aria-describedby="f-volume-err" />
                  <p className="field__error" id="f-volume-err" hidden>Write how many units, as a number.</p></div>
                <div className="btn-row"><button className="btn btn--primary" type="submit">Get a quote</button></div>
                <p className="form__status" role="status" data-form-status></p>
                <p className="t-small muted">Or write to <a className="link" href="mailto:contact@bigman.biz">contact@bigman.biz</a>.</p>
              </form>
            </div>
            <div className="span-6 start-7 quote__side">
              <figure className="sided sided--short">
                <img src="/assets/img/photo-f139907477-960.webp" srcSet="/assets/img/photo-f139907477-500.webp 500w, /assets/img/photo-f139907477-960.webp 960w" sizes="(max-width: 639px) 760px, (max-width: 1023px) 100vw, 46vw" alt="The cut edge of corrugated board, close up, showing the flute between the liners" width="960" height="640" loading="lazy" />
              </figure>
              <dl className="qa-set">
                <dt>What is the smallest lot?</dt>
                <dd>Twenty-five units on new and refurbished. A hundred on used stock.</dd>
                <dt>When do I see the IMEI sheet?</dt>
                <dd>With the quote, before any money moves.</dd>
                <dt>Do you give credit terms?</dt>
                <dd>After a third clean transaction. Before that, T/T or escrow.</dd>
                <dt>Who clears the goods?</dt>
                <dd>You, on EXW, FOB or CIF. We do, on DDP.</dd>
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer closing footer--visit" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">Get a quote</h2>
              <p className="t-lead">Send a model list and a volume. A quote carries the price, the grade split and the incoterm.</p>
            </div>
            <a className="btn btn--primary btn--xl" href="#quote">
              Get a quote
              <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path className="m-arrow__stem" d="M1 6h8" /><path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" /></svg>
            </a>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-6 stack-4">
                <address className="footer__address">Dubai Free Zone, Dubai</address>
                <p><a className="link" href="https://www.openstreetmap.org/search?query=Dubai%20Free%20Zone%20Dubai">See the area</a></p>
              </div>
              <div className="span-6 start-7 stack-4">
                <h3>Reach the desk</h3>
                <div className="socials">
                  <a href="https://wa.me/971565797900" aria-label="BigMan Trading on WhatsApp">
                    <svg className="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
                  </a>
                  <a href="mailto:contact@bigman.biz" aria-label="Write to contact@bigman.biz">
                    <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                  </a>
                </div>
                <ul className="reach">
                  <li>WhatsApp and phone <a className="link" href="https://wa.me/971565797900">+971 56 579 7900</a></li>
                  <li>Email <a className="link" href="mailto:contact@bigman.biz">contact@bigman.biz</a></li>
                </ul>
              </div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 BigMan Trading FZ-LLC</span>
              <details className="credits">
                <summary>Photographs by Skitterphoto and Henry S&ouml;derlund, via Wikimedia Commons</summary>
                <p>The handset screen by Skitterphoto (CC0) and the corrugated board by Henry S&ouml;derlund (CC BY 2.0), both via Wikimedia Commons. The repair bench and the aerial of Dubai are stand-ins to be replaced by the client&rsquo;s own frames.</p>
              </details>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
