/* ==========================================================================
   Path Academy — Shared Interactivity Script
   Mobile nav drawer, sticky header, filters, FAQ, lightbox & validated forms
   ========================================================================== */

(function () {
  'use strict';

  // Sticky Header Shadow
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener(
      'scroll',
      () => {
        header.classList.toggle('scrolled', window.scrollY > 16);
      },
      { passive: true }
    );
  }

  // Mobile Drawer Menu
  const navToggle = document.querySelector('[data-nav-open]');
  const mobileNav = document.querySelector('[data-mobile-nav]');
  const navClose = document.querySelector('[data-nav-close]');

  function openMobileNav() {
    if (!mobileNav) return;
    mobileNav.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    if (!mobileNav) return;
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (navToggle) navToggle.addEventListener('click', openMobileNav);
  if (navClose) navClose.addEventListener('click', closeMobileNav);
  if (mobileNav) {
    mobileNav.addEventListener('click', (e) => {
      if (e.target === mobileNav) closeMobileNav();
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileNav);
    });
  }

  // ESC closes mobile drawer or lightbox
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileNav();
      closeLightbox();
    }
  });

  // Auto-close mobile drawer when resizing up to desktop
  window.addEventListener(
    'resize',
    () => {
      if (window.innerWidth > 920) closeMobileNav();
    },
    { passive: true }
  );

  // Filter Pills (Courses / Testimonials / Gallery)
  document.querySelectorAll('[data-filter-group]').forEach((group) => {
    const targetSelector = group.getAttribute('data-filter-group');
    const items = document.querySelectorAll(targetSelector);
    const pills = group.querySelectorAll('[data-filter]');

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const value = pill.getAttribute('data-filter');
        pills.forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');

        items.forEach((item) => {
          const categories = (item.getAttribute('data-category') || '').split(/\s+/);
          const show = value === 'all' || categories.includes(value);
          item.style.display = show ? '' : 'none';
        });
      });
    });
  });

  // FAQ Accordion
  document.querySelectorAll('.faq-item').forEach((item) => {
    const btn = item.querySelector('.faq-q');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach((other) => {
        if (other !== item) {
          other.classList.remove('open');
          const ob = other.querySelector('.faq-q');
          if (ob) ob.setAttribute('aria-expanded', 'false');
        }
      });
      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  // Gallery Lightbox
  const lightbox = document.querySelector('[data-lightbox]');
  const lightboxImg = lightbox ? lightbox.querySelector('img') : null;
  const lightboxTitle = lightbox ? lightbox.querySelector('[data-lightbox-title]') : null;
  const lightboxDesc = lightbox ? lightbox.querySelector('[data-lightbox-desc]') : null;
  const lightboxClose = lightbox ? lightbox.querySelector('[data-lightbox-close]') : null;

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox-item]').forEach((card) => {
    card.addEventListener('click', () => {
      if (!lightbox || !lightboxImg) return;
      const img = card.querySelector('img');
      const title = card.getAttribute('data-title') || '';
      const desc = card.getAttribute('data-desc') || '';
      lightboxImg.src = img ? img.src : '';
      lightboxImg.alt = img ? img.alt : title;
      if (lightboxTitle) lightboxTitle.textContent = title;
      if (lightboxDesc) lightboxDesc.textContent = desc;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Client-Side Form Validation & Instant Confirmation
  document.querySelectorAll('form[data-academy-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const feedback = form.querySelector('.form-feedback');
      const nameInput = form.querySelector('[name="studentName"]');
      const phoneInput = form.querySelector('[name="phone"]');
      const classInput = form.querySelector('[name="course"]');

      const name = nameInput ? nameInput.value.trim() : '';
      const phone = phoneInput ? phoneInput.value.replace(/\D/g, '') : '';
      const course = classInput ? classInput.value.trim() : '';

      const showFeedback = (type, message) => {
        if (!feedback) return;
        feedback.className = 'form-feedback show ' + type;
        feedback.textContent = message;
      };

      if (name.length < 2) {
        showFeedback('error', 'Please enter the student name (at least 2 characters).');
        if (nameInput) nameInput.focus();
        return;
      }

      if (phone.length < 8) {
        showFeedback('error', 'Please enter a valid contact phone number (at least 8 digits).');
        if (phoneInput) phoneInput.focus();
        return;
      }

      if (classInput && classInput.required && !course) {
        showFeedback('error', 'Please select a class or course.');
        classInput.focus();
        return;
      }

      const formType = form.getAttribute('data-academy-form') || 'inquiry';
      const referenceId = 'PA-' + Math.floor(1000 + Math.random() * 9000);

      let message =
        'Thank you, ' +
        name +
        '! Your request (Ref: ' +
        referenceId +
        ') has been noted. Our team will contact you shortly on ' +
        phoneInput.value.trim() +
        '. Call/WhatsApp us anytime at +91 83075 31236 or +91 70154 40021.';

      if (formType === 'admission') {
        message =
          'Admission inquiry received for ' +
          name +
          ' (Ref: ' +
          referenceId +
          ')' +
          (course ? ' — ' + course : '') +
          '. Our admissions desk will confirm your demo class slot via call/WhatsApp. Helpline: +91 83075 31236 / +91 70154 40021.';
      } else if (formType === 'demo') {
        message =
          'Free Demo Class requested for ' +
          name +
          ' (Ref: ' +
          referenceId +
          ')' +
          (course ? ' in ' + course : '') +
          '. We will reach out shortly to schedule your batch. Call/WhatsApp: +91 83075 31236 / +91 70154 40021.';
      }

      showFeedback('success', message);
      form.reset();
    });
  });

  // Dynamic copyright year
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
})();
