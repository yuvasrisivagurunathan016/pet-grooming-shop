/* ==========================================================================
   PAW & POLISH — Luxury Pet Grooming Salon (Phase 1 & Phase 2 JavaScript)
   Vanilla ES6+ (Zero external libraries)
   ========================================================================== */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  initThemeToggle();
  initNavigation();
  initHeroPetAnimation(prefersReducedMotion);
  initScrollReveal(prefersReducedMotion);
  initScrollEffects(prefersReducedMotion);
  initServicePreselect();
  initBookingForm();
});

/* --------------------------------------------------------------------------
   1. Dark & Light Theme Toggle + localStorage Persistence
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const STORAGE_KEY = 'paw-polish-theme';
  const htmlEl = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');

  if (!toggleBtn) return;

  const applyTheme = (theme) => {
    const isDark = theme === 'dark';
    htmlEl.setAttribute('data-theme', isDark ? 'dark' : 'light');
    toggleBtn.setAttribute('aria-pressed', String(isDark));
    toggleBtn.setAttribute(
      'aria-label',
      isDark ? 'Switch to light theme' : 'Switch to dark theme'
    );
  };

  let savedTheme = 'light';
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') {
      savedTheme = stored;
    }
  } catch {
    savedTheme = 'light';
  }

  applyTheme(savedTheme);

  toggleBtn.addEventListener('click', () => {
    const current = htmlEl.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  });
}

/* --------------------------------------------------------------------------
   2. Responsive Navigation, Mobile Drawer, Escape Key & Active Section Link
   -------------------------------------------------------------------------- */
