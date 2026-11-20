/* ============================================================
   MUNYAI KHUTHADZO — MAIN INTERACTIVE SCRIPT
   Professional Drawer Reader & Clean SVG UI
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initDrawer();
  initCounters();
  initMobileNav();
  initCodeCopy();
  checkInitialHash();
});

/* ── SLIDE-OVER DRAWER CONTROLLER ────────────────────────── */
function initDrawer() {
  const backdrop = document.getElementById('drawerBackdrop');
  const drawer = document.getElementById('caseStudyDrawer');
  const closeBtn = document.getElementById('drawerCloseBtn');

  if (!drawer || !backdrop) return;

  // Open drawer triggers
  document.querySelectorAll('[data-open-drawer]').forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      const projectId = button.getAttribute('data-open-drawer');
      openCaseStudyDrawer(projectId);
    });
  });

  // Close drawer events
  if (closeBtn) {
    closeBtn.addEventListener('click', closeCaseStudyDrawer);
  }
  backdrop.addEventListener('click', closeCaseStudyDrawer);

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('active')) {
      closeCaseStudyDrawer();
    }
  });
}

function openCaseStudyDrawer(projectId) {
  const project = PROJECTS_DATA[projectId];
  if (!project) return;

  const backdrop = document.getElementById('drawerBackdrop');
  const drawer = document.getElementById('caseStudyDrawer');
  const drawerBody = document.getElementById('drawerDynamicContent');
  const drawerTag = document.getElementById('drawerCategoryTag');
  const expandBtn = document.getElementById('drawerExpandPageBtn');

  // Update header badges & dedicated page link
  if (drawerTag) drawerTag.textContent = project.category;
  if (expandBtn) expandBtn.setAttribute('href', project.dedicatedPageUrl);

  // Build the rich story layout
  let statsHtml = project.stats.map(s => `
    <div class="story-stat-card">
      <div class="story-stat-num">${s.value}</div>
      <div class="story-stat-label">${s.label}</div>
    </div>
  `).join('');

  let tagsHtml = project.tags.map(t => `<span class="tag-pill">${t}</span>`).join('');

  const docSvg = `<svg class="deliverable-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>`;
  const arrowSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`;

  let deliverablesHtml = project.deliverables.map(d => `
    <a href="${d.url}" target="_blank" class="deliverable-link-card">
      <div class="deliverable-left">
        ${docSvg}
        <span>${d.title}</span>
      </div>
      <div class="deliverable-action">
        <span>View</span>
        ${arrowSvg}
      </div>
    </a>
  `).join('');

  drawerBody.innerHTML = `
    <div class="story-header">
      <span class="card-category-badge ${project.badgeClass}">${project.tag}</span>
      <h2>${project.title}</h2>
      <div class="card-tags">${tagsHtml}</div>
      <div class="story-stats-grid">${statsHtml}</div>
    </div>

    <!-- Section 1: Context & What it's about -->
    <div class="story-section">
      <h3 class="story-section-title">
        <span class="step-badge">01</span> Project Context &amp; Objective
      </h3>
      <p class="story-text">${project.about}</p>
    </div>

    <!-- Section 2: What I Did -->
    <div class="story-section">
      <h3 class="story-section-title">
        <span class="step-badge">02</span> Audit Scope &amp; Discoveries
      </h3>
      <p class="story-text" style="white-space: pre-line;">${project.whatIDid}</p>
    </div>

    <!-- Section 3: How I Did It & The Technical Engine -->
    <div class="story-section">
      <h3 class="story-section-title">
        <span class="step-badge">03</span> Technical Workflow &amp; SQL Pipeline
      </h3>
      <p class="story-text" style="white-space: pre-line;">${project.howIDidIt}</p>
      
      <div class="code-block-wrapper">
        <div class="code-block-header">
          <span class="code-lang-badge">MYSQL PIPELINE</span>
          <button class="code-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.code-block-wrapper').querySelector('code').innerText); this.innerText='Copied!'; setTimeout(()=>this.innerText='Copy SQL', 2000)">Copy SQL</button>
        </div>
        <pre class="code-block-content"><code>${escapeHtml(project.sqlSnippet)}</code></pre>
      </div>
    </div>

    <!-- Section 4: Why It Is Important & Business Value -->
    <div class="story-section">
      <h3 class="story-section-title">
        <span class="step-badge">04</span> Business Impact &amp; Measured Results
      </h3>
      <p class="story-text" style="white-space: pre-line;">${project.whyItMatters}</p>
    </div>

    <!-- Section 5: Documents & Code Access -->
    <div class="story-section">
      <h3 class="story-section-title">
        <span class="step-badge">05</span> Project Deliverables &amp; Artifacts
      </h3>
      <div style="margin-top: 14px;">${deliverablesHtml}</div>
    </div>

    <!-- Drawer Footer CTA -->
    <div class="story-download-box">
      <div class="download-info">
        <h4>Need data-driven SEO audits?</h4>
        <p>I combine automated SQL pipelines with technical search diagnostics to deliver measurable results.</p>
      </div>
      <div class="download-buttons">
        <a href="#contact" onclick="closeCaseStudyDrawer()" class="btn btn-primary btn-sm">Get in Touch</a>
      </div>
    </div>
  `;

  // Display drawer
  backdrop.classList.add('active');
  drawer.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Update URL hash without jumping page
  history.pushState(null, null, `#${projectId}`);
}

