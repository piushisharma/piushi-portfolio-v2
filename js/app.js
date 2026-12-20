import { PROJECTS, OPEN_SOURCE_PRS } from '../data/projects.js';
import { PROJECT_ILLUSTRATIONS } from './illustrations.js';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

/* -------------------------------------------------------------------------
   Toast Notification
   ------------------------------------------------------------------------- */
const toastEl = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('is-visible');
  }, 2600);
}

/* -------------------------------------------------------------------------
   Header Scroll State, Scroll Spy & Back to Top
   ------------------------------------------------------------------------- */
const header = document.getElementById('site-header');
const backToTopBtn = document.getElementById('back-to-top');
const navLinks = Array.from(document.querySelectorAll('.nav-links .nav-link'));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

function handleScroll() {
  const y = window.scrollY;
  header?.classList.toggle('scrolled', y > 18);
  backToTopBtn?.classList.toggle('is-visible', y > 520);

  let currentId = '';
  for (const section of sections) {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 160 && rect.bottom > 160) {
      currentId = section.id;
      break;
    }
  }
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

backToTopBtn?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
});

/* -------------------------------------------------------------------------
   Mobile Navigation Menu
   ------------------------------------------------------------------------- */
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

function setMobileMenuOpen(isOpen) {
  menuBtn?.classList.toggle('is-open', isOpen);
  menuBtn?.setAttribute('aria-expanded', String(isOpen));
  mobileMenu?.classList.toggle('is-open', isOpen);
  mobileMenu?.setAttribute('aria-hidden', String(!isOpen));
}

menuBtn?.addEventListener('click', () => {
  const currentlyOpen = menuBtn.getAttribute('aria-expanded') === 'true';
  setMobileMenuOpen(!currentlyOpen);
});

mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMobileMenuOpen(false));
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    setMobileMenuOpen(false);
    closeModal();
  }
});

/* -------------------------------------------------------------------------
   Render Projects Gallery
   ------------------------------------------------------------------------- */
const projectsGrid = document.getElementById('projects-grid');

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderProjects() {
  if (!projectsGrid) return;

  const cardsHtml = PROJECTS.map((project, index) => {
    const isFeatured = index === 0;
    const illustration = PROJECT_ILLUSTRATIONS[project.illustration] || PROJECT_ILLUSTRATIONS.placeholder;
    const techHtml = project.tech
      .map((item) => `<span class="tech-chip">${escapeHtml(item)}</span>`)
      .join('');

    const attributionHtml = project.id === 'web-dev-for-beginners'
      ? `<p class="project-attribution">Open-source fork of <strong>nst-org/Web-Dev-For-Beginners</strong> — I did not author the original curriculum.</p>`
      : '';

    const liveButtonHtml = project.liveUrl
      ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Live Demo ↗</a>`
      : '';

    return `
      <article class="project-card ${isFeatured ? 'featured' : ''} reveal" data-tags="${project.tags.join(' ')}" data-project-id="${escapeHtml(project.id)}">
        ${isFeatured ? '<span class="featured-annotation" aria-hidden="true">my favorite interactive build! ↙</span>' : ''}
        <div class="project-preview">
          ${illustration}
        </div>
        <div class="project-body">
          <div class="project-meta">
            <span class="project-badge ${escapeHtml(project.badgeTone)}">${escapeHtml(project.badge)}</span>
            <span class="project-date">${escapeHtml(project.date)} · ${escapeHtml(project.status)}</span>
          </div>
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-desc">${escapeHtml(project.shortDescription)}</p>
          ${attributionHtml}
          <div class="tech-chips" aria-label="Technologies used">
            ${techHtml}
          </div>
          <div class="project-actions">
            ${liveButtonHtml}
            <a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm">GitHub Repo ↗</a>
            <button type="button" class="btn btn-lavender btn-sm" data-open-modal="${escapeHtml(project.id)}">Notes &amp; Learnings</button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  const placeholderCardHtml = `
    <article class="project-card placeholder-card reveal" data-tags="ai web opensource systems">
      <div class="project-preview">
        ${PROJECT_ILLUSTRATIONS.placeholder}
      </div>
      <div class="project-meta">
        <span class="project-badge lavender">Open Slot</span>
        <span class="project-date">SnAI &amp; Future Builds</span>
      </div>
      <h3 class="project-title">More SnAI Coursework Coming Soon</h3>
      <p class="project-desc">
        Only verified projects from my GitHub are displayed here. Any additional SnAI (System and AI) projects can be added effortlessly as a new object in <code>data/projects.js</code>.
      </p>
      <div class="project-actions">
        <a href="https://github.com/piushisharma?tab=repositories" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm">Browse all repos ↗</a>
      </div>
    </article>
  `;

  projectsGrid.innerHTML = cardsHtml + placeholderCardHtml;

  // Bind modal triggers
  projectsGrid.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.openModal));
  });
}

