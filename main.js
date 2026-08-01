/* ==========================================================================
   SARVESH DAPHALE PORTFOLIO JS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- THEME TOGGLE & PERSISTENCE ---
  const themeToggleBtn = document.getElementById('theme-toggle');
  const currentTheme = localStorage.getItem('portfolio-theme') || 'dark';
  
  // Apply initial theme
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('portfolio-theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }

  function updateThemeIcon(theme) {
    if (!themeToggleBtn) return;
    const icon = themeToggleBtn.querySelector('i');
    if (icon) {
      if (theme === 'dark') {
        icon.className = 'ph ph-sun theme-toggle-icon';
      } else {
        icon.className = 'ph ph-moon theme-toggle-icon';
      }
    }
  }

  // --- MOBILE MENU TOGGLE ---
  const menuBtn = document.getElementById('menu-btn');
  const navMenu = document.getElementById('nav-menu-list');
  const navbar = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuBtn && navMenu && navbar) {
    menuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      menuBtn.classList.toggle('menu-active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        menuBtn.classList.remove('menu-active');
      });
    });
  }

  // --- SCROLL PROGRESS & STICKY NAVBAR CLASS ---
  const scrollProgressBar = document.getElementById('scroll-progress');
  const darkSections = ['home', 'projects', 'certifications', 'contact'];

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    // Update progress bar
    if (scrollProgressBar) {
      scrollProgressBar.style.width = `${scrollPercent}%`;
    }

    // Sticky Navbar Class Toggle
    if (navbar) {
      if (scrollTop > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  });

  // --- SCROLL REVEAL ENTRY ANIMATIONS ---
  const revealElements = document.querySelectorAll('.scroll-reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- ACTIVE SECTION TRACKER & NAVBAR COLOR INVERTER ---
  const sections = document.querySelectorAll('section, footer');
  const activeObserverOptions = {
    threshold: 0.25,
    rootMargin: '-80px 0px -40% 0px'
  };

  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        // Update navigation active state
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });

        // Toggle 'on-dark' navbar style based on active section background
        if (navbar) {
          if (darkSections.includes(id)) {
            navbar.classList.add('on-dark');
          } else {
            navbar.classList.remove('on-dark');
          }
        }
      }
    });
  }, activeObserverOptions);

  sections.forEach(section => activeObserver.observe(section));

  // --- HAPTIC MAGNETIC BUTTON PHYSICS ---
  if (!prefersReducedMotion) {
    const magneticButtons = document.querySelectorAll('.btn-primary-gradient, .contact-item-link, .btn-scroll-top');

    magneticButtons.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
        btn.style.transition = 'transform 0.1s ease-out';

        const icon = btn.querySelector('.btn-icon-circle, .contact-icon');
        if (icon) {
          icon.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px) scale(1.05)`;
          icon.style.transition = 'transform 0.1s ease-out';
        }
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0px, 0px)';
        btn.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';

        const icon = btn.querySelector('.btn-icon-circle, .contact-icon');
        if (icon) {
          icon.style.transform = 'translate(0px, 0px) scale(1)';
          icon.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        }
      });
    });
  }

  // --- 3D INTERACTIVE CARD TILT ---
  if (!prefersReducedMotion) {
    const tiltCards = document.querySelectorAll('.bento-card, .project-card-outer, .cert-card-outer, .profile-cocurricular-card-outer');
    
    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const xc = rect.width / 2;
        const yc = rect.height / 2;
        
        const rx = -((y - yc) / yc) * 8;
        const ry = ((x - xc) / xc) * 8;
        
        card.style.setProperty('--rx', `${rx}deg`);
        card.style.setProperty('--ry', `${ry}deg`);
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  // --- CERTIFICATE LIGHTBOX MODAL ---
  const certModal = document.getElementById('cert-modal');
  const certModalImg = document.getElementById('cert-modal-img');
  const certModalClose = document.getElementById('cert-modal-close');
  const lightboxTriggers = document.querySelectorAll('.js-lightbox-trigger');

  if (certModal && certModalImg) {
    lightboxTriggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        const imgSrc = trigger.getAttribute('data-cert-src');
        if (imgSrc) {
          certModalImg.src = imgSrc;
          certModal.classList.add('open');
          certModal.setAttribute('aria-hidden', 'false');
          document.body.style.overflow = 'hidden'; 
        }
      });
    });

    const closeModal = () => {
      certModal.classList.remove('open');
      certModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = ''; 
    };

    if (certModalClose) {
      certModalClose.addEventListener('click', closeModal);
    }

    certModal.addEventListener('click', (e) => {
      if (e.target === certModal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && certModal.classList.contains('open')) {
        closeModal();
      }
    });
  }

  // --- CAROUSEL SNAP INTERACTIVES (Drag/Swipe Helper) ---
  const track = document.getElementById('projects-track');
  let isDown = false;
  let startX;
  let scrollLeft;

  if (track) {
    track.addEventListener('mousedown', (e) => {
      isDown = true;
      track.classList.add('active-drag');
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
    });

    track.addEventListener('mouseleave', () => {
      isDown = false;
      track.classList.remove('active-drag');
    });

    track.addEventListener('mouseup', () => {
      isDown = false;
      track.classList.remove('active-drag');
    });

    track.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.5; 
      track.scrollLeft = scrollLeft - walk;
    });
  }

  // --- KINETIC TEXT SCRAMBLE / DECODER ANIMATION ---
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle && !prefersReducedMotion) {
    const originalText = heroTitle.innerText.trim();
    scrambleText(heroTitle, originalText, 1400);
  }

  function scrambleText(element, finalString, duration = 1200) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$&+-*';
    const start = performance.now();
    
    function update(time) {
      const elapsed = time - start;
      const progress = Math.min(elapsed / duration, 1);
      
      const resolvedCount = Math.floor(progress * finalString.length);
      let displayString = '';
      
      for (let i = 0; i < finalString.length; i++) {
        if (i < resolvedCount) {
          displayString += finalString[i];
        } else {
          if (finalString[i] === ' ') {
            displayString += ' ';
          } else {
            displayString += chars[Math.floor(Math.random() * chars.length)];
          }
        }
      }
      element.innerText = displayString;
      
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.innerText = finalString;
      }
    }
    requestAnimationFrame(update);
  }

});
