const fs = require('fs');
const path = require('path');
const { getHead, getHeader, getFooter, icons } = require('./templates');

function makeMonographSlider(images) {
  const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  const slidesHtml = images.map((img, i) => {
    const isPlan = /layout|plan|blueprint|drawing|map/i.test(img.src) || /plan|layout|map/i.test(img.alt);
    if (i === 0) {
      return `<img src="${img.src}" alt="${img.alt}" class="project-slide ${isPlan ? 'plan-fit' : ''} active" loading="lazy" decoding="async" />`;
    }
    return `<img src="${BLANK}" data-src="${img.src}" alt="${img.alt}" class="project-slide ${isPlan ? 'plan-fit' : ''}" decoding="async" />`;
  }).join('\n                ');

  const dotsHtml = images.map((_, i) =>
    `<span class="slider-dot ${i === 0 ? 'active' : ''}" role="button" aria-label="Slide ${i + 1}"></span>`
  ).join('');

  return `
              <div class="project-card-image-box project-slider">
                <div class="project-slides-track">
                  ${slidesHtml}
                </div>
                <button class="slider-fullscreen-btn" type="button" title="Inspect Full Resolution">&#x26F6; Full Size</button>
                <button class="slider-arrow-btn prev" type="button" aria-label="Previous Image">&lsaquo;</button>
                <button class="slider-arrow-btn next" type="button" aria-label="Next Image">&rsaquo;</button>
                <div class="slider-bottom-bar">
                  <div class="slider-indicators">${dotsHtml}</div>
                  <span class="slider-counter-tag">1 / ${images.length}</span>
                </div>
                <div class="slider-progress-rail" aria-hidden="true"><div class="slider-progress-fill"></div></div>
              </div>`;
}

