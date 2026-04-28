// ============================================
// main.js — App Entry Point & Misc Interactions
// ============================================

(function initApp() {

  // ── Contact form submit ────────────────────────────────────────────
  window.handleSubmit = function () {
    const inputs = document.querySelectorAll('#contact-form .form-input');
    let valid = true;

    inputs.forEach(input => {
      if (!input.value.trim()) {
        input.style.borderColor = 'var(--clr-danger)';
        input.style.boxShadow   = '0 0 10px rgba(255,68,68,0.3)';
        valid = false;

        setTimeout(() => {
          input.style.borderColor = '';
          input.style.boxShadow   = '';
        }, 2000);
      }
    });

    if (!valid) return;

    const btn = document.querySelector('#contact-form .btn');
    const originalText = btn.querySelector('span').textContent;

    btn.querySelector('span').textContent = 'SENDING...';
    btn.style.pointerEvents = 'none';

    setTimeout(() => {
      btn.querySelector('span').textContent = 'MESSAGE_SENT! ✓';
      btn.style.borderColor = 'var(--clr-primary)';
      btn.style.color = 'var(--clr-primary)';
      btn.style.boxShadow = 'var(--glow-primary)';
      inputs.forEach(i => i.value = '');

      setTimeout(() => {
        btn.querySelector('span').textContent = originalText;
        btn.style.pointerEvents = '';
        btn.style.borderColor = '';
        btn.style.color = '';
        btn.style.boxShadow = '';
      }, 3000);
    }, 1500);
  };

  // ── Keyboard navigation ────────────────────────────────────────────
  document.addEventListener('keydown', (e) => {
    const sections = ['hero', 'about', 'skills', 'projects', 'contact'];
    const active   = sections.findIndex(id => {
      const el = document.getElementById(id);
      return el && el.getBoundingClientRect().top > -100 && el.getBoundingClientRect().top < window.innerHeight / 2;
    });

    if (e.key === 'ArrowDown' && active < sections.length - 1) {
      document.getElementById(sections[active + 1])?.scrollIntoView({ behavior: 'smooth' });
    }
    if (e.key === 'ArrowUp' && active > 0) {
      document.getElementById(sections[active - 1])?.scrollIntoView({ behavior: 'smooth' });
    }
  });

  // ── Easter egg — Konami code ────────────────────────────────────────
  const konami = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let konamiIdx = 0;

  document.addEventListener('keydown', (e) => {
    if (e.key === konami[konamiIdx]) {
      konamiIdx++;
      if (konamiIdx === konami.length) {
        document.body.style.filter = 'hue-rotate(180deg)';
        setTimeout(() => document.body.style.filter = '', 2000);
        konamiIdx = 0;
      }
    } else {
      konamiIdx = 0;
    }
  });

  // ── Page title cycling ─────────────────────────────────────────────
  let hidden = false;
  document.addEventListener('visibilitychange', () => {
    document.title = document.hidden
      ? '👋 Come back, Vignesh misses you!'
      : 'Vignesh — Frontend Developer';
  });

  console.log(`
  ██╗   ██╗██╗ ██████╗ ███╗   ██╗███████╗███████╗██╗  ██╗
  ██║   ██║██║██╔════╝ ████╗  ██║██╔════╝██╔════╝██║  ██║
  ██║   ██║██║██║  ███╗██╔██╗ ██║█████╗  ███████╗███████║
  ╚██╗ ██╔╝██║██║   ██║██║╚██╗██║██╔══╝  ╚════██║██╔══██║
   ╚████╔╝ ██║╚██████╔╝██║ ╚████║███████╗███████║██║  ██║
    ╚═══╝  ╚═╝ ╚═════╝ ╚═╝  ╚═══╝╚══════╝╚══════╝╚═╝  ╚═╝

  👋 Hey, you found the DevTools!
  📧 vignesh@devmail.io
  🐙 github.com/vignesh-dev

  Built with ❤️ and way too much coffee ☕
  `);

})();