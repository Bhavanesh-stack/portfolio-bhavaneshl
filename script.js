/* ================================================================
   BHAVANESH L — PORTFOLIO SCRIPTS
   Features: theme, sticky nav, mobile menu, scroll-reveal,
             active links, parallax, chip animations, contact form,
             back-to-top.
   ================================================================ */

'use strict';

/* ── DOM references ──────────────────────────────────────── */
const html         = document.documentElement;
const themeToggle  = document.getElementById('themeToggle');
const navEl        = document.getElementById('nav');
const navToggle    = document.getElementById('navToggle');
const navMobile    = document.getElementById('navMobile');
const backToTop    = document.getElementById('backToTop');
const contactForm  = document.getElementById('contactForm');
const formSubmit   = document.getElementById('formSubmit');
const formStatus   = document.getElementById('formStatus');

/* ════════════════════════════════════════════
   THEME
════════════════════════════════════════════ */
themeToggle?.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('bl-theme', next);
});

/* ════════════════════════════════════════════
   STICKY NAV
════════════════════════════════════════════ */
function updateNav() {
  navEl?.classList.toggle('stuck', window.scrollY > 55);
}
window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

/* ════════════════════════════════════════════
   MOBILE MENU
════════════════════════════════════════════ */
function closeMobileMenu() {
  navToggle?.setAttribute('aria-expanded', 'false');
  navToggle?.classList.remove('open');
  navMobile?.setAttribute('hidden', '');
}

navToggle?.addEventListener('click', () => {
  const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!isOpen));
  navToggle.classList.toggle('open', !isOpen);
  if (isOpen) {
    navMobile?.setAttribute('hidden', '');
  } else {
    navMobile?.removeAttribute('hidden');
  }
});

navMobile?.querySelectorAll('.nav-mobile-link').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

/* ════════════════════════════════════════════
   SMOOTH SCROLL
════════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      closeMobileMenu();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ════════════════════════════════════════════
   ACTIVE NAV LINK
════════════════════════════════════════════ */
const sections  = [...document.querySelectorAll('section[id]')];
const navLinks  = [...document.querySelectorAll('.nav-link[href^="#"]')];

const sectionObs = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(l => {
          l.classList.toggle('active', l.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  { rootMargin: '-38% 0px -55% 0px' }
);
sections.forEach(s => sectionObs.observe(s));

/* ════════════════════════════════════════════
   SCROLL REVEAL
════════════════════════════════════════════ */
const revealEls = document.querySelectorAll('.reveal');

const revealObs = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  },
  { rootMargin: '0px 0px -55px 0px', threshold: 0.08 }
);
revealEls.forEach(el => revealObs.observe(el));

/* ════════════════════════════════════════════
   CHIP ENTRANCE ANIMATIONS
════════════════════════════════════════════ */
const skillGroups = document.querySelectorAll('.skill-group');

// Mark chips for animation before they appear
skillGroups.forEach(group => {
  group.querySelectorAll('.chip').forEach(chip => {
    chip.classList.remove('chip-in'); // ensure initial state
  });
});

const chipObs = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const chips = entry.target.querySelectorAll('.chip');
        chips.forEach((chip, i) => {
          chip.style.transitionDelay = `${i * 45}ms`;
          // Force reflow to restart transition
          void chip.offsetWidth;
          chip.classList.add('chip-in');
        });
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.22 }
);
skillGroups.forEach(g => chipObs.observe(g));

/* ════════════════════════════════════════════
   SKILL BAR ANIMATIONS (.ap-bar-fill)
════════════════════════════════════════════ */
// Set CSS custom property for each bar from data-width attr
document.querySelectorAll('.ap-bar-fill').forEach(bar => {
  const w = bar.getAttribute('data-width') || '0';
  bar.style.setProperty('--bar-target', w + '%');
});

const barObs = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Stagger each bar by its index within the parent list
        const allBars = entry.target.closest('.ap-skills-list')?.querySelectorAll('.ap-bar-fill') || [];
        allBars.forEach((b, i) => {
          setTimeout(() => b.classList.add('bar-animated'), i * 60);
        });
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);
// Observe the first bar in each skills list to trigger the group
document.querySelectorAll('.ap-skills-list .ap-bar-fill:first-child, .ap-bar-fill').forEach(b => barObs.observe(b));



/* ════════════════════════════════════════════
   HERO PARALLAX — MOUSE MOVE (mesh blobs)
════════════════════════════════════════════ */
const meshBlobs   = document.querySelectorAll('.mesh-blob');
const heroSection = document.querySelector('.hero');
let   rafPending  = false;

if (heroSection && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  document.addEventListener('mousemove', e => {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      const cx = e.clientX / window.innerWidth  - 0.5;
      const cy = e.clientY / window.innerHeight - 0.5;
      meshBlobs.forEach((blob, i) => {
        const f = (i + 1) * 0.32;
        blob.style.transform = `translate(${cx * f * 30}px, ${cy * f * 22}px)`;
      });
      rafPending = false;
    });
  });
}

/* ════════════════════════════════════════════
   HERO PARALLAX — SCROLL (orbital deco)
════════════════════════════════════════════ */
const heroDeco = document.querySelector('.hero-deco');

if (heroDeco && heroSection && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    const h  = heroSection.offsetHeight;
    if (sy < h) {
      const p = sy / h;
      heroDeco.style.transform =
        `translateY(calc(-50% + ${p * 55}px)) rotate(${p * 5}deg)`;
    }
  }, { passive: true });
}

/* ════════════════════════════════════════════
   BACK TO TOP
════════════════════════════════════════════ */
window.addEventListener('scroll', () => {
  backToTop?.classList.toggle('visible', window.scrollY > 550);
}, { passive: true });

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ════════════════════════════════════════════
   CONTACT FORM (demo — no backend)
════════════════════════════════════════════ */
contactForm?.addEventListener('submit', e => {
  e.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }

  formSubmit.disabled  = true;
  formSubmit.textContent = 'Sending\u2026';
  if (formStatus) formStatus.textContent = '';

  // Simulate async send (swap this for fetch() with your backend/service)
  setTimeout(() => {
    if (formStatus) {
      formStatus.textContent = '\u2713 Message received. I\u2019ll get back to you soon!';
    }
    formSubmit.textContent = 'Send Message \u2192';
    formSubmit.disabled    = false;
    contactForm.reset();

    // Clear status after 5 s
    setTimeout(() => {
      if (formStatus) formStatus.textContent = '';
    }, 5000);
  }, 1400);
});

/* ════════════════════════════════════════════
   PROJECT CARD — subtle entrance stagger
   (cards use .reveal class, but we also add
    staggered delay based on their column position)
════════════════════════════════════════════ */
document.querySelectorAll('.project-card').forEach((card, i) => {
  // stagger by index mod 3 (columns)
  const col = i % 3;
  const existingDelay = parseFloat(getComputedStyle(card).transitionDelay) || 0;
  card.style.transitionDelay = `${existingDelay + col * 0.08}s`;
});
