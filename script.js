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

  const FALLBACK_PROJECTS = [
    {
      id: 'proj-001',
      title: 'Zero-Trust Core Banking Ingress Gateway',
      slug: 'zero-trust-core-banking-ingress-gateway',
      tagline: 'High-throughput mTLS-enforced API gateway with sub-millisecond cryptographic session validation.',
      short_description: 'Engineered an mTLS-enforced API gateway handling 45,000 req/sec with sub-millisecond cryptographic session validation, automated circuit breaking, and hardware-backed key attestation for financial perimeters.',
      category_slug: 'cybersecurity',
      category_name: 'Cybersecurity',
      development_status: 'Released',
      commercial_model: 'Enterprise Licensing',
      license_type: 'Proprietary Enterprise',
      current_version: 'v2.4.0',
      cover_image: 'assets/images/gateway-cover.jpg',
      logo_image: 'assets/icons/gateway-icon.svg',
      technologies: ['Rust', 'eBPF', 'Tokio', 'OpenSSL 3.0', 'Redis', 'Prometheus'],
      tags: ['Zero-Trust', 'API Gateway', 'Cryptography', 'FinTech', 'mTLS'],
      github_url: '',
      demo_url: '',
      docs_url: 'documentation.html?slug=zero-trust-core-banking-ingress-gateway',
      is_featured: true,
      published_at: '2026-10-15T09:00:00Z',
      problem_statement: 'Core banking microservices faced severe latency penalties (12-18ms per hop) during perimeter authentication handshakes, while remaining exposed to credential replay and lateral privilege escalation within the mesh.',
      solution_overview: 'Designed a zero-copy asynchronous ingress proxy leveraging Linux eBPF socket filters and hardware-accelerated ed25519 cryptographic session tokens to achieve zero-trust policy verification in under 0.38ms.',
      specs: {
        'Throughput': '45,000 RPS sustained',
        'Latency (p99)': '0.62 ms',
        'Protocol Support': 'HTTP/2, gRPC, WebSocket, TCP',
        'Cryptography': 'TLS 1.3, ChaCha20-Poly1305, Ed25519',
        'Telemetry': 'OpenTelemetry, Prometheus, Jaeger',
        'OS Support': 'Linux Kernel 5.15+ (x86_64, aarch64)'
      }
    },
    {
      id: 'proj-002',
      title: 'Continuous Offensive Security Assessment Engine',
      slug: 'continuous-offensive-security-assessment-engine',
      tagline: 'Automated adversary emulation and attack surface prioritization workspace.',
      short_description: 'Continuous offensive security assessment and vulnerability prioritization workspace for web applications and APIs, synthesizing black-box fuzzer outputs into verifiable proof-of-exploit chains.',
      category_slug: 'cybersecurity',
      category_name: 'Cybersecurity',
      development_status: 'Beta',
      commercial_model: 'SaaS Platform',
      license_type: 'Commercial SaaS',
      current_version: 'v1.2.0-beta.3',
      cover_image: 'assets/images/pentest-cover.jpg',
      logo_image: 'assets/icons/pentest-icon.svg',
      technologies: ['Go', 'Chromium DevTools', 'PostgreSQL', 'Docker', 'GraphQL', 'Tailwind'],
      tags: ['Offensive Security', 'Vulnerability Prioritization', 'Attack Surface', 'DAST'],
      github_url: 'https://github.com/greycircuit-tech/offensive-security-engine',
      demo_url: '',
      docs_url: 'documentation.html?slug=continuous-offensive-security-assessment-engine',
      is_featured: true,
      published_at: '2026-11-01T12:00:00Z',
      problem_statement: 'Modern agile software deployments release hundreds of API changes daily. Traditional bi-annual penetration tests leave wide windows of vulnerability exposure and generate false-positive heavy scanner reports.',
      solution_overview: 'Created an autonomous security pipeline that continuously analyzes target application routes, formulates verified proof-of-concept exploits in sandbox containers, and prioritizes remediation based on business blast radius.',
      specs: {
        'Scan Speed': 'Up to 2,500 endpoints / 10 mins',
        'Verification Engine': 'Isolated Docker sandboxes',
        'Target Protocols': 'REST, GraphQL, gRPC, WebSockets',
        'Reporting': 'SARIF, JSON, PDF, Jira Integration',
        'Deployment': 'Self-hosted or GCT Cloud Managed'
      }
    },
    {
      id: 'proj-003',
      title: 'Autonomous Compliance & Attestation Engine',
      slug: 'autonomous-compliance-attestation-engine',
      tagline: 'Deterministic audit automation pipeline for DPDP Act 2023, ISO 27001, and SOC 2.',
      short_description: 'Continuous audit automation pipeline actively validating 400+ cloud infrastructure controls against India Digital Personal Data Protection (DPDP) Act 2023 and ISO 27001 requirements with immutable cryptographic evidence ledgers.',
      category_slug: 'automation-robotics',
      category_name: 'Automation & Robotics',
      development_status: 'Released',
      commercial_model: 'Open-Source (Commercial Support)',
      license_type: 'Apache 2.0',
      current_version: 'v3.1.2',
      cover_image: 'assets/images/compliance-cover.jpg',
      logo_image: 'assets/icons/compliance-icon.svg',
      technologies: ['Python 3.12', 'Terraform', 'PostgreSQL', 'FastAPI', 'Merkle Tree', 'React'],
      tags: ['DPDP Act', 'ISO 27001', 'Audit Automation', 'Compliance', 'Evidence Ledger'],
      github_url: 'https://github.com/greycircuit-tech/compliance-attestation-engine',
      demo_url: '',
      docs_url: 'documentation.html?slug=autonomous-compliance-attestation-engine',
      is_featured: true,
      published_at: '2026-09-20T14:30:00Z',
      problem_statement: 'Enterprise compliance audits require months of manual screenshot gathering, spreadsheet tracking, and human attestation, creating high compliance overhead and stale evidence postures.',
      solution_overview: 'Implemented automated policy-as-code collectors that query AWS, Azure, GCP, and Kubernetes APIs hourly, compute Merkle-root cryptographic digests of configuration states, and generate immutable auditor-verifiable bundles.',
      specs: {
        'Supported Frameworks': 'DPDP 2023, ISO/IEC 27001:2022, SOC 2 Type II, HIPAA',
        'Cloud Providers': 'AWS, Azure, Google Cloud, OCI',
        'Evidence Format': 'Cryptographic Merkle Bundles (SHA-256)',
        'Storage Ledger': 'Immutable Append-Only SQL Ledger'
      }
    },
    {
      id: 'proj-004',
      title: 'High-Throughput Threat Telemetry Pipeline',
      slug: 'high-throughput-threat-telemetry-pipeline',
      tagline: 'Distributed event processing system ingesting 12 TB/day of syslog and network telemetry.',
      short_description: 'Distributed event processing system ingesting 12 TB/day of syslog, NetFlow, and endpoint events with real-time heuristic anomaly detection, sub-second query latency, and cold tier S3 archiving.',
      category_slug: 'cloud-infra-security',
      category_name: 'Cloud & Infra Security',
      development_status: 'Released',
      commercial_model: 'Enterprise Licensing',
      license_type: 'Commercial License',
      current_version: 'v2.0.4',
      cover_image: 'assets/images/telemetry-cover.jpg',
      logo_image: 'assets/icons/telemetry-icon.svg',
      technologies: ['ClickHouse', 'Apache Kafka', 'Vector', 'Rust', 'Grafana', 'S3'],
      tags: ['Telemetry', 'SIEM', 'ClickHouse', 'Data Pipeline', 'Threat Detection'],
      github_url: '',
      demo_url: '',
      docs_url: 'documentation.html?slug=high-throughput-threat-telemetry-pipeline',
      is_featured: false,
      published_at: '2026-08-14T10:15:00Z',
      problem_statement: 'Legacy SIEM platforms suffer from exorbitant ingestion-based pricing models, query timeouts on multi-terabyte datasets, and minutes of indexing latency during critical active breach investigations.',
      solution_overview: 'Engineered a vector-accelerated pipeline feeding columnar ClickHouse storage with custom vectorized threat signatures, cutting ingestion infrastructure costs by 70% while providing instant analytical queries across billions of records.',
      specs: {
        'Ingestion Scale': '12+ TB / day (180,000 eps peak)',
        'Query Response': '< 450ms across 30 days',
        'Storage Compression': '9.4x raw-to-columnar ratio',
        'Input Formats': 'Syslog (RFC 5424), NetFlow v9, IPFIX, JSON'
      }
    },
    {
      id: 'proj-005',
      title: 'Agentic Workflow Studio & Security Guardrails',
      slug: 'agentic-workflow-studio-security-guardrails',
      tagline: 'Human-in-the-loop autonomous agent orchestration studio with deterministic security bounds.',
      short_description: 'Autonomous multi-agent orchestration studio with strict role-based capability boundaries, runtime prompt injection defenses, deterministic tool calling sandboxes, and complete execution auditability.',
      category_slug: 'ai-agentic-systems',
      category_name: 'AI & Agentic Systems',
      development_status: 'In Development',
      commercial_model: 'Community Edition',
      license_type: 'MIT License',
      current_version: 'v0.9.4-dev',
      cover_image: 'assets/images/agentic-cover.jpg',
      logo_image: 'assets/icons/agentic-icon.svg',
      technologies: ['TypeScript', 'Python', 'WebAssembly', 'Node.js', 'SQLite', 'TailwindCSS'],
      tags: ['Agentic AI', 'Guardrails', 'Tool Sandboxing', 'Human-in-the-Loop'],
      github_url: 'https://github.com/greycircuit-tech/agentic-workflow-studio',
      demo_url: '',
      docs_url: 'documentation.html?slug=agentic-workflow-studio-security-guardrails',
      is_featured: true,
      published_at: '2026-11-12T16:00:00Z',
      problem_statement: 'LLM agents deployed inside enterprise infrastructure risk prompt injection, unauthorized privilege escalation, non-deterministic destructive actions, and untraceable decision trajectories.',
      solution_overview: 'Constructed an execution harness where agent tool calls run in isolated WebAssembly micro-runtimes with cryptographically signed capability tokens and mandatory human approval gates for write operations.',
      specs: {
        'Isolation': 'Wasm Sandboxing per tool invocation',
        'Defense Gates': 'Semantic prompt firewall & token taint analysis',
        'Supported Models': 'Gemini 2.0 / 1.5 Pro, Claude 3.5, Local Ollama',
        'Audit Ledger': 'Deterministic execution trajectory recording'
      }
    },
    {
      id: 'proj-006',
      title: 'Industrial OT Threat Sentinel & Modbus Firewall',
      slug: 'industrial-ot-threat-sentinel-modbus-firewall',
      tagline: 'Hardware-agnostic deep packet inspection firewall for Modbus TCP and EtherNet/IP.',
      short_description: 'Embedded Linux DPI sentinel analyzing industrial protocol streams in real-time, detecting unauthorized PLC ladder logic writes, anomalous coil toggles, and network segmentation violations on manufacturing floors.',
      category_slug: 'industrial-ot-iot',
      category_name: 'Industrial OT & IoT',
      development_status: 'Concept',
      commercial_model: 'Custom Deployment',
      license_type: 'Proprietary',
      current_version: 'v0.5.0-concept',
      cover_image: 'assets/images/ot-sentinel-cover.jpg',
      logo_image: 'assets/icons/ot-sentinel-icon.svg',
      technologies: ['C99', 'Linux Yocto', 'ZeroMQ', 'SQLite', 'Modbus TCP', 'EtherNet/IP'],
      tags: ['SCADA', 'Industrial Security', 'OT', 'Modbus', 'DPI Firewall'],
      github_url: '',
      demo_url: '',
      docs_url: 'documentation.html?slug=industrial-ot-threat-sentinel-modbus-firewall',
      is_featured: false,
      published_at: '2026-11-20T08:00:00Z',
      problem_statement: 'Manufacturing and industrial control networks rely on legacy protocols (Modbus, EtherNet/IP) designed decades ago without authentication or encryption, leaving physical actuators vulnerable to rogue packets.',
      solution_overview: 'Created an in-line passive/active bridge running on ruggedized DIN-rail compute devices that parses protocol command structures and enforces strict state machines on permitted setpoint changes.',
      specs: {
        'Protocols': 'Modbus TCP, EtherNet/IP, DNP3, OPC UA',
        'Form Factor': 'DIN-Rail Embedded Hardware (ARM / x86)',
        'Packet Inspection Delay': '< 120 microseconds',
        'Fail-Safe': 'Hardware relay bypass on power failure'
      }
    }
  ];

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
      this.projects = [...FALLBACK_PROJECTS];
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
          if (Array.isArray(remoteData) && remoteData.length > 0) {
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
