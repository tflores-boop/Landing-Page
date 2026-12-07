document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Open navigation menu' : 'Close navigation menu'
      );
      mobileNav.hidden = isOpen;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');
        mobileNav.hidden = true;
      });
    });
  }

  const carouselSection = document.getElementById('gallery');
  const track = document.getElementById('carousel-track');
  const viewport = document.getElementById('carousel-viewport');
  const slides = Array.from(document.querySelectorAll('.carousel-slide'));
  const dots = Array.from(document.querySelectorAll('.carousel-dot'));
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const counterEl = document.getElementById('slide-counter');
  const titleEl = document.getElementById('slide-title');
  const locationEl = document.getElementById('slide-location');
  const captionEl = document.getElementById('slide-caption');

  let activeIndex = 0;
  let touchStartX = null;

  function showSlide(nextIndex) {
    if (!track || slides.length === 0) return;

    activeIndex = ((nextIndex % slides.length) + slides.length) % slides.length;
    track.style.transform = `translateX(-${activeIndex * 100}%)`;

    slides.forEach((slide, index) => {
      slide.setAttribute('aria-hidden', index === activeIndex ? 'false' : 'true');
    });

    dots.forEach((dot, index) => {
      const isActive = index === activeIndex;
      dot.classList.toggle('is-active', isActive);
      dot.setAttribute('aria-selected', String(isActive));
    });

    const current = slides[activeIndex];
    if (counterEl) counterEl.textContent = `${activeIndex + 1} of ${slides.length}`;
    if (titleEl) titleEl.textContent = current.getAttribute('data-title') || '';
    if (locationEl) locationEl.textContent = current.getAttribute('data-location') || '';
    if (captionEl) captionEl.textContent = current.getAttribute('data-caption') || '';
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => showSlide(activeIndex - 1));
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => showSlide(activeIndex + 1));
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const index = Number(dot.getAttribute('data-index'));
      if (!Number.isNaN(index)) {
        showSlide(index);
      }
    });
  });

  if (carouselSection) {
    carouselSection.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        showSlide(activeIndex + 1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showSlide(activeIndex - 1);
      }
    });
  }

  if (viewport) {
    viewport.addEventListener(
      'touchstart',
      (event) => {
        touchStartX = event.touches[0].clientX;
      },
      { passive: true }
    );

    viewport.addEventListener(
      'touchend',
      (event) => {
        if (touchStartX === null) return;
        const deltaX = event.changedTouches[0].clientX - touchStartX;
        if (Math.abs(deltaX) > 40) {
          showSlide(deltaX < 0 ? activeIndex + 1 : activeIndex - 1);
        }
        touchStartX = null;
      },
      { passive: true }
    );
  }


  document.querySelectorAll('img[data-fallback]').forEach((img) => {
    img.addEventListener('error', () => {
      const fallback = document.createElement('div');
      fallback.className = 'image-fallback';
      fallback.setAttribute('role', 'img');
      fallback.setAttribute('aria-label', img.getAttribute('alt') || 'Image unavailable');
      fallback.textContent = img.getAttribute('data-fallback') || 'Image';
      img.replaceWith(fallback);
    });
  });


  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');
  const formError = document.getElementById('form-error');
  const contactSuccess = document.getElementById('contact-success');
  const successGreeting = document.getElementById('success-greeting');
  const successDetail = document.getElementById('success-detail');
  const resetFormBtn = document.getElementById('reset-form-btn');

  if (
    contactForm &&
    nameInput instanceof HTMLInputElement &&
    emailInput instanceof HTMLInputElement &&
    messageInput instanceof HTMLTextAreaElement &&
    formError &&
    contactSuccess
  ) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (name.length < 2) {
        formError.textContent = 'Please enter your name.';
        formError.hidden = false;
        nameInput.focus();
        return;
      }

      if (!emailPattern.test(email)) {
        formError.textContent = 'Please enter a valid email address.';
        formError.hidden = false;
        emailInput.focus();
        return;
      }

      formError.hidden = true;
      contactForm.hidden = true;
      contactSuccess.hidden = false;

      if (successGreeting) {
        successGreeting.textContent = `Thank you, ${name}.`;
      }
      if (successDetail) {
        successDetail.textContent = `We received your note and will reply to ${email} soon.`;
      }
    });

    if (resetFormBtn) {
      resetFormBtn.addEventListener('click', () => {
        nameInput.value = '';
        emailInput.value = '';
        messageInput.value = '';
        formError.hidden = true;
        contactSuccess.hidden = true;
        contactForm.hidden = false;
      });
    }
  }
});
