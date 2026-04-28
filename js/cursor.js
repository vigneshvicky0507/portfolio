// ============================================
// cursor.js — Custom Cyberpunk Cursor
// ============================================

(function initCursor() {
  const cursor      = document.getElementById('cursor');
  const cursorTrail = document.getElementById('cursor-trail');

  let mouseX = 0, mouseY = 0;
  let trailX = 0, trailY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  // Smooth trailing cursor
  function animateTrail() {
    trailX += (mouseX - trailX) * 0.12;
    trailY += (mouseY - trailY) * 0.12;
    cursorTrail.style.left = trailX + 'px';
    cursorTrail.style.top  = trailY + 'px';
    requestAnimationFrame(animateTrail);
  }
  animateTrail();

  // Scale on interactive elements
  const interactables = 'a, button, .skill-card, .project-card, input, textarea';

  document.addEventListener('mouseover', (e) => {
    if (e.target.matches(interactables) || e.target.closest(interactables)) {
      cursor.style.transform = 'translate(-50%, -50%) scale(2)';
      cursorTrail.style.transform = 'translate(-50%, -50%) scale(1.4)';
      cursorTrail.style.borderColor = 'rgba(0, 255, 170, 0.8)';
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.matches(interactables) || e.target.closest(interactables)) {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      cursorTrail.style.transform = 'translate(-50%, -50%) scale(1)';
      cursorTrail.style.borderColor = 'rgba(0, 255, 170, 0.4)';
    }
  });

  // Click effect
  document.addEventListener('mousedown', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(0.7)';
  });
  document.addEventListener('mouseup', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
  });
})();