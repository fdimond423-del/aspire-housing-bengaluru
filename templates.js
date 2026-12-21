const fs = require('fs');
const path = require('path');
const icons = require('./icons');

/**
 * Shared <head> with Inter Tight variable typeface (100..900),
 * synchronous manual scroll restoration, and clean white theme gating.
 */
function getHead(title, description) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#FFF4EE">
  <link rel="icon" href="favicon.ico" sizes="32x32">
  <link rel="icon" type="image/svg+xml" href="assets/logo-icon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="assets/images/favicon-32.png">
  <link rel="icon" type="image/png" sizes="192x192" href="assets/images/favicon-192.png">
  <link rel="apple-touch-icon" sizes="180x180" href="assets/images/apple-touch-icon.png">
  <script>
    if ('scrollRestoration' in history) { history.scrollRestoration = 'manual'; }
    (function () {
      try {
        var saved = localStorage.getItem('aspire:motion');
        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        document.documentElement.dataset.motion = saved ? saved : (reduced ? 'off' : 'on');
      } catch (e) {
        document.documentElement.dataset.motion = 'on';
      }
    })();
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@100..900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
</head>`;
}

function getHeader(activePage = 'home') {
  const isHome = (activePage === 'home');
  const isProjectsActive = ['projects', 'madhura', 'amritha', 'khb', 'nandi', 'ap', 'habulus'].includes(activePage);

  return `
  <!-- White Brand Loading Curtain (#siteLoader) + Cliff House Bar Reveal (#cells) -->
  <div class="site-loader" id="siteLoader" aria-hidden="true">
    <div class="site-loader-lockup">
      <svg class="loader-emblem" viewBox="246 104 264 246" aria-hidden="true">
        <mask id="loaderHaloMask">
          <rect x="240" y="95" width="280" height="265" fill="#ffffff"/>
          <polygon points="255.97,297.59 355.36,127.31 399.21,124.41 486.20,276.44 454.75,321.74 378.01,287.39 282.27,329.04" fill="#000000"/>
        </mask>
        <circle class="loader-sun" cx="376.56" cy="243.55" r="102.31" fill="#FD4400" mask="url(#loaderHaloMask)"/>
        <polygon class="loader-chev loader-chev--1" points="250.97,328.29 377.54,109.06 504.12,328.29 377.78,170.22" fill="#000000"/>
        <polygon class="loader-chev loader-chev--2" points="250.97,329.27 377.54,193.85 504.12,329.27 377.78,231.62" fill="#000000"/>
        <polygon class="loader-chev loader-chev--3" points="250.97,328.57 377.54,255.25 504.12,328.57 377.78,275.70" fill="#000000"/>
      </svg>
      <div class="loader-wordmark">ASPIRE</div>
      <div class="loader-submark">HOUSING</div>
      <div class="loader-bar-track"><div class="loader-bar-fill"></div></div>
    </div>
  </div>
  <canvas class="cells" id="cells" aria-hidden="true"></canvas>

  <!-- Floating Frosted-White Architectural Pill Navigation (Desktop & Adaptive Mobile) -->
  <header class="pill-nav-wrap" id="siteHeader">
    <nav class="pill-nav" aria-label="Main Navigation">
      <a href="index.html" class="pill-brand" title="Aspire Housing Home">
        <img class="pill-mark" src="assets/logo-mark.svg" alt="Aspire Housing Logo" width="26" height="24" />
        <span class="pill-brand-word">
          <span class="pill-brand-name">ASPIRE</span>
          <span class="pill-brand-sub">HOUSING</span>
        </span>
      </a>

      <div class="pill-links">
        <a href="index.html" class="pill-link ${activePage === 'home' ? 'active' : ''}">Home</a>
        <a href="about.html" class="pill-link ${activePage === 'about' ? 'active' : ''}">About Us</a>

        <div class="nav-item-dropdown">
          <a href="projects.html" class="pill-link dropdown-trigger ${isProjectsActive ? 'active' : ''}">
            <span>Projects</span>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 9l6 6 6-6"/></svg>
          </a>
          <div class="dropdown-menu" role="menu">
            <a href="projects.html" class="dropdown-item dropdown-item--lead">
              <span class="dropdown-title">All Master Developments</span>
              <span class="dropdown-sub">Completed &bull; Ongoing &bull; Upcoming Directory</span>
            </a>

            <div class="dropdown-group-label dropdown-group-label--completed">Completed Projects</div>
            <a href="madhura-lotus.html" class="dropdown-item">
              <span class="dropdown-title">Madhura Lotus</span>
              <span class="dropdown-sub">6-Acre BMRDA &bull; 90 Plots &bull; Kanakapura Rd</span>
            </a>
            <a href="khb-suryacity.html" class="dropdown-item">
              <span class="dropdown-title">KHB Surya City Phase&ndash;4</span>
              <span class="dropdown-sub">2,400-Acre Mega Township &bull; Jigani / Bannerghatta</span>
            </a>
            <a href="nandi-urban-city.html" class="dropdown-item">
              <span class="dropdown-title">Nandi Urban City</span>
              <span class="dropdown-sub">12-Acre BIAAPA Villa Plots &bull; Devanahalli</span>
            </a>
            <a href="habulus-tranquil.html" class="dropdown-item">
              <span class="dropdown-title">Habulus Tranquil</span>
              <span class="dropdown-sub">5-Acre Residences &bull; Neo Town Electronic City</span>
            </a>

            <div class="dropdown-group-label dropdown-group-label--ongoing">Ongoing Projects</div>
            <a href="amritha-varshini.html" class="dropdown-item">
              <span class="dropdown-title">Amritha Varshini (Flagship)</span>
              <span class="dropdown-sub">23-Acre BMRDA &bull; 336 Sites &bull; Attibele</span>
            </a>
            <a href="ap-township.html" class="dropdown-item">
              <span class="dropdown-title">AP Township</span>
              <span class="dropdown-sub">30-Acre BMRDA &amp; RERA &bull; Electronic City</span>
            </a>

            <div class="dropdown-group-label dropdown-group-label--upcoming">Upcoming Projects</div>
            <a href="projects.html?segment=upcoming#upcoming" class="dropdown-item">
              <span class="dropdown-title">Sarjapur STRR &amp; Aerospace Hubs</span>
              <span class="dropdown-sub">Pre-Launch Plotted Enclaves &bull; South &amp; North Bengaluru</span>
            </a>
          </div>
        </div>

        <a href="services.html" class="pill-link ${activePage === 'services' ? 'active' : ''}">Services</a>
        <a href="careers.html" class="pill-link ${activePage === 'careers' ? 'active' : ''}">Careers</a>
        <a href="contact.html" class="pill-link ${activePage === 'contact' ? 'active' : ''}">Contact Us</a>
      </div>

      <div class="pill-actions">
        <a href="tel:+919945380337" class="pill-phone-chip" title="Call +91 99453 80337">
          ${icons.phone}
          <span>99453 80337</span>
        </a>
        <button type="button" class="pill-cta" data-open-modal="visit">Get a quote</button>
        <button type="button" class="mobile-toggle" id="mobileMenuToggle" aria-label="Open Menu" aria-expanded="false">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="8" x2="20" y2="8"/><line x1="4" y1="16" x2="20" y2="16"/></svg>
        </button>
      </div>
    </nav>
  </header>

  <!-- Mobile Architectural Drawer -->
  <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
    <div class="mobile-drawer-head">
      <a href="index.html" class="mobile-drawer-brand" style="display:inline-flex; align-items:center; gap:9px;">
        <img src="assets/logo-mark.svg" alt="Aspire Housing" width="26" height="24" />
        <span class="pill-brand-word">
          <span class="pill-brand-name" style="font-size:14px;">ASPIRE</span>
          <span class="pill-brand-sub">HOUSING</span>
        </span>
      </a>
      <button type="button" id="mobileDrawerClose" class="mobile-drawer-close" aria-label="Close Menu">&times;</button>
    </div>

    <div class="mobile-drawer-nav">
      <a href="index.html" class="mobile-nav-link ${activePage === 'home' ? 'active' : ''}"><span>Home</span><span>&rarr;</span></a>
      <a href="about.html" class="mobile-nav-link ${activePage === 'about' ? 'active' : ''}"><span>About Us</span><span>&rarr;</span></a>
      <a href="projects.html" class="mobile-nav-link ${activePage === 'projects' ? 'active' : ''}"><span>Projects Directory</span><span>&rarr;</span></a>

      <div class="mobile-sub-portfolio">
        <div class="mobile-sub-heading">Completed</div>
        <a href="madhura-lotus.html">Madhura Lotus &bull; Kanakapura Rd</a>
        <a href="khb-suryacity.html">KHB Surya City Phase-4</a>
        <a href="nandi-urban-city.html">Nandi Urban City &bull; Devanahalli</a>
        <a href="habulus-tranquil.html">Habulus Tranquil &bull; Neo Town</a>

        <div class="mobile-sub-heading" style="margin-top:0.65rem;">Ongoing</div>
        <a href="amritha-varshini.html">Amritha Varshini (23 Acres BMRDA)</a>
        <a href="ap-township.html">AP Township (30 Acres RERA)</a>

        <div class="mobile-sub-heading" style="margin-top:0.65rem;">Upcoming</div>
        <a href="projects.html?segment=upcoming#upcoming">Sarjapur STRR &amp; Aerospace Enclaves</a>
      </div>

      <a href="services.html" class="mobile-nav-link ${activePage === 'services' ? 'active' : ''}"><span>Services</span><span>&rarr;</span></a>
      <a href="careers.html" class="mobile-nav-link ${activePage === 'careers' ? 'active' : ''}"><span>Careers</span><span>&rarr;</span></a>
      <a href="contact.html" class="mobile-nav-link ${activePage === 'contact' ? 'active' : ''}"><span>Contact Us</span><span>&rarr;</span></a>
    </div>

    <div class="mobile-drawer-foot">
      <a href="tel:+919945380337" class="btn-dark" style="width:100%; justify-content:center;">Call +91 99453 80337</a>
      <button type="button" class="btn-outline" data-open-modal="visit" style="width:100%; justify-content:center; margin-top:0.6rem;">Request a Quote / Site Visit</button>
    </div>
  </div>
  `;
}

function getClosingBand() {
  return `
    <div class="strip"></div>
    <section id="band" aria-label="Schedule Site Tour">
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
    </section>`;
}

function getFooter(pageType = 'inner') {
  const bandHtml = (pageType === 'home' || pageType === 'contact') ? '' : getClosingBand();
  return `${bandHtml}
  <!-- Crisp White Corporate Footer (Official Aspire Housing Logo) -->
  <footer class="site-footer">
    <div class="section-container">
      <div class="footer-top">
        <div>
          <a href="index.html" class="footer-logo-link" title="Aspire Housing Home">
            <img src="assets/logo-full.svg" alt="Aspire Housing" class="footer-logo-full" width="184" height="132" />
          </a>
          <p class="footer-manifesto">
            Built on Trust. Backed by Transparency. Delivering clear-title plotted communities, statutory approvals, and disciplined land stewardship across Bengaluru&rsquo;s fastest-growing corridors.
          </p>
          <div class="footer-cta-strip">
            <a href="tel:+919945380337" class="btn-dark" style="padding:10px 18px; font-size:0.84rem;">
              ${icons.phone}
              <span>+91 99453 80337</span>
            </a>
            <a href="https://wa.me/919945380337?text=Hi%20Aspire%20Housing,%20please%20share%20details%20for%20your%20Bengaluru%20projects." target="_blank" rel="noopener" class="btn-outline" style="padding:10px 18px; font-size:0.84rem; border-color:#1D7A4C; color:#145836;">
              ${icons.whatsapp}
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>

        <div>
          <h4 class="footer-col-title">Completed Projects</h4>
          <ul class="footer-links-list" style="margin-bottom:1.4rem;">
            <li><a href="madhura-lotus.html" class="footer-link">Madhura Lotus</a></li>
            <li><a href="khb-suryacity.html" class="footer-link">KHB Surya City Phase&ndash;4</a></li>
            <li><a href="nandi-urban-city.html" class="footer-link">Nandi Urban City</a></li>
            <li><a href="habulus-tranquil.html" class="footer-link">Habulus Tranquil</a></li>
          </ul>
          <h4 class="footer-col-title">Ongoing &amp; Upcoming</h4>
          <ul class="footer-links-list">
            <li><a href="amritha-varshini.html" class="footer-link">Amritha Varshini (Ongoing)</a></li>
            <li><a href="ap-township.html" class="footer-link">AP Township (Ongoing)</a></li>
            <li><a href="projects.html?segment=upcoming#upcoming" class="footer-link">STRR &amp; Aerospace Hubs (Upcoming)</a></li>
          </ul>
        </div>

        <div>
          <h4 class="footer-col-title">Company</h4>
          <ul class="footer-links-list">
            <li><a href="about.html" class="footer-link">About Us &amp; Ethos</a></li>
            <li><a href="projects.html" class="footer-link">All Projects Directory</a></li>
            <li><a href="services.html" class="footer-link">Strategic Services</a></li>
            <li><a href="careers.html" class="footer-link">Careers</a></li>
            <li><a href="contact.html" class="footer-link">Contact Corporate HQ</a></li>
          </ul>
        </div>

        <div>
          <h4 class="footer-col-title">Office Directory</h4>
          <address class="footer-address">
            <strong>Aspire Housing</strong><br>
            #1571, 2nd Floor, Lakshmi Arcade,<br>
            East End Main Road, Jayanagar 9th Block,<br>
            Bengaluru-560069
          </address>
          <div class="footer-direct-meta">
            <div><span>WhatsApp:</span> <a href="https://wa.me/919945380337" target="_blank" rel="noopener">+91 99453 80337</a></div>
            <div><span>Call:</span> <a href="tel:+919945380337">+91 99453 80337</a></div>
            <div><span>Email:</span> <a href="mailto:vijay.ka11@gmail.com">vijay.ka11@gmail.com</a></div>
            <div><span>Map:</span> <a href="https://maps.app.goo.gl/5tAsLD6fojQwQHV88" target="_blank" rel="noopener">Open in Google Maps &rarr;</a></div>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <div>&copy; 2026 ASPIRE HOUSING. All Rights Reserved.</div>
        <div class="footer-util-row">
          <button type="button" class="footer-motion-btn" id="motionToggleBtn" aria-pressed="true">Animations: On</button>
          <a href="contact.html" class="footer-link">RERA &amp; Sanctions</a>
          <a href="projects.html" class="footer-link">Site Map</a>
        </div>
      </div>

      <div class="footer-legal-note">
        <strong>Disclaimer:</strong> Information on this platform is indicative and subject to statutory updates. Submitting details authorizes communication via Call, SMS, Email, or WhatsApp (+91 99453 80337). Sanction records include BMRDA APA/LAO No. 142/2012-13 (Amritha Varshini), BMRDA Kaggalipura (Madhura Lotus), KHB &amp; STRRPA (Surya City Phase-4), RERA PRM/KA/RERA/1251/308/PR/220118/004642 (AP Township), and BIAAPA (Nandi Urban City).
      </div>
    </div>
  </footer>

  <!-- Floating Quick Concierge Dock -->
  <div class="concierge-dock" aria-label="Direct Contact">
    <a href="https://wa.me/919945380337?text=Hi%20Aspire%20Housing,%20I%20would%20like%20project%20details%20and%20rate%20sheets." target="_blank" rel="noopener" class="concierge-btn concierge-btn--wa" title="WhatsApp +91 99453 80337">
      ${icons.whatsapp}
      <span class="concierge-label">WhatsApp</span>
    </a>
    <a href="tel:+919945380337" class="concierge-btn concierge-btn--call" title="Call +91 99453 80337">
      ${icons.phone}
    </a>
  </div>

  <!-- Native <dialog> Quote & Site Visit Request -->
  <dialog class="studio-dialog" id="siteVisitModal" aria-labelledby="visitModalTitle">
    <div class="studio-dialog-panel">
      <button type="button" class="modal-close-btn" id="closeModalBtn" aria-label="Close">&times;</button>
      <div class="dialog-header">
        <span class="eyebrow">Direct Developer Access</span>
        <h3 id="visitModalTitle" class="dialog-title">Request a Quote &amp; Site Inspection</h3>
        <p class="dialog-subtitle">Submit your preferences below—your inquiry is forwarded automatically to our senior advisor on WhatsApp (+91 99453 80337).</p>
      </div>

      <form id="modalVisitForm">
        <div class="form-input-group">
          <label class="form-label" for="modalProjectField">Select Project Category &amp; Estate</label>
          <select id="modalProjectField" class="form-control">
            <optgroup label="Ongoing Projects">
              <option value="Amritha Varshini (Ongoing • 23-Acre BMRDA)">Amritha Varshini (Ongoing &bull; 23 Acres BMRDA &bull; Attibele)</option>
              <option value="AP Township (Ongoing • 30-Acre RERA)">AP Township (Ongoing &bull; 30 Acres BMRDA &amp; RERA &bull; E-City)</option>
            </optgroup>
            <optgroup label="Completed Projects">
              <option value="Madhura Lotus (Completed • Kanakapura Road)">Madhura Lotus (Completed &bull; 6 Acres &bull; Kanakapura Rd)</option>
              <option value="KHB Surya City Phase-4 (Completed • 2,400 Acres)">KHB Surya City Phase&ndash;4 (Completed &bull; Bannerghatta Rd)</option>
              <option value="Nandi Urban City (Completed • Devanahalli)">Nandi Urban City (Completed &bull; 12 Acres near Airport)</option>
              <option value="Habulus Tranquil (Completed • Neo Town)">Habulus Tranquil (Completed &bull; Neo Town Electronic City)</option>
            </optgroup>
            <optgroup label="Upcoming Projects">
              <option value="Aspire Palm Meadows STRR (Upcoming)">Aspire Palm Meadows &bull; Sarjapur STRR (Upcoming)</option>
              <option value="North Bengaluru Aerospace Hub (Upcoming)">North Bengaluru Aerospace Hub (Upcoming)</option>
            </optgroup>
          </select>
        </div>
        <div class="form-row-2">
          <div class="form-input-group">
            <label class="form-label" for="visitNameInput">Full Name *</label>
            <input id="visitNameInput" type="text" class="form-control" placeholder="e.g. Rajesh Kumar" required />
          </div>
          <div class="form-input-group">
            <label class="form-label" for="visitPhoneInput">Mobile (WhatsApp) *</label>
            <input id="visitPhoneInput" type="tel" class="form-control" placeholder="+91 98765 43210" required />
          </div>
        </div>
        <div class="form-input-group">
          <label class="form-label" for="visitEmailInput">Email Address *</label>
          <input id="visitEmailInput" type="email" class="form-control" placeholder="name@example.com" required />
        </div>
        <div class="form-input-group">
          <label class="form-label" for="visitNoteInput">Plot Dimensions / Visit Date</label>
          <textarea id="visitNoteInput" class="form-control" rows="2" placeholder="30x40, 30x50, 40x60 or preferred visit day..."></textarea>
        </div>
        <button type="submit" class="btn-dark" style="width:100%; justify-content:center; padding:14px;">
          <span>Send Quote Request to WhatsApp (+91 99453 80337) &rarr;</span>
        </button>
      </form>
    </div>
  </dialog>

  <!-- Native <dialog> High-Resolution Blueprint & Plan Lightbox -->
  <dialog class="studio-dialog studio-dialog--lightbox" id="planLightboxModal" aria-label="Full Resolution Plan Viewer">
    <div class="lightbox-frame">
      <div class="lightbox-topbar">
        <div id="lightboxCaption" class="lightbox-caption">Full Resolution Master Plan</div>
        <button type="button" class="modal-close-btn" id="closeLightboxBtn" aria-label="Close">&times;</button>
      </div>
      <div class="lightbox-canvas">
        <img id="lightboxImg" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="Full Resolution Architectural View" />
      </div>
    </div>
  </dialog>

  <!-- Libraries: Lenis Smooth Scroll 1.1.13 + GSAP 3.12.5 Flip & ScrollTrigger -->
  <script src="https://unpkg.com/lenis@1.1.13/dist/lenis.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/Flip.min.js"></script>
  <script src="js/main.js"></script>
  `;
}

module.exports = { getHead, getHeader, getFooter, icons };
