// ============================================
// render.js — Dynamic DOM Rendering from Data
// ============================================

(function initRender() {

  // ── Render skill cards ─────────────────────────────────────────────
  function renderSkills() {
    const grid = document.getElementById('skills-grid');
    if (!grid) return;

    grid.innerHTML = PORTFOLIO_DATA.skills.map(skill => `
      <div class="skill-card">
        <div class="skill-icon">${skill.icon}</div>
        <div class="skill-name">${skill.name}</div>
        <div class="skill-level">${skill.level}</div>
      </div>
    `).join('');
  }

  // ── Render proficiency bars ────────────────────────────────────────
  function renderBars() {
    const list = document.getElementById('bar-list');
    if (!list) return;

    list.innerHTML = PORTFOLIO_DATA.proficiency.map(item => `
      <div class="skill-bar-item">
        <div class="bar-header">
          <span class="bar-name">${item.name}</span>
          <span class="bar-pct">${item.pct}%</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" data-pct="${item.pct}"></div>
        </div>
      </div>
    `).join('');
  }

  // ── Render project cards ───────────────────────────────────────────
  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    grid.innerHTML = PORTFOLIO_DATA.projects.map((proj, i) => `
      <div class="project-card">
        <div class="project-num">project_${String(i + 1).padStart(2, '0')}</div>
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-desc">${proj.desc}</p>
        <div class="project-tags">
          ${proj.tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        <div class="project-links">
          <a href="${proj.github}" class="project-link">🐙 GitHub</a>
          <a href="${proj.live}"   class="project-link">🚀 Live Demo</a>
        </div>
      </div>
    `).join('');
  }

  // ── Animate code window ────────────────────────────────────────────
  function renderCodeWindow() {
    const display = document.getElementById('code-display');
    if (!display) return;

    const lines = PORTFOLIO_DATA.codeSnippet;
    let i = 0;

    function addLine() {
      if (i >= lines.length) return;
      const p = document.createElement('p');
      p.innerHTML = lines[i];
      display.appendChild(p);
      i++;
      setTimeout(addLine, 120);
    }

    document.addEventListener('portfolio:ready', () => {
      setTimeout(addLine, 500);
    });
  }

  // ── Run all renderers ──────────────────────────────────────────────
  renderSkills();
  renderBars();
  renderProjects();
  renderCodeWindow();

})();