function getAllProjectCardsMarkup() {
  return `
          <!-- ONGOING 01: AMRITHA VARSHINI -->
          <article class="monograph-item monograph-item--flagship" data-category="ongoing">
            <div class="monograph-card">
              <div class="monograph-topbar">
                <span class="segment-status-tag ongoing">Ongoing &bull; 01</span>
                <span class="monograph-sanction-code">BMRDA APA/LAO NO. 142/2012-13 &bull; ₹6,499 / SQ.FT*</span>
              </div>
              ${makeMonographSlider([
                { src: 'assets/images/amritha-layout-clean.webp', alt: 'Amritha Varshini Official BMRDA Master Layout (336 Sites)' },
                { src: 'assets/images/amritha-hero-render.webp', alt: 'Amritha Varshini Grand Gated Entrance' },
                { src: 'assets/images/amritha-villa-avenue-render.webp', alt: 'Amritha Varshini 100ft Main Avenue & Villa Plots' },
                { src: 'assets/images/amritha-living-choices.webp', alt: 'Amritha Varshini Independent Villa Choices' }
              ])}
              <div class="monograph-body">
                <div class="project-location">${icons.mapPin}<span>Guddahatti &ndash; Attibele, Adjacent to KHB Suryacity Phase-3, Bengaluru</span></div>
                <h3 class="project-card-title">
                  <a href="amritha-varshini.html">Amritha Varshini &mdash; 23-Acre Integrated Plotted &amp; Villa Township</a>
                </h3>
                <p class="project-description">
                  Developed by Sri Sri Constructions beside KHB Suryacity Phase-3 and Swift City corridor. Features 336 BMRDA-sanctioned villa plots (30&times;40, 30&times;50, 40&times;60), 100 ft connecting roadway, six landscaped parks, and luxury villas.
                </p>
                <dl class="project-specs-grid" style="grid-template-columns:repeat(auto-fit, minmax(140px, 1fr));">
                  <div class="project-spec-item"><dt class="spec-label">Status</dt><dd class="spec-value" style="color:var(--accent-forest);">Ongoing Flagship</dd></div>
                  <div class="project-spec-item"><dt class="spec-label">Land Area</dt><dd class="spec-value">23 Acres</dd></div>
                  <div class="project-spec-item"><dt class="spec-label">Sanctioned</dt><dd class="spec-value">336 Plots</dd></div>
                  <div class="project-spec-item"><dt class="spec-label">Main Spine Road</dt><dd class="spec-value">100 Ft Wide</dd></div>
                </dl>
                <div class="project-card-footer">
                  <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    <a href="amritha-varshini.html" class="btn-primary">View Master Plan &amp; Details &rarr;</a>
                    <button type="button" class="btn-secondary" data-open-modal="visit" data-project-name="Amritha Varshini 23-Acre BMRDA">Book Site Visit</button>
                  </div>
                  <a href="https://wa.me/919945380337?text=Hi%20Aspire%20Housing,%20please%20share%20details%20for%20Amritha%20Varshini." target="_blank" rel="noopener" style="font-size:13px; font-weight:600; color:var(--accent-forest); text-decoration:underline;">WhatsApp Brochure &rarr;</a>
                </div>
              </div>
            </div>
          </article>

          <!-- ONGOING 02: AP TOWNSHIP -->
          <article class="monograph-item" data-category="ongoing">
            <div class="monograph-card">
              <div class="monograph-topbar">
                <span class="segment-status-tag ongoing">Ongoing &bull; 02</span>
                <span class="monograph-sanction-code">BMRDA &amp; RERA &bull; 30 ACRES</span>
              </div>
              ${makeMonographSlider([
                { src: 'assets/images/purple/AP-Township.webp', alt: 'AP Township Gated Entrance & Greenery' },
                { src: 'assets/images/purple/AP-Township-collage.webp', alt: 'AP Township Amenities Collage' },
                { src: 'assets/images/purple/IMG_20251123_105340-scaled.webp', alt: 'AP Township Completed Roads' },
                { src: 'assets/images/purple/master-plan-and-key-amenities-scaled.webp', alt: 'AP Township Master Plan' }
              ])}
              <div class="monograph-body">
                <div class="project-location">${icons.mapPin}<span>Near Electronic City, South Bengaluru</span></div>
                <h3 class="project-card-title"><a href="ap-township.html">AP Township &mdash; Live Where Comfort Meets Luxury</a></h3>
                <p class="project-description">
                  A BMRDA &amp; RERA-approved 30-acre township featuring 500 villa plots, 18,000+ trees, 48% open green space, 8 themed parks, clubhouse, swimming pool, and 30 &amp; 40 ft avenues.
                </p>
                <dl class="project-specs-grid">
                  <div class="project-spec-item"><dt class="spec-label">Status</dt><dd class="spec-value" style="color:var(--accent-forest);">Ongoing</dd></div>
                  <div class="project-spec-item"><dt class="spec-label">Green Reserve</dt><dd class="spec-value">48% Open</dd></div>
                  <div class="project-spec-item"><dt class="spec-label">RERA Ref</dt><dd class="spec-value">PRM/KA/...4642</dd></div>
                </dl>
                <div class="project-card-footer">
                  <a href="ap-township.html" class="btn-secondary">Explore Details &rarr;</a>
                  <button type="button" class="btn-primary" data-open-modal="visit" data-project-name="AP Township">Book Site Visit</button>
                </div>
              </div>
            </div>
          </article>

          <!-- COMPLETED 01: MADHURA LOTUS -->
          <article class="monograph-item" data-category="completed">
            <div class="monograph-card">
              <div class="monograph-topbar">
                <span class="segment-status-tag completed">Completed &bull; 03</span>
                <span class="monograph-sanction-code">BMRDA SANCTIONED &bull; FROM ₹62.39L*</span>
              </div>
              ${makeMonographSlider([
                { src: 'assets/images/user-plot-pin-land.webp', alt: 'Madhura Lotus Kaggalipura Land Aerial' },
                { src: 'assets/images/user-plot-park-layout.jpg', alt: 'Madhura Lotus Park Layout' },
                { src: 'assets/images/user-plot-ground-real.webp', alt: 'Madhura Lotus Demarcated Plots' },
                { src: 'assets/images/plot-layout-avenue.webp', alt: 'Madhura Lotus Avenue Road' }
              ])}
              <div class="monograph-body">
                <div class="project-location">${icons.mapPin}<span>Kaggalipura, Off Kanakapura Road (NH-948), Bengaluru</span></div>
                <h3 class="project-card-title"><a href="madhura-lotus.html">Madhura Lotus &mdash; 6-Acre BMRDA Gated Villa Plots</a></h3>
                <p class="project-description">
                  90 low-density plots curated by Aspire Housing right beside DAV Public School &amp; 10 mins from Silk Institute Metro Station. Ready for registration with Electronic A-Khata.
                </p>
                <dl class="project-specs-grid">
                  <div class="project-spec-item"><dt class="spec-label">Status</dt><dd class="spec-value" style="color:var(--acc-deep);">Completed</dd></div>
                  <div class="project-spec-item"><dt class="spec-label">Total Units</dt><dd class="spec-value">90 Villa Plots</dd></div>
                  <div class="project-spec-item"><dt class="spec-label">Metro</dt><dd class="spec-value">10 Mins Drive</dd></div>
                </dl>
                <div class="project-card-footer">
                  <a href="madhura-lotus.html" class="btn-secondary">View Details &rarr;</a>
                  <button type="button" class="btn-primary" data-open-modal="visit" data-project-name="Madhura Lotus Kaggalipura">Book Site Visit</button>
                </div>
              </div>
            </div>
          </article>

          <!-- COMPLETED 02: KHB SURYA CITY PHASE 4 -->
          <article class="monograph-item" data-category="completed">
            <div class="monograph-card">
              <div class="monograph-topbar">
                <span class="segment-status-tag completed">Completed &bull; 04</span>
                <span class="monograph-sanction-code">KHB &amp; STRRPA &bull; FROM ₹46.80L*</span>
              </div>
              ${makeMonographSlider([
                { src: 'assets/images/purple/suryacity-1.webp', alt: 'KHB Surya City Phase 4 Gateway' },
                { src: 'assets/images/purple/khb-1-1.webp', alt: 'KHB Surya City Phase 4 Avenues' },
                { src: 'assets/images/purple/Gallery-1.jpg', alt: 'KHB Surya City Township' },
                { src: 'assets/images/user-plot-ground-real.webp', alt: 'KHB Surya City Villa Plots' }
              ])}
              <div class="monograph-body">
                <div class="project-location">${icons.mapPin}<span>Jigani, Bannerghatta Road Corridor, Bengaluru</span></div>
                <h3 class="project-card-title"><a href="khb-suryacity.html">KHB Surya City Phase&ndash;4 &mdash; 2,400-Acre Mega Township</a></h3>
                <p class="project-description">
                  Government-developed mega residential layout by Karnataka Housing Board featuring 36,000 plots, Cauvery water supply, 60-acre sports complex, STRRPA approval, and zero lease period.
                </p>
                <dl class="project-specs-grid">
                  <div class="project-spec-item"><dt class="spec-label">Status</dt><dd class="spec-value" style="color:var(--acc-deep);">Completed</dd></div>
                  <div class="project-spec-item"><dt class="spec-label">Footprint</dt><dd class="spec-value">2,400 Acres</dd></div>
                  <div class="project-spec-item"><dt class="spec-label">Sanction</dt><dd class="spec-value">STRRPA / BBMP</dd></div>
                </dl>
                <div class="project-card-footer">
                  <a href="khb-suryacity.html" class="btn-secondary">Explore Township &rarr;</a>
                  <button type="button" class="btn-primary" data-open-modal="visit" data-project-name="KHB Surya City Phase-4">Book Site Visit</button>
                </div>
              </div>
            </div>
          </article>

          <!-- COMPLETED 03: NANDI URBAN CITY -->
          <article class="monograph-item" data-category="completed">
            <div class="monograph-card">
              <div class="monograph-topbar">
                <span class="segment-status-tag completed">Completed &bull; 05</span>
                <span class="monograph-sanction-code">BIAAPA APPROVED &bull; 12 ACRES</span>
              </div>
              ${makeMonographSlider([
                { src: 'assets/images/purple/nandi-urban-banner.webp', alt: 'Nandi Urban City Entrance' },
                { src: 'assets/images/purple/urban-nandi-collage.webp', alt: 'Nandi Urban City Parks' },
                { src: 'assets/images/purple/gallery-1.webp', alt: 'Nandi Urban City Streets' },
                { src: 'assets/images/purple/master-plan.webp', alt: 'Nandi Urban City Master Plan' }
              ])}
              <div class="monograph-body">
                <div class="project-location">${icons.mapPin}<span>Devanahalli, North Bengaluru (10 Mins to Airport)</span></div>
                <h3 class="project-card-title"><a href="nandi-urban-city.html">Nandi Urban City &mdash; Where Weekends Begin Every Day</a></h3>
                <p class="project-description">
                  Serene 12-acre BIAAPA-approved gated community near Kempegowda International Airport &amp; Nandi Hills, offering 147 villa &amp; mansion plots (1,200 to 3,000+ sq.ft) and 7 parks.
                </p>
                <dl class="project-specs-grid">
                  <div class="project-spec-item"><dt class="spec-label">Status</dt><dd class="spec-value" style="color:var(--acc-deep);">Completed</dd></div>
                  <div class="project-spec-item"><dt class="spec-label">Inventory</dt><dd class="spec-value">147 Plots</dd></div>
                  <div class="project-spec-item"><dt class="spec-label">Airport Drive</dt><dd class="spec-value">10 Minutes</dd></div>
                </dl>
                <div class="project-card-footer">
                  <a href="nandi-urban-city.html" class="btn-secondary">View Master Plan &rarr;</a>
                  <button type="button" class="btn-primary" data-open-modal="visit" data-project-name="Nandi Urban City Devanahalli">Book Site Visit</button>
                </div>
              </div>
            </div>
          </article>

          <!-- COMPLETED 04: HABULUS TRANQUIL -->
          <article class="monograph-item" data-category="completed">
            <div class="monograph-card">
              <div class="monograph-topbar">
                <span class="segment-status-tag completed">Completed &bull; 06</span>
                <span class="monograph-sanction-code">BDA &amp; RERA &bull; FROM ₹90L*</span>
              </div>
              ${makeMonographSlider([
                { src: 'assets/images/purple/habulus-carasoul-1.webp', alt: 'Habulus Tranquil Elevations' },
                { src: 'assets/images/purple/habulus-tranquil.webp', alt: 'Habulus Tranquil Campus' },
                { src: 'assets/images/purple/gallery-1.jpg', alt: 'Habulus Tranquil Landscape' },
                { src: 'assets/images/purple/habulus-location.jpg', alt: 'Habulus Tranquil Location Map' }
              ])}
              <div class="monograph-body">
                <div class="project-location">${icons.mapPin}<span>Neo Town, Next to Electronic City, Bengaluru</span></div>
                <h3 class="project-card-title"><a href="habulus-tranquil.html">Habulus Tranquil &mdash; Rise To A Life Of Prestige</a></h3>
                <p class="project-description">
                  5-acre gated high-rise community featuring four B+S+16 MIVAN towers, 496 Vastu-compliant 2 &amp; 3 BHK homes, zero common walls, and a 25,000 sq.ft clubhouse.
                </p>
                <dl class="project-specs-grid">
                  <div class="project-spec-item"><dt class="spec-label">Status</dt><dd class="spec-value" style="color:var(--acc-deep);">Completed</dd></div>
                  <div class="project-spec-item"><dt class="spec-label">Structure</dt><dd class="spec-value">B+S+16 Floors</dd></div>
                  <div class="project-spec-item"><dt class="spec-label">Clubhouse</dt><dd class="spec-value">25,000 Sq.Ft</dd></div>
                </dl>
                <div class="project-card-footer">
                  <a href="habulus-tranquil.html" class="btn-secondary">Specs &amp; Plans &rarr;</a>
                  <button type="button" class="btn-primary" data-open-modal="visit" data-project-name="Habulus Tranquil">Book Site Visit</button>
                </div>
              </div>
            </div>
          </article>

          <!-- UPCOMING 01: SARJAPUR STRR -->
          <article class="monograph-item" data-category="upcoming" id="upcoming">
            <div class="monograph-card">
              <div class="monograph-topbar">
                <span class="segment-status-tag upcoming">Upcoming &bull; 07</span>
                <span class="monograph-sanction-code">PRE-LAUNCH EOI &bull; 40 ACRES</span>
              </div>
              ${makeMonographSlider([
                { src: 'assets/images/user-plot-aerial-fields.webp', alt: 'Sarjapur STRR Corridor Land Assembly' },
                { src: 'assets/images/user-plot-overview.webp', alt: 'Sarjapur STRR Layout Model' },
                { src: 'assets/images/plot-aerial-master.webp', alt: 'Sarjapur Plotted Master Township' },
                { src: 'assets/images/plotting-infrastructure.webp', alt: 'Upcoming Infrastructure Preview' }
              ])}
              <div class="monograph-body">
                <div class="project-location">${icons.mapPin}<span>Sarjapur &ndash; Attibele STRR Express Corridor, Bengaluru</span></div>
                <h3 class="project-card-title"><a href="projects.html?segment=upcoming#upcoming">Aspire Palm Meadows &mdash; Sarjapur STRR Enclave</a></h3>
                <p class="project-description">
                  Upcoming 40-acre BMRDA plotted layout directly positioned along the Satellite Town Ring Road &amp; Swift City growth belt with 600+ villa sites and smart underground infrastructure.
                </p>
                <dl class="project-specs-grid">
                  <div class="project-spec-item"><dt class="spec-label">Status</dt><dd class="spec-value" style="color:var(--accent-slate);">Upcoming</dd></div>
                  <div class="project-spec-item"><dt class="spec-label">Planned Area</dt><dd class="spec-value">40 Acres</dd></div>
                  <div class="project-spec-item"><dt class="spec-label">Phase</dt><dd class="spec-value">Pre-Launch EOI</dd></div>
                </dl>
                <div class="project-card-footer">
                  <button type="button" class="btn-primary" data-open-modal="visit" data-project-name="Sarjapur STRR Corridor (Pre-Launch)" style="width:100%;">
                    Register Pre-Launch Expression of Interest &rarr;
                  </button>
                </div>
              </div>
            </div>
          </article>

          <!-- UPCOMING 02: NORTH BENGALURU AEROSPACE -->
          <article class="monograph-item" data-category="upcoming">
            <div class="monograph-card">
              <div class="monograph-topbar">
                <span class="segment-status-tag upcoming">Upcoming &bull; 08</span>
                <span class="monograph-sanction-code">PRE-BOOKING PHASE &bull; 25 ACRES</span>
              </div>
              ${makeMonographSlider([
                { src: 'assets/images/user-plot-overview.webp', alt: 'North Bengaluru Aerospace Enclave' },
                { src: 'assets/images/user-plot-aerial-fields.webp', alt: 'KIADB Aerospace Parcels' },
                { src: 'assets/images/plot-layout-avenue.webp', alt: 'Aerospace Streetscape Preview' },
                { src: 'assets/images/user-plot-park-aerial.jpg', alt: 'Park Concept Aerial' }
              ])}
              <div class="monograph-body">
                <div class="project-location">${icons.mapPin}<span>KIADB Aerospace &amp; IT Park Corridor, Devanahalli</span></div>
                <h3 class="project-card-title"><a href="projects.html?segment=upcoming#upcoming">North Bengaluru Aerospace Plotted Enclave</a></h3>
                <p class="project-description">
                  25-acre low-density residential enclave 8 minutes from Kempegowda International Airport &amp; Devanahalli Business Park, featuring solar lighting and EV bays.
                </p>
                <dl class="project-specs-grid">
                  <div class="project-spec-item"><dt class="spec-label">Status</dt><dd class="spec-value" style="color:var(--accent-slate);">Upcoming</dd></div>
                  <div class="project-spec-item"><dt class="spec-label">Planned Area</dt><dd class="spec-value">25 Acres</dd></div>
                  <div class="project-spec-item"><dt class="spec-label">Airport Drive</dt><dd class="spec-value">8 Mins Direct</dd></div>
                </dl>
                <div class="project-card-footer">
                  <button type="button" class="btn-primary" data-open-modal="visit" data-project-name="North Bengaluru Aerospace Hub (Pre-Launch)" style="width:100%;">
                    Register Pre-Launch Expression of Interest &rarr;
                  </button>
                </div>
              </div>
            </div>
          </article>
  `;
}

