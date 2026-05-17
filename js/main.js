/* ===================================================
   SNAP GROWTH MARKETING — main.js
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- PRELOADER ---- */
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader.classList.add('fade-out');
    setTimeout(() => preloader.remove(), 600);
  }, 1900);

  /* ---- NAVBAR SCROLL ---- */
  const navbar = document.getElementById('navbar');
  const stickyCta = document.getElementById('sticky-cta');
  const stickyClose = document.getElementById('sticky-close');
  let stickyDismissed = false;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    if (!stickyDismissed && window.scrollY > 600) {
      stickyCta.classList.remove('hidden');
    }
  });

  stickyClose?.addEventListener('click', () => {
    stickyCta.classList.add('hidden');
    stickyDismissed = true;
  });

  /* ---- HAMBURGER MENU ---- */
  // Handled entirely by components.js to avoid double-toggle conflict.

  /* ---- SCROLL REVEAL ---- */
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, delay);
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => revealObs.observe(el));

  /* ---- COUNTER ANIMATION ---- */
  const counters = document.querySelectorAll('.metric-number');
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = Math.floor(current);
        }, 16);
        counterObs.unobserve(el);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach(c => counterObs.observe(c));

  /* ---- SERVICES TABS ---- */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabGrids = document.querySelectorAll('.services-grid');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabGrids.forEach(g => g.classList.remove('active'));
      btn.classList.add('active');
      const tab = document.getElementById('tab-' + btn.dataset.tab);
      if (tab) {
        tab.classList.add('active');
        // Re-trigger reveal for newly visible cards
        tab.querySelectorAll('.reveal-up').forEach((el, i) => {
          el.classList.remove('revealed');
          setTimeout(() => el.classList.add('revealed'), i * 80);
        });
      }
    });
  });

  /* ---- PORTFOLIO FILTER ---- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      portfolioCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* ---- TESTIMONIALS CAROUSEL ---- */
  const track = document.getElementById('testimonials-track');
  const dotsContainer = document.getElementById('testi-dots');
  const cards = track?.querySelectorAll('.testi-card');
  let currentIdx = 0;
  let autoTimer;

  if (track && cards && cards.length) {
    // Build dots
    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.dot');

    function goTo(idx) {
      currentIdx = idx;
      const cardWidth = cards[0].offsetWidth + 24; // gap
      track.style.transform = `translateX(-${cardWidth * idx}px)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    }

    function next() {
      goTo((currentIdx + 1) % cards.length);
    }
    function prev() {
      goTo((currentIdx - 1 + cards.length) % cards.length);
    }

    document.getElementById('testi-next')?.addEventListener('click', () => { next(); resetAuto(); });
    document.getElementById('testi-prev')?.addEventListener('click', () => { prev(); resetAuto(); });

    function startAuto() { autoTimer = setInterval(next, 4500); }
    function resetAuto() { clearInterval(autoTimer); startAuto(); }
    startAuto();

    // Touch swipe
    let startX = 0;
    track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
      resetAuto();
    });
  }

  /* ---- PROCESS TIMELINE ANIMATION ---- */
  const timelineSteps = document.querySelectorAll('.process-step');
  const stepObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelector('.step-card').style.opacity = '1';
        entry.target.querySelector('.step-card').style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.3 });
  timelineSteps.forEach(step => {
    const card = step.querySelector('.step-card');
    if (card) {
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px)';
      card.style.transition = 'all 0.6s ease';
    }
    stepObs.observe(step);
  });

  /* ---- CONTACT FORM ---- */
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('[type="submit"]');
    btn.textContent = 'Sending...';
    btn.disabled = true;
    setTimeout(() => {
      contactForm.classList.add('hidden');
      formSuccess.classList.remove('hidden');
    }, 1500);
  });

  /* ---- LEAD POPUP ---- */
  const popup = document.getElementById('lead-popup');
  const popupClose = document.getElementById('popup-close');
  const popupOverlay = document.getElementById('popup-overlay');
  const popupForm = document.getElementById('popup-form');
  let popupShown = sessionStorage.getItem('snap_popup_shown');

  function openPopup() {
    if (!popupShown) {
      popup?.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      sessionStorage.setItem('snap_popup_shown', '1');
      popupShown = '1';
    }
  }

  function closePopup() {
    popup?.classList.add('hidden');
    document.body.style.overflow = '';
  }

  // Show after 10 seconds
  setTimeout(openPopup, 10000);

  // Exit intent
  document.addEventListener('mouseleave', (e) => {
    if (e.clientY < 20) openPopup();
  });

  popupClose?.addEventListener('click', closePopup);
  popupOverlay?.addEventListener('click', closePopup);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closePopup(); });

  popupForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = popupForm.querySelector('[type="submit"]');
    btn.innerHTML = '<i class="fas fa-check"></i> Audit Request Sent!';
    btn.style.background = 'linear-gradient(135deg, #10b981, #06b6d4)';
    btn.disabled = true;
    setTimeout(closePopup, 2000);
  });

  /* ---- SMOOTH ACTIVE NAV LINK ---- */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  const activeObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute('href') === '#' + entry.target.id
            ? '#f8fafc' : '';
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => activeObs.observe(s));

  /* ---- STICKY CTA SMOOTH SHOW ---- */
  stickyCta?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      stickyCta.classList.add('hidden');
      stickyDismissed = true;
    });
  });

  /* ---- HERO TYPING EFFECT ---- */
  const heroSub = document.querySelector('.hero-sub');
  if (heroSub) {
    const texts = [
      'Websites, Marketing & Automation — all under one roof.',
      'From strategy to execution, we grow brands that matter.',
      'Data-driven. Conversion-focused. Built to scale.'
    ];
    let tIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let line2 = heroSub.querySelector('br') ? '' : '';

    function typeText() {
      const current = texts[tIdx];
      if (!isDeleting) {
        charIdx++;
      } else {
        charIdx--;
      }
      heroSub.childNodes[0].textContent = current.substring(0, charIdx);

      if (!isDeleting && charIdx === current.length) {
        setTimeout(() => { isDeleting = true; }, 2200);
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        tIdx = (tIdx + 1) % texts.length;
      }
      setTimeout(typeText, isDeleting ? 40 : 65);
    }

    if (heroSub.childNodes.length > 0) {
      setTimeout(typeText, 2500);
    }
  }

  /* ---- SCROLL TO TOP ON LOGO CLICK ---- */
  document.querySelector('.nav-logo')?.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

});
