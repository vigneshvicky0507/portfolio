// ============================================
// loader.js — Cinematic Boot Screen
// ============================================

(function initLoader() {
  const loader = document.getElementById('loader');

  // Hide loader after animation completes (~2.8s)
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = 'auto';
    // Trigger entrance animations
    document.dispatchEvent(new CustomEvent('portfolio:ready'));
  }, 2900);

  // Lock scroll during load
  document.body.style.overflow = 'hidden';
})();