/**
 * SNAP Growth Marketing — components.js
 * Injects shared nav + footer into every page.
 * All links use trailing-slash clean URLs (/about/, /services/, …),
 * rewritten to .html by .htaccess in production.
 */
(function () {

  /* ── Shared constants ─────────────────────────────── */
  const LOGO_URL = 'https://snapgrowthmarketing.com/images/uploads/snap-growth-marketing-logo-png.webp';

  // Official social handles for SNAP Growth Marketing
  const SOCIAL = {
    facebook:  'https://www.facebook.com/snapgrowthmarketing',
    instagram: 'https://www.instagram.com/subash_seo/',
    linkedin:  'https://www.linkedin.com/in/snapgrowthmarketing/',
    twitter:   'https://x.com/snapgrowth1'
  };

  /* ── NAV HTML (desktop horizontal bar) ──────────────
     The mobile drawer lives SEPARATELY and is injected
     at document.body level — see MOBILE_DRAWER_HTML below. */
  const NAV_HTML = `
<nav class="nav-container">
  <a href="/" class="nav-logo" aria-label="SNAP Growth Marketing — Home">
    <img src="${LOGO_URL}"
         alt="SNAP Growth Marketing"
         class="nav-logo-img"
         width="220" height="60"
         decoding="async" fetchpriority="high" />
  </a>

  <ul class="nav-links" id="nav-links">
    <li><a href="/"              data-page="">Home</a></li>
    <li><a href="/about/"        data-page="about">About</a></li>

    <li class="nav-dropdown">
      <a href="/services/" class="dropdown-toggle" data-page="services">
        Services <i class="fas fa-chevron-down dd-arrow"></i>
      </a>
      <div class="dropdown-menu">
        <div class="dropdown-grid">
          <div class="dropdown-col">
            <span class="dropdown-heading"><i class="fas fa-code"></i> Development</span>
            <a href="/service-web-design/"><i class="fas fa-paint-brush"></i> Web Design &amp; Redesign</a>
            <a href="/service-web-development/"><i class="fas fa-laptop-code"></i> Web Development</a>
            <a href="/service-ecommerce/"><i class="fas fa-shopping-bag"></i> Ecommerce Development</a>
            <a href="/service-cms/"><i class="fas fa-th-large"></i> CMS Development</a>
            <a href="/service-web-apps/"><i class="fas fa-layer-group"></i> Web Applications</a>
          </div>
          <div class="dropdown-col">
            <span class="dropdown-heading"><i class="fas fa-chart-bar"></i> Marketing</span>
            <a href="/service-seo/"><i class="fas fa-search"></i> SEO Optimization</a>
            <a href="/service-social-media/"><i class="fas fa-share-alt"></i> Social Media Marketing</a>
            <a href="/service-lead-generation/"><i class="fas fa-funnel-dollar"></i> Lead Generation</a>
          </div>
          <div class="dropdown-col">
            <span class="dropdown-heading"><i class="fas fa-layer-group"></i> More Services</span>
            <a href="/service-branding/"><i class="fas fa-fingerprint"></i> Brand Identity</a>
            <a href="/service-logo-design/"><i class="fas fa-vector-square"></i> Logo Design</a>
            <a href="/service-mobile-app/"><i class="fas fa-mobile-alt"></i> Mobile App Dev</a>
            <a href="/service-web-hosting/"><i class="fas fa-cloud"></i> Web Hosting</a>
            <a href="/service-maintenance/"><i class="fas fa-tools"></i> Maintenance</a>
          </div>
        </div>
      </div>
    </li>

    <li><a href="/portfolio/"  data-page="portfolio">Portfolio</a></li>
    <li><a href="/blog/"       data-page="blog">Blog</a></li>
    <li><a href="/contact/"    data-page="contact">Contact</a></li>
  </ul>

  <div class="nav-actions">
    <a href="tel:+917397393219" class="nav-phone">
      <i class="fas fa-phone"></i> +91 73973 93219
    </a>
    <a href="/contact/" class="btn-nav" id="nav-cta-btn">Free Consultation</a>
    <button class="hamburger" id="hamburger" type="button"
      aria-label="Open menu" aria-expanded="false" aria-controls="mobile-drawer">
      <span></span>
      <span></span>
      <span></span>
    </button>
  </div>
</nav>`;

  /* ── MOBILE DRAWER HTML ─────────────────────────────
     Injected at the END of document.body so it is NOT
     trapped by any ancestor's backdrop-filter / transform
     / will-change, which would otherwise clip or relocate
     a position:fixed descendant. */
  const MOBILE_DRAWER_HTML = `
<div class="nav-backdrop" id="nav-backdrop" aria-hidden="true"></div>
<aside class="mobile-drawer" id="mobile-drawer" aria-label="Mobile navigation" aria-hidden="true">
  <div class="mobile-drawer-header">
    <a href="/" class="mobile-drawer-logo" aria-label="SNAP Growth Marketing — Home">
      <img src="${LOGO_URL}" alt="SNAP Growth Marketing" width="180" height="50" decoding="async" />
    </a>
    <button class="mobile-drawer-close" id="mobile-close" type="button" aria-label="Close menu">
      <i class="fas fa-times" aria-hidden="true"></i>
    </button>
  </div>

  <nav class="mobile-drawer-nav" aria-label="Primary">
    <ul class="mobile-drawer-links">
      <li><a href="/"          data-page="">Home</a></li>
      <li><a href="/about/"    data-page="about">About</a></li>
      <li class="mobile-submenu">
        <button class="mobile-submenu-toggle" type="button" aria-expanded="false">
          <span>Services</span>
          <i class="fas fa-chevron-down" aria-hidden="true"></i>
        </button>
        <ul class="mobile-submenu-list">
          <li><a href="/services/">All Services</a></li>
          <li><a href="/service-web-design/">Web Design &amp; Redesign</a></li>
          <li><a href="/service-web-development/">Web Development</a></li>
          <li><a href="/service-ecommerce/">Ecommerce Development</a></li>
          <li><a href="/service-cms/">CMS Development</a></li>
          <li><a href="/service-web-apps/">Web Applications</a></li>
          <li><a href="/service-seo/">SEO Optimization</a></li>
          <li><a href="/service-social-media/">Social Media Marketing</a></li>
          <li><a href="/service-lead-generation/">Lead Generation</a></li>
          <li><a href="/service-branding/">Brand Identity</a></li>
          <li><a href="/service-logo-design/">Logo Design</a></li>
          <li><a href="/service-mobile-app/">Mobile App Dev</a></li>
          <li><a href="/service-web-hosting/">Web Hosting</a></li>
          <li><a href="/service-maintenance/">Maintenance</a></li>
        </ul>
      </li>
      <li><a href="/portfolio/" data-page="portfolio">Portfolio</a></li>
      <li><a href="/blog/"      data-page="blog">Blog</a></li>
      <li><a href="/contact/"   data-page="contact">Contact</a></li>
    </ul>
  </nav>

  <a href="/contact/" class="mobile-drawer-cta">
    <i class="fas fa-calendar-check" aria-hidden="true"></i> Free Consultation
  </a>

  <div class="mobile-drawer-contact">
    <a href="tel:+917397393219"><i class="fas fa-phone" aria-hidden="true"></i> +91 73973 93219</a>
    <a href="https://wa.me/917397393219" target="_blank" rel="noopener"><i class="fab fa-whatsapp" aria-hidden="true"></i> WhatsApp</a>
  </div>
</aside>`;

  /* ── FOOTER HTML ──────────────────────────────────── */
  const FOOTER_HTML = `
<div class="container">
  <div class="footer-grid">
    <div class="footer-brand">
      <a href="/" class="nav-logo" aria-label="SNAP Growth Marketing — Home">
        <img src="${LOGO_URL}"
             alt="SNAP Growth Marketing"
             class="footer-logo-img"
             width="260" height="72"
             loading="lazy" decoding="async" />
      </a>
      <p>Growth-Focused Web &amp; Digital Solutions. We help businesses scale online with strategy, design, and technology.</p>
      <div class="footer-social">
        <a href="${SOCIAL.facebook}"  target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
        <a href="${SOCIAL.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
        <a href="${SOCIAL.linkedin}"  target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
        <a href="${SOCIAL.twitter}"   target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)"><i class="fab fa-x-twitter"></i></a>
      </div>
    </div>
    <div class="footer-col">
      <h4>Services</h4>
      <ul>
        <li><a href="/service-web-design/">Web Design &amp; Redesign</a></li>
        <li><a href="/service-web-development/">Web Development</a></li>
        <li><a href="/service-seo/">SEO Optimization</a></li>
        <li><a href="/service-social-media/">Social Media Marketing</a></li>
        <li><a href="/service-ecommerce/">Ecommerce Development</a></li>
        <li><a href="/service-mobile-app/">Mobile App Development</a></li>
        <li><a href="/service-web-hosting/">Web Hosting</a></li>
        <li><a href="/service-branding/">Branding &amp; Logo</a></li>
        <li><a href="/service-maintenance/">Website Maintenance</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Quick Links</h4>
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/about/">About Us</a></li>
        <li><a href="/services/">All Services</a></li>
        <li><a href="/portfolio/">Portfolio</a></li>
        <li><a href="/blog/">Blog &amp; Insights</a></li>
        <li><a href="/contact/">Contact Us</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Contact Info</h4>
      <ul class="footer-contact">
        <li><i class="fas fa-phone"></i><a href="tel:+917397393219">+91 73973 93219</a></li>
        <li><i class="fab fa-whatsapp"></i><a href="https://wa.me/917397393219" target="_blank" rel="noopener">+91 73973 93219</a></li>
        <li><i class="fas fa-envelope"></i><a href="mailto:subash@snapgrowthmarketing.com">subash@snapgrowthmarketing.com</a></li>
        <li><i class="fas fa-map-marker-alt"></i><span>Kattankolathur, Chennai - 603 203</span></li>
        <li><i class="fas fa-clock"></i><span>Mon–Sat: 9AM – 7PM IST</span></li>
      </ul>
      <a href="https://wa.me/917397393219" target="_blank" rel="noopener" class="wa-btn-footer">
        <i class="fab fa-whatsapp"></i> Chat on WhatsApp
      </a>
    </div>
  </div>
  <div class="footer-bottom">
    <p>&copy; 2026 SNAP Growth Marketing. All rights reserved.</p>
    <div class="footer-bottom-links">
      <a href="/privacy-policy/">Privacy Policy</a>
      <a href="/terms-of-service/">Terms of Service</a>
      <a href="/sitemap.xml">Sitemap</a>
    </div>
  </div>
</div>`;

  /* ── STICKY CTA HTML ──────────────────────────────── */
  /* Sticky CTA bar removed by request — keep empty so the existing
     #sticky-cta placeholder in every HTML page renders nothing. */
  const STICKY_HTML = ``;

  /* ── INJECT ───────────────────────────────────────── */
  const headerInject = document.getElementById('header-inject');
  if (headerInject) headerInject.innerHTML = NAV_HTML;

  const footerInject = document.getElementById('footer-inject');
  if (footerInject) footerInject.innerHTML = FOOTER_HTML;

  const stickyInject = document.getElementById('sticky-cta');
  if (stickyInject && !stickyInject.children.length) stickyInject.innerHTML = STICKY_HTML;

  /* Inject the mobile drawer + backdrop at the END of <body>.
     This is critical: it escapes any ancestor that creates a
     containing-block for position:fixed descendants (backdrop-filter,
     transform, will-change, filter, perspective, etc.). Without this
     step, scrolling past ~80px (which toggles `#navbar.scrolled`
     adding `backdrop-filter: blur(20px)`) traps the drawer inside
     the navbar strip and the list items render outside the clip. */
  function injectMobileDrawer() {
    if (!document.getElementById('mobile-drawer')) {
      document.body.insertAdjacentHTML('beforeend', MOBILE_DRAWER_HTML);
    }
  }
  if (document.body) {
    injectMobileDrawer();
  } else {
    document.addEventListener('DOMContentLoaded', injectMobileDrawer);
  }

  /* ── ACTIVE NAV LINK — works with trailing-slash URLs ─ */
  // /about/ → slug = "about"  |  / → slug = ""
  const slug = window.location.pathname.replace(/\/$/, '').split('/').pop().replace('.html', '');

  document.querySelectorAll('[data-page]').forEach(link => {
    if (link.getAttribute('data-page') === slug) link.classList.add('nav-active');
  });
  if (slug.startsWith('service-')) {
    document.querySelectorAll('[data-page="services"]').forEach(el => el.classList.add('nav-active'));
  }

  /* ── HAMBURGER / SLIDE-IN MOBILE DRAWER ──
     The drawer lives at body-root (see injectMobileDrawer above) and
     is toggled by the `open` class. A sibling #nav-backdrop sits at a
     lower z-index and dismisses on click. CSS in mobile.css does the
     right: -100% → right: 0 slide. */
  function bindMobileNav() {
    const hamburger   = document.getElementById('hamburger');
    const mobileClose = document.getElementById('mobile-close');
    const drawer      = document.getElementById('mobile-drawer');
    const backdrop    = document.getElementById('nav-backdrop');
    const MOBILE_BP   = 1024;

    if (!hamburger || !drawer) {
      console.warn('[nav] hamburger or #mobile-drawer missing — mobile menu disabled.',
        { hamburger: !!hamburger, drawer: !!drawer });
      return;
    }

    const isOpen = () => drawer.classList.contains('open');

    function openMenu() {
      hamburger.classList.add('open');
      drawer.classList.add('open');
      backdrop?.classList.add('show');
      hamburger.setAttribute('aria-expanded', 'true');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.classList.add('menu-open');
    }
    function closeMenu() {
      hamburger.classList.remove('open');
      drawer.classList.remove('open');
      backdrop?.classList.remove('show');
      hamburger.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('menu-open');
      // Collapse any open submenus so the drawer starts clean next time
      drawer.querySelectorAll('.mobile-submenu.open').forEach(s => s.classList.remove('open'));
      drawer.querySelectorAll('.mobile-submenu-toggle[aria-expanded="true"]')
            .forEach(b => b.setAttribute('aria-expanded', 'false'));
      document.querySelectorAll('.nav-dropdown.open').forEach(d => d.classList.remove('open'));
    }

    hamburger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      isOpen() ? closeMenu() : openMenu();
    });

    mobileClose?.addEventListener('click', closeMenu);
    backdrop?.addEventListener('click', closeMenu);

    // Submenu (Services) accordion inside the drawer
    drawer.querySelectorAll('.mobile-submenu-toggle').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const parent = btn.closest('.mobile-submenu');
        const willOpen = !parent.classList.contains('open');
        parent.classList.toggle('open', willOpen);
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    });

    // Tapping any real link closes the drawer; submenu toggle buttons
    // handled above and explicitly excluded.
    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen()) closeMenu();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= MOBILE_BP && isOpen()) closeMenu();
    });
  }

  // Markup was injected synchronously above — bind immediately.
  // Guard with a DOMContentLoaded fallback in case this file is ever
  // loaded before the <header> target exists (e.g. in the document <head>).
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindMobileNav);
  } else {
    bindMobileNav();
  }

  /* ── DROPDOWN ─────────────────────────────────────── */
  document.querySelectorAll('.nav-dropdown').forEach(d => {
    let timer;
    d.addEventListener('mouseenter', () => { clearTimeout(timer); d.classList.add('open'); });
    d.addEventListener('mouseleave', () => { timer = setTimeout(() => d.classList.remove('open'), 200); });
    d.querySelector('.dropdown-toggle')?.addEventListener('click', (e) => {
      if (window.innerWidth < 1024) {
        e.preventDefault();
        d.classList.toggle('open');
      }
    });
  });

  /* ── STICKY CTA BAR (DISABLED) ────────────────────
     Keep it permanently hidden and fully removed from the DOM flow
     so it can never reappear on scroll. */
  const stickyCta = document.getElementById('sticky-cta');
  if (stickyCta) {
    stickyCta.classList.add('hidden');
    stickyCta.style.display = 'none';
    stickyCta.innerHTML = '';
  }

  /* Preserve the navbar "scrolled" state toggle, since other styles depend on it. */
  window.addEventListener('scroll', () => {
    document.getElementById('navbar')?.classList.toggle('scrolled', window.scrollY > 80);
  });

})();
