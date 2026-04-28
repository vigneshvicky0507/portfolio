// ============================================
// animations.js — Scroll-driven & Intersection Animations
// ============================================

(function initAnimations() {

  // ── Navbar scroll effect ───────────────────────────────────────────
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    highlightActiveSection();
  });

  function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY  = window.scrollY + 120;

    sections.forEach(sec => {
      const top    = sec.offsetTop;
      const height = sec.offsetHeight;
      const id     = sec.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  }

  // ── Counter animation ──────────────────────────────────────────────
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const step     = target / (duration / 16);
    let current    = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current) + (el.dataset.suffix || '');
    }, 16);
  }

  // ── Skill bar animation ────────────────────────────────────────────
  function animateBars() {
    document.querySelectorAll('.bar-fill').forEach(bar => {
      bar.style.width = bar.dataset.pct + '%';
    });
  }

  // ── Intersection Observer for reveal effects ───────────────────────
  const observerOpts = { threshold: 0.15 };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const el = entry.target;

      // Add visible class
      el.classList.add('visible');

      // Counter
      if (el.classList.contains('stat-num')) animateCounter(el);

      // Skill bars section
      if (el.id === 'skills') animateBars();

      revealObserver.unobserve(el);
    });
  }, observerOpts);

  // Observe all stat counters and sections
  document.querySelectorAll('.stat-num, section').forEach(el => {
    revealObserver.observe(el);
  });

  // ── Card stagger reveal ────────────────────────────────────────────
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const cards = entry.target.querySelectorAll('.skill-card, .project-card');
      cards.forEach((card, i) => {
        card.style.animationDelay = `${i * 0.07}s`;
        card.classList.add('fade-up');
      });
      cardObserver.unobserve(entry.target);
    });
  }, { threshold: 0.05 });

  document.querySelectorAll('.skills-grid, .projects-grid').forEach(el => {
    cardObserver.observe(el);
  });

  // ── Smooth scroll for nav links ────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

})();