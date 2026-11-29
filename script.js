/* ==========================================================================
   GREY CIRCUIT TECHNOLOGIES — BUILD LAB INTERACTION ENGINE (script.js)
   Zero-dependency Vanilla ES6+ runtime for labs.greycircuit.tech.
   Strictly view-only; communicates exclusively via public PostgREST.
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. HIGH-ASSURANCE REALISTIC ENGINEERING SEED DATA (FALLBACK & OFFLINE)
     ------------------------------------------------------------------------ */
  const FALLBACK_CATEGORIES = [
    { id: 'cat-cyber', name: 'Cybersecurity', slug: 'cybersecurity', icon: 'shield', color: '#f43f5e' },
    { id: 'cat-ai', name: 'AI & Agentic Systems', slug: 'ai-agentic-systems', icon: 'cpu', color: '#a78bfa' },
    { id: 'cat-auto', name: 'Automation & Robotics', slug: 'automation-robotics', icon: 'zap', color: '#38bdf8' },
    { id: 'cat-cloud', name: 'Cloud & Infra Security', slug: 'cloud-infra-security', icon: 'cloud', color: '#34d399' },
    { id: 'cat-swe', name: 'Software Applications', slug: 'software-applications', icon: 'code', color: '#fbbf24' },
    { id: 'cat-iot', name: 'Industrial OT & IoT', slug: 'industrial-ot-iot', icon: 'radio', color: '#d4d4d4' }
  ];

  const FALLBACK_PROJECTS = [];

  /* ------------------------------------------------------------------------
     2. MAGNETIC MICRO-INTERACTIONS
     ------------------------------------------------------------------------ */
  function initMagneticInteractions() {
    if (prefersReducedMotion) return;

    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. DYNAMIC ISLAND NAVIGATION & MOBILE DRAWER
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const nav = document.getElementById('site-nav');
    if (!nav) return;

    let lastScrollY = window.scrollY;
    window.addEventListener('scroll', () => {
      const currentY = window.scrollY;
      if (currentY > 260 && currentY - lastScrollY > 15) {
        nav.classList.add('is-hidden');
      } else if (lastScrollY - currentY > 10 || currentY < 120) {
        nav.classList.remove('is-hidden');
      }
      lastScrollY = currentY;
    }, { passive: true });

    // Mobile drawer toggle
    const toggle = document.getElementById('mobile-nav-toggle');
    const drawer = document.getElementById('mobile-nav-drawer');
    const backdrop = document.getElementById('mobile-drawer-backdrop');
    const closeBtn = document.getElementById('mobile-drawer-close');

    if (toggle && drawer && backdrop) {
      const setDrawerState = (open) => {
        drawer.classList.toggle('is-open', open);
        backdrop.classList.toggle('is-visible', open);
        drawer.setAttribute('aria-hidden', String(!open));
        toggle.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
      };

      toggle.addEventListener('click', () => setDrawerState(true));
      closeBtn?.addEventListener('click', () => setDrawerState(false));
      backdrop.addEventListener('click', () => setDrawerState(false));

      drawer.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setDrawerState(false));
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. FLOATING BACK TO TOP CONTROL
     ------------------------------------------------------------------------ */
  function initBackToTop() {
    const btn = document.getElementById('btn-back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      btn.classList.toggle('is-visible', scrollY > 400);
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     5. BUILD LAB PROJECT CATALOGUE & EXPLORER CONTROLLER
     ------------------------------------------------------------------------ */
  class BuildLabExplorer {
    constructor() {
      this.projects = [];
      this.categories = [...FALLBACK_CATEGORIES];
      this.activeCategory = 'all';
      this.activeStatus = 'all';
      this.activeCommercial = 'all';
      this.searchQuery = '';
      this.sortBy = 'featured';

      this.gridEl = document.getElementById('projects-grid');
      this.emptyEl = document.getElementById('empty-state');
      this.searchInput = document.getElementById('lab-search-input');
      this.statusSelect = document.getElementById('filter-status');
      this.commercialSelect = document.getElementById('filter-commercial');
      this.sortSelect = document.getElementById('filter-sort');
      this.pillsBar = document.getElementById('domain-pills-bar');
      this.resetBtn = document.getElementById('btn-reset-filters');

      this.init();
    }

    async init() {
      this.bindEvents();
      this.renderCategoryPills();
      this.render();
      await this.fetchRemoteData();
    }

    async fetchRemoteData() {
      const cfg = window.__GCT_CONFIG__ || null;
      if (!cfg || !cfg.supabaseUrl || !cfg.anonKey) return;

      try {
        // Query published projects via PostgREST
        const res = await fetch(`${cfg.supabaseUrl}/rest/v1/lab_projects?status=eq.published&visibility=eq.true&order=sort_order.asc,published_at.desc`, {
          headers: {
            apikey: cfg.anonKey,
            Authorization: `Bearer ${cfg.anonKey}`
          }
        });

        if (res.ok) {
          const remoteData = await res.json();
          if (Array.isArray(remoteData)) {
            console.log(`[Build Lab] Loaded ${remoteData.length} published projects from database.`);
            this.projects = remoteData;
            this.render();
          }
        }
      } catch (err) {
        console.warn('[Build Lab] Supabase fetch fallback active:', err.message);
      }
    }

    bindEvents() {
      if (this.searchInput) {
        let debounceTimer;
        this.searchInput.addEventListener('input', (e) => {
          clearTimeout(debounceTimer);
          debounceTimer = setTimeout(() => {
            this.searchQuery = e.target.value.trim().toLowerCase();
            this.render();
          }, 200);
        });
      }

      this.statusSelect?.addEventListener('change', (e) => {
        this.activeStatus = e.target.value;
        this.render();
      });

      this.commercialSelect?.addEventListener('change', (e) => {
        this.activeCommercial = e.target.value;
        this.render();
      });

      this.sortSelect?.addEventListener('change', (e) => {
        this.sortBy = e.target.value;
        this.render();
      });

      this.resetBtn?.addEventListener('click', () => {
        this.resetFilters();
      });
    }

    resetFilters() {
      this.activeCategory = 'all';
      this.activeStatus = 'all';
      this.activeCommercial = 'all';
      this.searchQuery = '';
      this.sortBy = 'featured';

      if (this.searchInput) this.searchInput.value = '';
      if (this.statusSelect) this.statusSelect.value = 'all';
      if (this.commercialSelect) this.commercialSelect.value = 'all';
      if (this.sortSelect) this.sortSelect.value = 'featured';

      // Update pills
      document.querySelectorAll('.domain-pill').forEach(pill => {
        pill.classList.toggle('active', pill.dataset.category === 'all');
      });

      this.render();
    }

    renderCategoryPills() {
      if (!this.pillsBar) return;

      const pillsHtml = `
        <button type="button" class="domain-pill active" data-category="all">
          All Projects
        </button>
        ${this.categories.map(c => `
          <button type="button" class="domain-pill" data-category="${c.slug}">
            ${c.name}
          </button>
        `).join('')}
      `;

      this.pillsBar.innerHTML = pillsHtml;

      this.pillsBar.querySelectorAll('.domain-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          this.pillsBar.querySelectorAll('.domain-pill').forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
          this.activeCategory = pill.dataset.category;
          this.render();
        });
      });
    }

    filterProjects() {
      return this.projects.filter(p => {
        // Category filter
        if (this.activeCategory !== 'all') {
          if (p.category_slug !== this.activeCategory && p.category !== this.activeCategory) {
            return false;
          }
        }

        // Status filter
        if (this.activeStatus !== 'all') {
          const statusSlug = (p.development_status || '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
          if (statusSlug !== this.activeStatus) return false;
        }

        // Commercial model filter
        if (this.activeCommercial !== 'all') {
          const comm = (p.commercial_model || '').toLowerCase();
          if (this.activeCommercial === 'open-source' && !comm.includes('open-source') && !comm.includes('community')) {
            return false;
          }
          if (this.activeCommercial === 'commercial' && !comm.includes('commercial') && !comm.includes('enterprise') && !comm.includes('saas')) {
            return false;
          }
        }

        // Keyword Search
        if (this.searchQuery) {
          const haystack = [
            p.title,
            p.tagline,
            p.short_description,
            p.category_name,
            ...(p.technologies || []),
            ...(p.tags || [])
          ].join(' ').toLowerCase();

          if (!haystack.includes(this.searchQuery)) return false;
        }

        return true;
      });
    }

    sortProjects(list) {
      return list.sort((a, b) => {
        if (this.sortBy === 'featured') {
          if (a.is_featured && !b.is_featured) return -1;
          if (!a.is_featured && b.is_featured) return 1;
          const orderA = Number.isInteger(a.sort_order) && a.sort_order > 0 ? a.sort_order : 999;
          const orderB = Number.isInteger(b.sort_order) && b.sort_order > 0 ? b.sort_order : 999;
          if (orderA !== orderB) return orderA - orderB;
          return new Date(b.published_at || 0) - new Date(a.published_at || 0);
        }
        if (this.sortBy === 'newest') {
          return new Date(b.published_at || 0) - new Date(a.published_at || 0);
        }
        if (this.sortBy === 'name') {
          return (a.title || '').localeCompare(b.title || '');
        }
        return 0;
      });
    }

    render() {
      if (!this.gridEl) return;

      const filtered = this.sortProjects(this.filterProjects());

      // Update KPI stats if elements exist
      const totalCountEl = document.getElementById('stat-total-projects');
      const releasedCountEl = document.getElementById('stat-released-products');
      if (totalCountEl) totalCountEl.textContent = this.projects.length;
      if (releasedCountEl) {
        releasedCountEl.textContent = this.projects.filter(p => (p.development_status || '').toLowerCase().includes('released')).length;
      }

      if (filtered.length === 0) {
        this.gridEl.innerHTML = '';
        if (this.emptyEl) this.emptyEl.style.display = 'block';
        return;
      }

      if (this.emptyEl) this.emptyEl.style.display = 'none';

      const cardsHtml = filtered.map(p => {
        const statusClass = (p.development_status || 'released').toLowerCase().replace(/[^a-z0-9]+/g, '-');
        const coverSrc = p.cover_image || 'assets/logo_transparent.png';

        return `
          <article class="project-card ${p.is_featured ? 'is-featured' : ''}">
            <a href="documentation.html?slug=${encodeURIComponent(p.slug)}" class="project-card-cover" aria-label="View documentation for ${p.title}">
              <img src="${coverSrc}" alt="${p.title}" loading="lazy" onerror="this.src='assets/logo_transparent.png'; this.style.objectFit='contain'; this.style.padding='40px';">
              <div class="project-card-badges">
                <div style="display: flex; align-items: center; gap: 4px;">
                  ${p.is_featured ? '<span class="badge-featured">★ FEATURED</span>' : ''}
                  <span class="badge-status ${statusClass}">${p.development_status || 'In Development'}</span>
                </div>
                <span class="badge-commercial">${p.commercial_model || 'Open-Source'}</span>
              </div>
            </a>
            <div class="project-card-body">
              <span class="project-card-category">${p.category_name || 'Engineering Solution'}</span>
              <h3 class="project-card-title">
                <a href="documentation.html?slug=${encodeURIComponent(p.slug)}">${p.title}</a>
              </h3>
              <p class="project-card-desc">${p.short_description || p.tagline || ''}</p>
              
              <div class="project-card-tech">
                ${(p.technologies || []).slice(0, 4).map(t => `<span class="tech-tag">${t}</span>`).join('')}
                ${(p.technologies && p.technologies.length > 4) ? `<span class="tech-tag">+${p.technologies.length - 4}</span>` : ''}
              </div>

              <div class="project-card-footer">
                <a href="release.html?slug=${encodeURIComponent(p.slug)}" class="card-version-tag font-mono" title="View release history" style="text-decoration: none;">${p.current_version || 'v1.0.0'}</a>
                <a href="documentation.html?slug=${encodeURIComponent(p.slug)}" class="card-view-link">
                  Documentation &rarr;
                </a>
              </div>
            </div>
          </article>
        `;
      }).join('');

      this.gridEl.innerHTML = cardsHtml;
    }
  }

  /* ------------------------------------------------------------------------
     6. DYNAMIC RESPONSIVE ENGINE (DYNAMIC METRICS & ADAPTIVE RATIOS)
     ------------------------------------------------------------------------ */
  function initDynamicResponsiveEngine() {
    const root = document.documentElement;
    let scheduled = false;

    const updateMetrics = () => {
      scheduled = false;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const vw = window.visualViewport ? window.visualViewport.width : w;
      const vh = window.visualViewport ? window.visualViewport.height : h;
      const ratio = w / (h || 1);

      root.style.setProperty('--vw-actual', `${Math.round(vw)}px`);
      root.style.setProperty('--vh-actual', `${Math.round(vh)}px`);

      if (ratio > 2.1) {
        root.dataset.aspectRatio = 'ultrawide';
      } else if (ratio > 1.25) {
        root.dataset.aspectRatio = 'landscape';
      } else if (ratio < 0.85) {
        root.dataset.aspectRatio = 'portrait';
      } else {
        root.dataset.aspectRatio = 'standard';
      }

      root.dataset.screenHeight = h < 760 ? 'compact' : 'tall';
      root.dataset.screenWidth = w < 480 ? 'phone' : (w < 820 ? 'tablet' : (w < 1440 ? 'laptop' : 'wide'));
    };

    const scheduleUpdate = () => {
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(updateMetrics);
      }
    };

    window.addEventListener('resize', scheduleUpdate, { passive: true });
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', scheduleUpdate, { passive: true });
    }
    updateMetrics();
  }

  /* ------------------------------------------------------------------------
     7. INITIALIZATION DISPATCHER
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initDynamicResponsiveEngine();
    initMagneticInteractions();
    initNavigation();
    initBackToTop();

    // Check if we are on the explorer/homepage
    if (document.getElementById('projects-grid')) {
      new BuildLabExplorer();
    }
  });

  // Expose global fallback helper for project, release, and documentation pages
  window.__GCT_BUILD_LAB_DATA__ = {
    projects: FALLBACK_PROJECTS,
    categories: FALLBACK_CATEGORIES
  };

})();