// =========================================================================
// 1. INDEX.HTML — Aspire Housing Logo-Themed Animated Experience
// =========================================================================
const indexHtml = `${getHead(
  'ASPIRE HOUSING | Built on Trust. Backed by Transparency.',
  'Aspire Housing — Plotted real estate across Bengaluru. Completed: Madhura Lotus, KHB Surya City Phase-4, Nandi Urban City, Habulus Tranquil. Ongoing: Amritha Varshini, AP Township.',
  'assets/images/amritha-layout-clean.webp'
)}
<body>
  ${getHeader('home')}

  <main>
    <!-- SECTION 1: PINNED SCROLL-SCRUBBED HERO (#hero) -->
    <section id="hero">
      <div class="stick">
        <div class="media">
          <img id="heroPlate" src="assets/images/amritha-layout-clean.webp" alt="Amritha Varshini & Aspire Housing Plotted Layout Blueprint" fetchpriority="high" decoding="async" />
          <canvas id="heroCv" aria-hidden="true"></canvas>
        </div>
        <div class="scrimL" aria-hidden="true"></div>
        <div class="scrimR" aria-hidden="true"></div>
        <div class="scrim" aria-hidden="true"></div>

        <!-- Copy A (Top Frame) -->
        <div class="hero-copy hero-copy--a">
          <p class="s fadeup">
            Aspire Housing &mdash; Delivering our clients more project clarity, government sanctions, and transparent Bengaluru land investments.
          </p>
          <h1 class="split">
            <span class="l1">Clarity on paper</span>
            <span class="l2">and land that stays &mdash;</span>
          </h1>
          <div class="cta fadeup">
            <a href="#projects-directory" class="btn-primary">Explore Projects &rarr;</a>
            <button type="button" class="btn-outline" data-open-modal="visit">Request a quote</button>
          </div>
        </div>

        <!-- Copy B (Revealed at end of hero scrub) -->
        <div class="hero-copy hero-copy--b">
          <p class="s fadeup">
            From legal mother-deed verification to Electronic A-Khata handover, one team plans every plotted community and stands behind it for decades.
          </p>
          <h1 class="split">
            <span class="l1">&mdash; built on trust,</span>
            <span class="l2">backed by clarity.</span>
          </h1>
          <div class="cta fadeup">
            <button type="button" class="btn-primary" data-open-modal="visit">Request a quote</button>
            <a href="#gallery" style="color:var(--grey); font-weight:500;">See our work &rarr;</a>
          </div>
        </div>

        <div class="hero-scroll-hint" aria-hidden="true">
          <div class="scroll-line-pulse"></div>
          <span>Scroll to build</span>
        </div>
      </div>
    </section>

    <!-- SECTION 2: PROOF & WHO WE ARE (Aspire Housing) -->
    <section id="proof">
      <div class="top">
        <h2 class="rv">
          <span class="ln"><span>Delivering our clients more</span></span>
          <span class="ln dim"><span>project clarity <span class="acc">&amp; insight.</span></span></span>
        </h2>
        <p class="fadeup">
          Aspire Housing was founded to introduce institutional order to Bengaluru real estate. Every layout carries clean titles, leading bank approvals, and direct BMRDA, STRRPA, or BIAAPA sanctions.
        </p>
      </div>

      <div class="stats-ledger-grid">
        <div class="stats-ledger-cell fadeup">
          <b>2,400+ Acres</b>
          <span>Township footprint</span>
        </div>
        <div class="stats-ledger-cell fadeup" style="transition-delay:0.08s;">
          <b>36,500+</b>
          <span>Villa plots delivered</span>
        </div>
        <div class="stats-ledger-cell fadeup" style="transition-delay:0.16s;">
          <b>100% Clear</b>
          <span>BMRDA &bull; STRRPA &bull; BIAAPA</span>
        </div>
        <div class="stats-ledger-cell fadeup" style="transition-delay:0.24s;">
          <b>₹46.80L*+</b>
          <span>Clear Electronic A-Khata</span>
        </div>
      </div>
    </section>

    <!-- SECTION 3: PINNED 3D HORIZONTAL CARD-TURN PROJECT SHOWCASE (#gallery) -->
    <section id="gallery" aria-label="Featured Developments 3D Showcase">
      <div class="stick">
        <div class="track">
          <!-- Slide 1: Amritha Varshini (Ongoing Flagship) -->
          <div class="slide">
            <div class="txt">
              <span class="eyebrow">Ongoing &bull; Project 01 / 06</span>
              <h3>Amritha<br>Varshini</h3>
              <hr>
              <span class="eyebrow" style="color:var(--grey);">Launch Price / 23 Acres</span>
              <div class="val">₹6,499 / sq.ft*</div>
              <p>336 BMRDA-approved villa plots &amp; luxury villas beside KHB Suryacity Phase-3 in Attibele with 100 ft spine road &amp; 6 parks.</p>
              <a href="amritha-varshini.html" class="more">View Project &rarr;</a>
            </div>
            <div class="card">
              <img src="assets/images/amritha-layout-clean.webp" class="plan-fit" alt="Amritha Varshini BMRDA Master Plan"  loading="lazy" decoding="async"/>
              <span class="gallery-badge-pill">Ongoing &bull; BMRDA 336 Sites</span>
            </div>
          </div>

          <!-- Slide 2: Madhura Lotus (Completed) -->
          <div class="slide">
            <div class="txt">
              <span class="eyebrow">Completed &bull; Project 02 / 06</span>
              <h3>Madhura<br>Lotus</h3>
              <hr>
              <span class="eyebrow" style="color:var(--grey);">Plots Starting From</span>
              <div class="val">₹62,39,000*</div>
              <p>6-acre gated villa plot enclave in Kaggalipura on Kanakapura Road (NH-948), adjacent to DAV Public School &amp; Silk Institute Metro.</p>
              <a href="madhura-lotus.html" class="more">View Project &rarr;</a>
            </div>
            <div class="card">
              <img src="assets/images/user-plot-pin-land.webp" alt="Madhura Lotus Kanakapura Road Villa Plots"  loading="lazy" decoding="async"/>
              <span class="gallery-badge-pill">Completed &bull; 90 BMRDA Plots</span>
            </div>
          </div>

          <!-- Slide 3: KHB Surya City Phase 4 (Completed) -->
          <div class="slide">
            <div class="txt">
              <span class="eyebrow">Completed &bull; Project 03 / 06</span>
              <h3>KHB Surya<br>City Phase 4</h3>
              <hr>
              <span class="eyebrow" style="color:var(--grey);">Own Your Plot From</span>
              <div class="val">₹46,80,000*</div>
              <p>2,400-acre Karnataka Housing Board mega township on Bannerghatta Road with Cauvery water, sports club, and Electronic A-Khata.</p>
              <a href="khb-suryacity.html" class="more">View Project &rarr;</a>
            </div>
            <div class="card">
              <img src="assets/images/purple/suryacity-1.webp" alt="KHB Surya City Phase 4 Bannerghatta Road"  loading="lazy" decoding="async"/>
              <span class="gallery-badge-pill">Completed &bull; 2,400 Acres KHB</span>
            </div>
          </div>

          <!-- Slide 4: Nandi Urban City (Completed) -->
          <div class="slide">
            <div class="txt">
              <span class="eyebrow">Completed &bull; Project 04 / 06</span>
              <h3>Nandi Urban<br>City</h3>
              <hr>
              <span class="eyebrow" style="color:var(--grey);">12-Acre Villa Community</span>
              <div class="val">147 Villa Plots</div>
              <p>BIAAPA-approved plotted development 10 minutes from Kempegowda International Airport facing Nandi Hills with 7 parks.</p>
              <a href="nandi-urban-city.html" class="more">View Project &rarr;</a>
            </div>
            <div class="card">
              <img src="assets/images/purple/nandi-urban-banner.webp" alt="Nandi Urban City Devanahalli"  loading="lazy" decoding="async"/>
              <span class="gallery-badge-pill">Completed &bull; Airport Belt</span>
            </div>
          </div>

          <!-- Slide 5: AP Township (Ongoing) -->
          <div class="slide">
            <div class="txt">
              <span class="eyebrow">Ongoing &bull; Project 05 / 06</span>
              <h3>AP<br>Township</h3>
              <hr>
              <span class="eyebrow" style="color:var(--grey);">30-Acre RERA Estate</span>
              <div class="val">500 Plots</div>
              <p>BMRDA &amp; RERA-sanctioned residential community near Electronic City featuring 18,000 trees, 48% open space &amp; clubhouse.</p>
              <a href="ap-township.html" class="more">View Project &rarr;</a>
            </div>
            <div class="card">
              <img src="assets/images/purple/AP-Township.webp" alt="AP Township Near Electronic City"  loading="lazy" decoding="async"/>
              <span class="gallery-badge-pill">Ongoing &bull; RERA Sanctioned</span>
            </div>
          </div>

          <!-- Slide 6: Habulus Tranquil (Completed) -->
          <div class="slide">
            <div class="txt">
              <span class="eyebrow">Completed &bull; Project 06 / 06</span>
              <h3>Habulus<br>Tranquil</h3>
              <hr>
              <span class="eyebrow" style="color:var(--grey);">2, 2.5 &amp; 3 BHK Residences</span>
              <div class="val">₹90,00,000*</div>
              <p>5-acre gated community in Neo Town next to Electronic City with 496 flats across 4 MIVAN towers &amp; 25,000 sq.ft clubhouse.</p>
              <a href="habulus-tranquil.html" class="more">View Project &rarr;</a>
            </div>
            <div class="card">
              <img src="assets/images/purple/habulus-carasoul-1.webp" alt="Habulus Tranquil Neo Town Electronic City"  loading="lazy" decoding="async"/>
              <span class="gallery-badge-pill">Completed &bull; Neo Town E-City</span>
            </div>
          </div>
        </div>

        <button type="button" class="gal-arrow gal-arrow--prev" aria-label="Previous Project">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12.5 4 6.5 10l6 6"/></svg>
        </button>
        <button type="button" class="gal-arrow gal-arrow--next" aria-label="Next Project">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M7.5 4l6 6-6 6"/></svg>
        </button>

        <div class="prog"><div class="prog-fill"></div></div>
      </div>
    </section>

    <!-- SECTION 4: CATEGORIZED PORTFOLIO GRID (COMPLETED / ONGOING / UPCOMING + SCROLLING IMAGES) -->
    <section class="section" id="projects-directory">
      <div class="section-container">
        <div class="section-header">
          <span class="section-tag">Our Projects</span>
          <h2 class="section-title rv">
            <span class="ln"><span>Curated across Bengaluru:</span></span>
            <span class="ln"><span>Completed, Ongoing &amp; Upcoming.</span></span>
          </h2>
          <p class="section-subtitle">
            Browse every project by development status below. Every project card includes interactive auto-scrolling images and full-resolution layout zoom.
          </p>

          <div class="segment-tabs-bar" role="tablist" aria-label="Filter Portfolio by Stage">
            <button type="button" class="filter-tab-btn active" data-filter="all">All Projects (08)</button>
            <button type="button" class="filter-tab-btn" data-filter="completed">Completed (04)</button>
            <button type="button" class="filter-tab-btn" data-filter="ongoing">Ongoing (02)</button>
            <button type="button" class="filter-tab-btn" data-filter="upcoming">Upcoming (02)</button>
          </div>
        </div>

        <div class="projects-monograph-grid">
          ${getAllProjectCardsMarkup()}
        </div>
      </div>
    </section>

    <!-- SECTION 5: STICKY 4-STAGE SERVICES & DEVELOPMENT WIPE (#process — Building Better, Together) -->
    <section id="process">
      <div class="intro">
        <h2 class="rv">
          <span class="ln"><span>Building better,</span></span>
          <span class="ln dim"><span>together <span class="acc">one stage at a time.</span></span></span>
        </h2>
        <p class="fadeup">
          At Aspire Housing, we deliver actionable insights from initial land due diligence through RERA approvals and final plot registration.
        </p>
      </div>

      <div class="proc">
        <div>
          <div class="stage" data-img="assets/images/services-corporate.webp" data-cap="Stage 01 / Advisory<br>Growth Corridor Analysis">
            <div class="stage-head">
              <span class="stage-badge">01</span>
              <span class="eyebrow" style="margin:0; color:var(--grey);">Real Estate &amp; Investment Advisory</span>
            </div>
            <h3 class="rv"><span class="ln"><span>It starts on</span></span><span class="ln"><span>corridor clarity.</span></span></h3>
            <p>Pinpointing Bengaluru’s high-growth corridors, Metro expansions, and STRR express catalysts to secure maximum appreciation and resilient rental yields.</p>
            <ul class="stage-list">
              <li>Residential &amp; Plot Advisory</li>
              <li>Financial IRR &amp; ROI Feasibility</li>
              <li>Portfolio Yield Strategy</li>
            </ul>
          </div>

          <div class="stage" data-img="assets/images/amritha-layout-clean.webp" data-cap="Stage 02 / Approvals<br>BMRDA • STRRPA • BIAAPA • RERA">
            <div class="stage-head">
              <span class="stage-badge">02</span>
              <span class="eyebrow" style="margin:0; color:var(--grey);">Regulatory Liaison &amp; Approvals</span>
            </div>
            <h3 class="rv"><span class="ln"><span>We secure the</span></span><span class="ln"><span>sanctions first.</span></span></h3>
            <p>Our liaison specialists handle land conversion, zoning clearances, RERA registration, and layout release orders directly with BMRDA, BDA, STRRPA, and BIAAPA.</p>
            <ul class="stage-list">
              <li>DC Conversion &amp; Zoning</li>
              <li>BMRDA / STRRPA Sanctions</li>
              <li>RERA Karnataka Registration</li>
            </ul>
          </div>

          <div class="stage" data-img="assets/images/user-plot-ground-real.webp" data-cap="Stage 03 / Groundwork<br>Blacktop Roads &amp; Cauvery Lines">
            <div class="stage-head">
              <span class="stage-badge">03</span>
              <span class="eyebrow" style="margin:0; color:var(--grey);">Feasibility &amp; Infrastructure</span>
            </div>
            <h3 class="rv"><span class="ln"><span>From demarcation</span></span><span class="ln"><span>to turnkey roads.</span></span></h3>
            <p>Comprehensive technical execution on ground—wide asphalt and concrete avenues, underground electricity ducts, box storm drains, and individual water lines.</p>
            <ul class="stage-list">
              <li>40ft–100ft Paved Avenues</li>
              <li>Underground Utilities &amp; STP</li>
              <li>Landscaped Community Parks</li>
            </ul>
          </div>

          <div class="stage" data-img="assets/images/about-advisory.webp" data-cap="Stage 04 / Handover<br>Electronic A-Khata &amp; Registry">
            <div class="stage-head">
              <span class="stage-badge">04</span>
              <span class="eyebrow" style="margin:0; color:var(--grey);">Legal Documentation &amp; Handover</span>
            </div>
            <h3 class="rv"><span class="ln"><span>Done means</span></span><span class="ln"><span>clear E-Khata.</span></span></h3>
            <p>Mother-deed vetting, 30-year encumbrance checks, leading bank loan sanction, Sub-Registrar execution, and ongoing leasing stewardship.</p>
            <ul class="stage-list">
              <li>30-Year Legal Title Scrutiny</li>
              <li>Electronic A-Khata Issuance</li>
              <li>SBI / HDFC Loan Approvals</li>
            </ul>
          </div>
        </div>

        <div class="pcol">
          <div class="pcard">
            <div class="lay" style="background-image:url('assets/images/services-corporate.webp');"></div>
            <div class="cap">Stage 01 / Advisory<br>Growth Corridor Analysis</div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 6: CLIENT TESTIMONIALS & EMI ESTIMATOR ON CRISP WHITE -->
    <section class="section section--alt" id="testimonials">
      <div class="section-container">
        <div class="section-header">
          <span class="section-tag">Testimonials</span>
          <h2 class="section-title rv">
            <span class="ln"><span>Verified Experiences from</span></span>
            <span class="ln"><span>Bengaluru Homeowners &amp; Investors.</span></span>
          </h2>
        </div>

        <div class="bento-grid" style="margin-bottom:4.5rem;">
          <div class="col-4">
            <div class="testimonial-card" style="height:100%;">
              <div>
                <h3 style="font-size:1.15rem; font-weight:600; color:var(--ink);">Awesome Experience</h3>
                <p class="testimonial-quote">&ldquo;The site purchase was smooth with assistance from Aspire Housing. The project was well explained and the rate was finalized cleanly at the site location.&rdquo;</p>
              </div>
              <div class="testimonial-author">
                <div class="author-avatar">NR</div>
                <div><div class="author-name">Narayan Rao</div><div class="author-role">Plot Owner &bull; KHB Surya City</div></div>
              </div>
            </div>
          </div>
          <div class="col-4">
            <div class="testimonial-card" style="height:100%;">
              <div>
                <h3 style="font-size:1.15rem; font-weight:600; color:var(--ink);">Extremely Happy</h3>
                <p class="testimonial-quote">&ldquo;Delighted with the services of the staff. Very polite and professional in all interaction. The whole process of dealing, documentation and communication has been very disciplined and smooth.&rdquo;</p>
              </div>
              <div class="testimonial-author">
                <div class="author-avatar">NK</div>
                <div><div class="author-name">Narendra Kumar</div><div class="author-role">Villa Plot Owner &bull; AP Township</div></div>
              </div>
            </div>
          </div>
          <div class="col-4">
            <div class="testimonial-card" style="height:100%;">
              <div>
                <h3 style="font-size:1.15rem; font-weight:600; color:var(--ink);">Transparent Documentation</h3>
                <p class="testimonial-quote">&ldquo;Independent verification of STRRPA &amp; BMRDA papers before going to the Sub-Registrar office gave our family complete confidence with Electronic A-Khata in hand.&rdquo;</p>
              </div>
              <div class="testimonial-author">
                <div class="author-avatar">SK</div>
                <div><div class="author-name">Suresh Krishnan</div><div class="author-role">Homebuyer &bull; Devanahalli Corridor</div></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Financial Clarity EMI Estimator -->
        <div class="calculator-box" id="calculator">
          <div class="calc-grid">
            <div>
              <span class="section-tag">Financial Planning</span>
              <h3 style="font-size:1.65rem; font-weight:500; margin-bottom:1.5rem; color:var(--ink);">Plot &amp; Home Loan EMI Estimator</h3>

              <div class="calc-range-group">
                <div class="calc-label-row"><span>Total Property Value:</span><span class="calc-val-badge" id="valAmount">₹50.0 Lakhs</span></div>
                <input type="range" class="calc-slider" id="calcAmount" min="2000000" max="25000000" step="100000" value="5000000" />
              </div>
              <div class="calc-range-group">
                <div class="calc-label-row"><span>Down Payment:</span><span class="calc-val-badge" id="valDown">₹10.0 Lakhs</span></div>
                <input type="range" class="calc-slider" id="calcDown" min="500000" max="10000000" step="100000" value="1000000" />
              </div>
              <div class="calc-range-group">
                <div class="calc-label-row"><span>Tenure (Years):</span><span class="calc-val-badge" id="valTenure">20 Years</span></div>
                <input type="range" class="calc-slider" id="calcTenure" min="5" max="30" step="1" value="20" />
              </div>
              <div class="calc-range-group" style="margin-bottom:0;">
                <div class="calc-label-row"><span>Interest Rate (%):</span><span class="calc-val-badge" id="valRate">8.5%</span></div>
                <input type="range" class="calc-slider" id="calcRate" min="6.5" max="14" step="0.1" value="8.5" />
              </div>
            </div>

            <div class="calc-result-card">
              <span class="section-tag" style="margin-bottom:4px;">Estimated Installment</span>
              <div class="emi-amount-large" id="calcEmiMonthly">₹34,713/mo</div>
              <div style="display:flex; justify-content:space-between; margin:1.25rem 0 1.5rem; padding-top:1.25rem; border-top:1px solid var(--hairline);">
                <div><div style="font-size:12px; color:var(--grey);">Principal Amount</div><div style="font-size:1.1rem; font-weight:600;" id="calcPrincipalTotal">₹40.00 L</div></div>
                <div><div style="font-size:12px; color:var(--grey);">Total Interest</div><div style="font-size:1.1rem; font-weight:600; color:var(--acc-deep);" id="calcInterestTotal">₹43.31 L</div></div>
              </div>
              <button type="button" class="btn-dark" data-open-modal="visit" data-project-name="Bank Pre-Approval" style="width:100%;">Get Bank Loan Pre-Approval &rarr;</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="strip"></div>

    <!-- SECTION 7: FULL-WIDTH FIXED PARALLAX PHOTO BAND (#band — Let's Build Together) -->
    <section id="band">
      <div class="img" aria-hidden="true"></div>
      <div class="shade" aria-hidden="true"></div>
      <div class="wash" aria-hidden="true"></div>
      <h2 class="band-head rv">
        <span class="ln"><span>Let&rsquo;s Build Together</span></span>
        <span class="ln"><span>Bengaluru Estates</span></span>
      </h2>
      <div class="st fadeup">
        <b>2,400+</b>
        <span>Acres Developed &amp; Curated</span>
        <button type="button" class="btn-dark" data-open-modal="visit" style="background:#FFFFFF; color:var(--ink); border-color:#FFFFFF;">Schedule Site Tour &rarr;</button>
      </div>
    </section>
  </main>

  ${getFooter('home')}
</body>
</html>`;