function initNavigation() {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const primaryNav = document.getElementById('primary-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileCta = document.querySelector('.nav-mobile-cta a');

  const closeMenu = (restoreFocus = false) => {
    if (!hamburgerBtn || !primaryNav) return;
    hamburgerBtn.classList.remove('is-open');
    primaryNav.classList.remove('is-open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    hamburgerBtn.setAttribute('aria-label', 'Open navigation menu');
    if (restoreFocus) {
      hamburgerBtn.focus();
    }
  };

  const toggleMenu = () => {
    if (!hamburgerBtn || !primaryNav) return;
    const isOpen = primaryNav.classList.toggle('is-open');
    hamburgerBtn.classList.toggle('is-open', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    hamburgerBtn.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
  };

  if (hamburgerBtn && primaryNav) {
    hamburgerBtn.addEventListener('click', toggleMenu);

    navLinks.forEach((link) => {
      link.addEventListener('click', () => closeMenu(false));
    });

    if (mobileCta) {
      mobileCta.addEventListener('click', () => closeMenu(false));
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        closeMenu(true);
      }
    });

    document.addEventListener('click', (event) => {
      if (
        primaryNav.classList.contains('is-open') &&
        !primaryNav.contains(event.target) &&
        !hamburgerBtn.contains(event.target)
      ) {
        closeMenu(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900 && primaryNav.classList.contains('is-open')) {
        closeMenu(false);
      }
    });
  }

  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const targetHref = link.getAttribute('href');
              link.classList.toggle('active', targetHref === `#${activeId}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }
}

/* --------------------------------------------------------------------------
   3. Realistic Hero Dog & Cat Head Animation (IntersectionObserver + A11y)
   -------------------------------------------------------------------------- */
function initHeroPetAnimation(prefersReducedMotion) {
  const heroStage = document.getElementById('hero-pet-stage');
  if (!heroStage) return;

  const triggerAnimation = (isReplay = false) => {
    if (prefersReducedMotion.matches) {
      heroStage.classList.remove('is-animating');
      return;
    }
    if (isReplay) {
      heroStage.classList.remove('is-animating');
      void heroStage.offsetWidth;
    }
    heroStage.classList.add('is-animating');
  };

  if (prefersReducedMotion.matches) {
    heroStage.classList.remove('is-animating');
    return;
  }

  triggerAnimation(false);

  if ('IntersectionObserver' in window) {
    let hasLeftViewport = false;
    const heroObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (hasLeftViewport) {
              triggerAnimation(true);
              hasLeftViewport = false;
            }
          } else {
            hasLeftViewport = true;
            heroStage.classList.remove('is-animating');
          }
        });
      },
      { threshold: 0.25 }
    );

    heroObserver.observe(heroStage);
  }

  prefersReducedMotion.addEventListener('change', () => {
    if (prefersReducedMotion.matches) {
      heroStage.classList.remove('is-animating');
    } else {
      triggerAnimation(true);
    }
  });
}

/* --------------------------------------------------------------------------
   4. IntersectionObserver Scroll Reveals
   -------------------------------------------------------------------------- */
function initScrollReveal(prefersReducedMotion) {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const revealVisibleNow = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    revealEls.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh + 40) {
          el.classList.add('is-visible');
          revealObserver.unobserve(el);
        }
      }
    });
  };

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.02, rootMargin: '0px 0px 40px 0px' }
  );

  revealEls.forEach((el) => revealObserver.observe(el));
  window.addEventListener('scroll', revealVisibleNow, { passive: true });
  window.addEventListener('resize', revealVisibleNow, { passive: true });
  revealVisibleNow();
}

/* --------------------------------------------------------------------------
   4. Sticky Header Shadow & Back-to-Top Button
   -------------------------------------------------------------------------- */
function initScrollEffects(prefersReducedMotion) {
  const header = document.getElementById('site-header');
  const backToTopBtn = document.getElementById('back-to-top');

  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle('is-scrolled', y > 24);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-visible', y > 420);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion.matches ? 'auto' : 'smooth'
      });
    });
  }
}

/* --------------------------------------------------------------------------
   5. Pre-select Grooming Service from Service & Pricing CTAs
   -------------------------------------------------------------------------- */
function initServicePreselect() {
  const serviceTriggers = document.querySelectorAll('[data-service-select]');
  const serviceSelect = document.getElementById('grooming-service');

  if (!serviceTriggers.length || !serviceSelect) return;

  serviceTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const selectedValue = trigger.getAttribute('data-service-select');
      if (selectedValue) {
        serviceSelect.value = selectedValue;
        serviceSelect.dispatchEvent(new Event('change'));
      }
    });
  });
}

/* --------------------------------------------------------------------------
   6. Simplified Appointment Booking Validation & Confirmation
   -------------------------------------------------------------------------- */
function initBookingForm() {
  const form = document.getElementById('booking-form');
  if (!form) return;

  const dateInput = document.getElementById('appointment-date');
  const successBox = document.getElementById('form-success');
  const successSummary = document.getElementById('form-success-summary');

  const getLocalTodayISO = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  if (dateInput) {
    dateInput.setAttribute('min', getLocalTodayISO());
  }

  const fields = {
    ownerName: {
      input: document.getElementById('owner-name'),
      error: document.getElementById('error-owner-name'),
      validate: (val) =>
        val.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).'
    },
    phoneNumber: {
      input: document.getElementById('phone-number'),
      error: document.getElementById('error-phone-number'),
      validate: (val) => {
        const digits = val.replace(/\D/g, '');
        if (!val.trim()) return 'Please enter your phone number.';
        if (!/^[+\d\s().-]+$/.test(val) || digits.length < 7 || digits.length > 15) {
          return 'Please enter a valid phone number (7 to 15 digits).';
        }
        return '';
      }
    },
    petType: {
      input: document.getElementById('pet-type'),
      error: document.getElementById('error-pet-type'),
      validate: (val) => (val ? '' : 'Please select Dog or Cat.')
    },
    petName: {
      input: document.getElementById('pet-name'),
      error: document.getElementById('error-pet-name'),
      validate: (val) => (val.trim().length >= 1 ? '' : "Please enter your pet's name.")
    },
    groomingService: {
      input: document.getElementById('grooming-service'),
      error: document.getElementById('error-grooming-service'),
      validate: (val) => (val ? '' : 'Please choose a grooming service.')
    },
    appointmentDate: {
      input: document.getElementById('appointment-date'),
      error: document.getElementById('error-appointment-date'),
      validate: (val) => {
        if (!val) return 'Please choose an appointment date.';
        if (val < getLocalTodayISO()) {
          return 'Please select today or a future date.';
        }
        return '';
      }
    },
    timeSlot: {
      input: document.getElementById('time-slot'),
      error: document.getElementById('error-time-slot'),
      validate: (val) => (val ? '' : 'Please choose a preferred time slot.')
    }
  };

  const validateSingleField = (field) => {
    if (!field || !field.input || !field.error) return true;
    const message = field.validate(field.input.value);
    field.error.textContent = message;
    if (message) {
      field.input.setAttribute('aria-invalid', 'true');
      field.input.setAttribute('aria-describedby', field.error.id);
      return false;
    }
    field.input.removeAttribute('aria-invalid');
    field.input.removeAttribute('aria-describedby');
    return true;
  };

  Object.values(fields).forEach((field) => {
    if (!field.input) return;
    const evt = field.input.tagName === 'SELECT' || field.input.type === 'date' ? 'change' : 'input';
    field.input.addEventListener(evt, () => validateSingleField(field));
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (successBox) successBox.hidden = true;

    let firstInvalidInput = null;
    let allValid = true;

    Object.values(fields).forEach((field) => {
      const valid = validateSingleField(field);
      if (!valid) {
        allValid = false;
        if (!firstInvalidInput) {
          firstInvalidInput = field.input;
        }
      }
    });

    if (!allValid) {
      if (firstInvalidInput) firstInvalidInput.focus();
      return;
    }

    const ownerName = fields.ownerName.input.value.trim();
    const petName = fields.petName.input.value.trim();
    const petType = fields.petType.input.value;
    const service = fields.groomingService.input.value;
    const date = fields.appointmentDate.input.value;
    const timeSlot = fields.timeSlot.input.value;

    if (successBox && successSummary) {
      successSummary.textContent = `Thank you, ${ownerName}! Your ${service} appointment request for ${petName} (${petType}) on ${date} at ${timeSlot} has been received.`;
      successBox.hidden = false;
      successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    form.reset();
    if (dateInput) dateInput.setAttribute('min', getLocalTodayISO());
  });
}
