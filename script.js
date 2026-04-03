/* ============================================================
   SCRIPT.JS — Léo Antoine | Site Web Agency
   ============================================================ */

/* ===== NAV: Scroll behaviour ===== */
const nav = document.getElementById('nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
  lastScroll = y;
}, { passive: true });

/* ===== MOBILE MENU ===== */
const burger   = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
  const isOpen = burger.classList.toggle('open');
  navLinks.classList.toggle('open', isOpen);
  nav.classList.toggle('nav--open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    navLinks.classList.remove('open');
    nav.classList.remove('nav--open');
    document.body.style.overflow = '';
  });
});

/* ===== SCROLL REVEAL ===== */
const revealEls = document.querySelectorAll('.reveal');

const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    // Stagger siblings within the same parent
    const siblings = Array.from(entry.target.parentElement.children)
      .filter(el => el.classList.contains('reveal'));
    const idx = siblings.indexOf(entry.target);

    setTimeout(() => {
      entry.target.classList.add('visible');
    }, idx * 110);

    revealObs.unobserve(entry.target);
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObs.observe(el));

/* ===== COUNTER ANIMATION ===== */
const counters = document.querySelectorAll('.counter');

const countObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el     = entry.target;
    const target = parseInt(el.dataset.target, 10);
    const dur    = 1800;
    const fps    = 60;
    const steps  = dur / (1000 / fps);
    const inc    = target / steps;
    let   curr   = 0;

    const tick = () => {
      curr += inc;
      if (curr >= target) {
        el.textContent = target;
        return;
      }
      el.textContent = Math.floor(curr);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    countObs.unobserve(el);
  });
}, { threshold: 0.6 });

counters.forEach(el => countObs.observe(el));

/* ===== PORTFOLIO FILTER ===== */
const pfFilters = document.querySelectorAll('.pf-filter');
const pfItems   = document.querySelectorAll('.pf-item');

pfFilters.forEach(btn => {
  btn.addEventListener('click', () => {
    pfFilters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    let delay = 0;

    pfItems.forEach(item => {
      const match = filter === 'all' || item.dataset.cat === filter;

      if (match) {
        item.classList.remove('hidden');
        item.classList.remove('visible');
        setTimeout(() => item.classList.add('visible'), delay);
        delay += 80;
      } else {
        item.classList.add('hidden');
        item.classList.remove('visible');
      }
    });
  });
});

/* ===== SMOOTH SCROLL (override for nav offset) ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const href   = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    const offset = nav.offsetHeight + 24;
    const top    = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ===== CONTACT FORM ===== */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      // Simple inline validation shake
      [name, email, message].forEach((val, i) => {
        if (!val) {
          const ids = ['name', 'email', 'message'];
          const el  = document.getElementById(ids[i]);
          el.style.borderColor = 'var(--red)';
          el.style.boxShadow   = '0 0 0 3px rgba(229,9,20,.2)';
        }
      });
      return;
    }

    const submitBtn = contactForm.querySelector('[type="submit"]');
    submitBtn.textContent = 'Envoi en cours…';
    submitBtn.disabled    = true;

    // Simulate async submission
    setTimeout(() => {
      contactForm.style.display  = 'none';
      formSuccess.classList.add('show');
    }, 1400);
  });

  // Remove error state on input
  contactForm.querySelectorAll('input, textarea').forEach(el => {
    el.addEventListener('input', () => {
      el.style.borderColor = '';
      el.style.boxShadow   = '';
    });
  });
}

/* ===== HERO PARALLAX (subtle mouse movement) ===== */
const heroGlow = document.querySelector('.hero__glow');
const heroSect = document.querySelector('.hero');

if (heroGlow && heroSect) {
  heroSect.addEventListener('mousemove', e => {
    const { left, top, width, height } = heroSect.getBoundingClientRect();
    const x = (e.clientX - left) / width  - 0.5;
    const y = (e.clientY - top)  / height - 0.5;
    heroGlow.style.transform = `translate(${x * 40}px, ${y * 40}px)`;
  });
  heroSect.addEventListener('mouseleave', () => {
    heroGlow.style.transform = '';
  });
}

/* ===== ACTIVE NAV LINK on scroll ===== */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav__links a[href^="#"]');

const sectionObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.classList.toggle(
          'active-section',
          a.getAttribute('href') === `#${entry.target.id}`
        );
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObs.observe(s));