// =========================================================================
// 2. ABOUT.HTML — Crisp White Corporate Origin & Vision
// =========================================================================
const aboutHtml = `${getHead(
  'About Us | ASPIRE HOUSING — Built on Trust. Backed by Transparency.',
  'Learn how Aspire Housing introduces structured discipline, BMRDA/RERA sanctions, and client transparency to Bengaluru real estate.'
)}
<body>
  ${getHeader('about')}

  <main style="padding-top:96px;">
    <section class="section" style="border-bottom:1px solid var(--hairline);">
      <div class="section-container">
        <span class="section-tag">About Us</span>
        <h1 class="rv" style="font-weight:400; font-size:clamp(2.2rem, 4.5vw, 3.8rem); line-height:1.05; letter-spacing:-0.03em; max-width:900px;">
          <span class="ln"><span>Redefining Real Estate through</span></span>
          <span class="ln"><span>Clarity, Ethics &amp; Order.</span></span>
        </h1>
        <p class="section-subtitle">
          Aspire Housing started with extreme clarity of mind &mdash; to bring order to the fragmented and disorganized real estate sector through a structured, transparent, and customer-first approach.
        </p>
      </div>
    </section>

    <section class="section section--alt">
      <div class="section-container">
        <div class="bento-grid" style="align-items:center;">
          <div class="col-7">
            <h2 style="font-size:2rem; font-weight:500; margin-bottom:1.25rem;">Our Journey &amp; Strategic Alliance</h2>
            <p style="color:var(--ink-secondary); margin-bottom:1.1rem;">
              The journey commenced with a focused mission to reimagine property acquisition in Bengaluru. At Aspire Housing, our core ethics shaped a culture prioritizing uncompromised title verification and regulatory compliance.
            </p>
            <p style="color:var(--ink-secondary); margin-bottom:1.1rem;">
              The roadmap was clear: boost transparency and improve communication between landowners, investors, and homebuyers so every decision is completely informed before commitment.
            </p>
            <p style="color:var(--ink-secondary);">
              From boutique BMRDA plotted layouts like <strong>Madhura Lotus</strong> to 2,400-acre townships like <strong>KHB Surya City Phase-4</strong> and our 23-acre flagship <strong>Amritha Varshini</strong>, we deliver plots backed by real physical infrastructure.
            </p>
          </div>
          <div class="col-5">
            <div class="glass-card" style="padding:0;">
              <img src="assets/images/about-advisory.webp" alt="Aspire Housing Master Planning" style="width:100%; height:400px; object-fit:cover;"  loading="lazy" decoding="async"/>
              <div style="padding:1.25rem; border-top:1px solid var(--hairline);">
                <div style="font-weight:600; font-size:1.1rem;">Structured Real Estate Practice</div>
                <div style="font-size:13px; color:var(--acc-deep); margin-top:4px;">Direct BMRDA &bull; STRRPA &bull; BIAAPA &bull; RERA Compliance</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-container">
        <div class="bento-grid">
          <div class="col-6">
            <div class="glass-card" style="height:100%;">
              <span class="section-tag">Our Vision</span>
              <h3 style="font-size:1.75rem; font-weight:500; margin-bottom:1rem;">Sustainable Communities</h3>
              <p style="color:var(--ink-secondary);">
                Create enduring value through strategic development and building sustainable communities where transparency, ethics, and innovation lead every step of the homeownership journey.
              </p>
            </div>
          </div>
          <div class="col-6">
            <div class="glass-card" style="height:100%;">
              <span class="section-tag">Our Mission</span>
              <h3 style="font-size:1.75rem; font-weight:500; margin-bottom:1rem;">Turning Land into Legacies</h3>
              <p style="color:var(--ink-secondary); margin-bottom:1rem;">
                Transform land into thriving, green neighborhoods through legally clear Electronic A-Khata plots, timely engineering execution, and long-term appreciation.
              </p>
              <p style="font-weight:600; color:var(--acc-deep);">&ldquo;Turning &lsquo;For Sale&rsquo; signs into Home Sweet Home and Sold stories.&rdquo;</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--alt" id="values">
      <div class="section-container">
        <div class="section-header">
          <span class="section-tag">Core Value Pillars</span>
          <h2 class="section-title">The 7 Pillars of Aspire Housing</h2>
        </div>
        <div class="bento-grid">
          <div class="col-4"><div class="pillar-card"><div class="pillar-icon-box">${icons.shieldCheck}</div><h3 class="pillar-title">1. Transparency</h3><p class="pillar-desc">Open disclosure of parent deeds, approvals, and pricing with zero hidden steps.</p></div></div>
          <div class="col-4"><div class="pillar-card"><div class="pillar-icon-box">${icons.legal}</div><h3 class="pillar-title">2. Integrity</h3><p class="pillar-desc">Full statutory accountability and strict adherence to BMRDA/RERA guidelines.</p></div></div>
          <div class="col-4"><div class="pillar-card"><div class="pillar-icon-box">${icons.senior}</div><h3 class="pillar-title">3. Customer Centricity</h3><p class="pillar-desc">Guiding families toward high-conviction plotted assets suited to their goals.</p></div></div>
          <div class="col-6"><div class="pillar-card"><div class="pillar-icon-box">${icons.eco}</div><h3 class="pillar-title">4. Sustainability</h3><p class="pillar-desc">Rainwater harvesting, underground power ducts, STP plants, and thousands of avenue trees.</p></div></div>
          <div class="col-6"><div class="pillar-card"><div class="pillar-icon-box">${icons.electricity}</div><h3 class="pillar-title">5. Innovation</h3><p class="pillar-desc">Full-resolution digital layout inspection and automated WhatsApp concierge support.</p></div></div>
          <div class="col-6"><div class="pillar-card"><div class="pillar-icon-box">${icons.trophy}</div><h3 class="pillar-title">6. Quality Excellence</h3><p class="pillar-desc">Wide asphalted and concrete roads, pre-cast boundary markers, and Cauvery water lines.</p></div></div>
          <div class="col-6"><div class="pillar-card"><div class="pillar-icon-box">${icons.building}</div><h3 class="pillar-title">7. Long-Term Value</h3><p class="pillar-desc">Strategic selection near Metro lines, STRR expressways, and Aerospace IT parks.</p></div></div>
        </div>
      </div>
    </section>
  </main>

  ${getFooter()}
</body>
</html>`;