renderProjects();

/* -------------------------------------------------------------------------
   Project Category Filters
   ------------------------------------------------------------------------- */
const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle('active', b === btn));

    document.querySelectorAll('#projects-grid .project-card').forEach((card) => {
      const tags = (card.dataset.tags || '').split(/\s+/);
      const shouldShow = filter === 'all' || tags.includes(filter);
      card.classList.toggle('is-hidden', !shouldShow);
    });
  });
});

/* -------------------------------------------------------------------------
   Project Detail Modal
   ------------------------------------------------------------------------- */
const modalBackdrop = document.getElementById('project-modal');
const modalContent = document.getElementById('modal-content');
const modalCloseBtn = document.getElementById('modal-close');
let lastFocusedEl = null;

function openModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project || !modalBackdrop || !modalContent) return;

  lastFocusedEl = document.activeElement;

  const techHtml = project.tech
    .map((t) => `<span class="tech-chip">${escapeHtml(t)}</span>`)
    .join('');
  const highlightsHtml = project.highlights
    .map((h) => `<li>${escapeHtml(h)}</li>`)
    .join('');
  const learningsHtml = project.learnings
    .map((l) => `<li>${escapeHtml(l)}</li>`)
    .join('');
  const liveBtn = project.liveUrl
    ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open Live Demo ↗</a>`
    : '';

  modalContent.innerHTML = `
    <span class="project-badge ${escapeHtml(project.badgeTone)}">${escapeHtml(project.badge)} · ${escapeHtml(project.date)}</span>
    <h3 class="modal-title" id="modal-title">${escapeHtml(project.title)}</h3>
    <p class="modal-desc">${escapeHtml(project.fullDescription)}</p>

    <div class="tech-chips" style="margin-bottom: 1.25rem;">${techHtml}</div>

    <div class="modal-section">
      <h4>What's inside</h4>
      <ul class="modal-list">${highlightsHtml}</ul>
    </div>

    <div class="modal-section learnings">
      <h4>What I learned ♡</h4>
      <ul class="modal-list">${learningsHtml}</ul>
    </div>

    ${project.note ? `<p class="modal-note">${escapeHtml(project.note)}</p>` : ''}

    <div class="project-actions">
      ${liveBtn}
      <a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm">View on GitHub ↗</a>
    </div>
  `;

  modalBackdrop.classList.add('is-open');
  modalBackdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  modalCloseBtn?.focus();
}

function closeModal() {
  if (!modalBackdrop || !modalBackdrop.classList.contains('is-open')) return;
  modalBackdrop.classList.remove('is-open');
  modalBackdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lastFocusedEl?.focus();
}

modalCloseBtn?.addEventListener('click', closeModal);
modalBackdrop?.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});

/* -------------------------------------------------------------------------
   Render Verified Open-Source Pull Requests
   ------------------------------------------------------------------------- */
const prListEl = document.getElementById('pr-list');

function renderOpenSourcePRs() {
  if (!prListEl) return;
  prListEl.innerHTML = OPEN_SOURCE_PRS.map((pr) => `
    <a href="${escapeHtml(pr.url)}" target="_blank" rel="noopener noreferrer" class="pr-row">
      <div class="pr-info">
        <span class="pr-title">${escapeHtml(pr.title)}</span>
        <span class="pr-repo">${escapeHtml(pr.repo)} #${pr.number}</span>
      </div>
      <div class="pr-badges">
        <span class="pr-state ${escapeHtml(pr.state)}">${escapeHtml(pr.state)}</span>
        <span class="pr-date">${escapeHtml(pr.date)}</span>
      </div>
    </a>
  `).join('');
}

renderOpenSourcePRs();

/* -------------------------------------------------------------------------
   Interactive "Currently Learning" Notebook Checklist
   ------------------------------------------------------------------------- */
const STORAGE_KEY = 'piushi-study-notes-v1';
const studyCheckboxes = Array.from(document.querySelectorAll('#study-list input[type="checkbox"]'));
const studyProgress = document.getElementById('study-progress');

function loadNotebookState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    studyCheckboxes.forEach((cb) => {
      cb.checked = Boolean(saved[cb.dataset.noteId]);
    });
  } catch {
    // Ignore storage errors gracefully
  }
  updateNotebookProgress();
}

function updateNotebookProgress() {
  if (!studyProgress) return;
  const done = studyCheckboxes.filter((cb) => cb.checked).length;
  studyProgress.textContent = `${done} of ${studyCheckboxes.length} study notes checked off`;
}

studyCheckboxes.forEach((cb) => {
  cb.addEventListener('change', () => {
    const state = {};
    studyCheckboxes.forEach((item) => {
      state[item.dataset.noteId] = item.checked;
    });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
    updateNotebookProgress();
    if (cb.checked) showToast('Yay! Another note ticked off ♡');
  });
});

loadNotebookState();

/* -------------------------------------------------------------------------
   Copy Email Button
   ------------------------------------------------------------------------- */
const copyEmailBtn = document.getElementById('copy-email-btn');

copyEmailBtn?.addEventListener('click', async () => {
  const email = copyEmailBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    showToast('Email copied to clipboard ♡');
  } catch {
    showToast(`Email: ${email}`);
  }
});

/* -------------------------------------------------------------------------
   Scroll Reveal Animations (IntersectionObserver)
   ------------------------------------------------------------------------- */
const revealEls = document.querySelectorAll('.reveal');

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

/* -------------------------------------------------------------------------
   Subtle Optional Cursor Sparkles (non-intrusive, desktop only)
   ------------------------------------------------------------------------- */
const sparkleToggle = document.getElementById('sparkle-toggle');
const SPARKLE_GLYPHS = ['✦', '♡', '·', '✧'];
const SPARKLE_COLORS = ['#9B86D6', '#C8758E', '#73A181', '#D5B263'];
let sparklesEnabled = !prefersReducedMotion && !isCoarsePointer;
let lastSparkleAt = 0;

if (sparkleToggle) {
  sparkleToggle.classList.toggle('is-off', !sparklesEnabled);
  sparkleToggle.setAttribute('aria-pressed', String(sparklesEnabled));

  sparkleToggle.addEventListener('click', () => {
    sparklesEnabled = !sparklesEnabled;
    sparkleToggle.classList.toggle('is-off', !sparklesEnabled);
    sparkleToggle.setAttribute('aria-pressed', String(sparklesEnabled));
    showToast(sparklesEnabled ? 'Cursor sparkles on ✦' : 'Cursor sparkles off');
  });
}

document.addEventListener('pointermove', (e) => {
  if (!sparklesEnabled || prefersReducedMotion || e.pointerType !== 'mouse') return;
  const now = performance.now();
  if (now - lastSparkleAt < 95) return;
  lastSparkleAt = now;

  const span = document.createElement('span');
  span.className = 'cursor-sparkle';
  span.setAttribute('aria-hidden', 'true');
  span.textContent = SPARKLE_GLYPHS[Math.floor(Math.random() * SPARKLE_GLYPHS.length)];
  span.style.left = `${e.clientX}px`;
  span.style.top = `${e.clientY}px`;
  span.style.color = SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)];
  document.body.appendChild(span);

  setTimeout(() => span.remove(), 780);
});
