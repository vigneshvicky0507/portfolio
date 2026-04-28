// ============================================
// typed.js — Typewriter / Typed Text Effect
// ============================================

(function initTyped() {
  const el      = document.getElementById('typed');
  const strings = PORTFOLIO_DATA.typedStrings;

  let stringIndex = 0;
  let charIndex   = 0;
  let isDeleting  = false;
  let isPaused    = false;

  const TYPING_SPEED   = 80;
  const DELETING_SPEED = 40;
  const PAUSE_DURATION = 2000;

  function type() {
    if (isPaused) return;

    const current = strings[stringIndex];

    if (isDeleting) {
      el.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? DELETING_SPEED : TYPING_SPEED;

    if (!isDeleting && charIndex === current.length) {
      // Pause at end of word
      isPaused = true;
      setTimeout(() => {
        isPaused = false;
        isDeleting = true;
        type();
      }, PAUSE_DURATION);
      return;
    }

    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      stringIndex = (stringIndex + 1) % strings.length;
      delay = 300;
    }

    setTimeout(type, delay);
  }

  // Start after loader
  document.addEventListener('portfolio:ready', () => {
    setTimeout(type, 800);
  });
})();