// =========================================================================
// 3. PROJECTS.HTML — Complete Segmented Directory (Completed, Ongoing, Upcoming)
// =========================================================================
const projectsHtml = `${getHead(
  'Projects | ASPIRE HOUSING — Completed, Ongoing & Upcoming Developments',
  'Explore Aspire Housing projects across Completed (Madhura Lotus, KHB Surya City Phase-4, Nandi Urban City, Habulus Tranquil), Ongoing (Amritha Varshini, AP Township), and Upcoming segments.'
)}
<body>
  ${getHeader('projects')}

  <main style="padding-top:96px;">
    <section class="section">
      <div class="section-container">
        <span class="section-tag">Projects Directory</span>
        <h1 class="rv" style="font-weight:400; font-size:clamp(2.2rem, 4.5vw, 3.8rem); line-height:1.05; letter-spacing:-0.03em; max-width:900px;">
          <span class="ln"><span>Completed, Ongoing &amp;</span></span>
          <span class="ln"><span>Upcoming Bengaluru Estates.</span></span>
        </h1>
        <p class="section-subtitle">
          Every project listed below has undergone rigorous statutory checks. Filter seamlessly by development status to explore scrolling site reels and 4K blueprints.
        </p>

        <div class="segment-tabs-bar" role="tablist">
          <button type="button" class="filter-tab-btn active" data-filter="all">All Projects (08)</button>
          <button type="button" class="filter-tab-btn" data-filter="completed">Completed Projects (04)</button>
          <button type="button" class="filter-tab-btn" data-filter="ongoing">Ongoing Projects (02)</button>
          <button type="button" class="filter-tab-btn" data-filter="upcoming">Upcoming Projects (02)</button>
        </div>

        <div class="projects-monograph-grid">
          ${getAllProjectCardsMarkup()}
        </div>
      </div>
    </section>
  </main>

  ${getFooter()}
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, 'index.html'), indexHtml, 'utf8');
fs.writeFileSync(path.join(__dirname, 'about.html'), aboutHtml, 'utf8');
fs.writeFileSync(path.join(__dirname, 'projects.html'), projectsHtml, 'utf8');

console.log('Part 1 built cleanly: Aspire Housing brand-only, logo-orange theme, Inter Tight font, kinetic animations, and Completed/Ongoing/Upcoming structure.');