function closeCaseStudyDrawer() {
  const backdrop = document.getElementById('drawerBackdrop');
  const drawer = document.getElementById('caseStudyDrawer');

  if (backdrop) backdrop.classList.remove('active');
  if (drawer) drawer.classList.remove('active');
  document.body.style.overflow = '';

  // Clean URL hash
  if (window.location.hash.startsWith('#mtg-') || window.location.hash.startsWith('#sql-') || window.location.hash.startsWith('#gsc-') || window.location.hash.startsWith('#cwv-')) {
    history.pushState(null, null, window.location.pathname);
  }
}

// Check if user loaded page with a direct hash
function checkInitialHash() {
  const hash = window.location.hash.replace('#', '');
  if (PROJECTS_DATA[hash]) {
    openCaseStudyDrawer(hash);
  }
}

/* ── ANIMATED STAT COUNTERS ──────────────────────────────── */
function initCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.getAttribute('data-target'));
        const suffix = el.getAttribute('data-suffix') || '';
        
        animateCount(el, target, suffix);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.4 });

  statNumbers.forEach(el => observer.observe(el));
}

function animateCount(el, target, suffix) {
  let start = 0;
  const duration = 1400;
  const frameRate = 16;
  const totalFrames = Math.round(duration / frameRate);
  const increment = target / totalFrames;
  let currentFrame = 0;

  const timer = setInterval(() => {
    currentFrame++;
    start += increment;

    if (currentFrame >= totalFrames) {
      el.textContent = (target % 1 === 0 ? target : target.toFixed(1)) + suffix;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start) + suffix;
    }
  }, frameRate);
}

/* ── MOBILE NAV TOGGLE ───────────────────────────────────── */
function initMobileNav() {
  const toggle = document.querySelector('.mobile-nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', !isExpanded);
    navLinks.style.display = isExpanded ? 'none' : 'flex';

    if (!isExpanded) {
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '70px';
      navLinks.style.left = '0';
      navLinks.style.right = '0';
      navLinks.style.background = '#0B1120';
      navLinks.style.padding = '24px 32px';
      navLinks.style.gap = '20px';
      navLinks.style.boxShadow = '0 10px 30px rgba(0,0,0,0.6)';
      navLinks.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
    }
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        navLinks.style.display = 'none';
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
}

/* ── CODE COPY UTILITY ───────────────────────────────────── */
function initCodeCopy() {
  document.querySelectorAll('.code-copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.closest('.code-block-wrapper, .hero-code-card').querySelector('code, .code-card-body').innerText;
      navigator.clipboard.writeText(code);
      const originalText = btn.innerText;
      btn.innerText = 'Copied!';
      setTimeout(() => { btn.innerText = originalText; }, 2000);
    });
  });
}

function escapeHtml(string) {
  const entityMap = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  };
  return String(string).replace(/[&<>"']/g, s => entityMap[s]);
}
