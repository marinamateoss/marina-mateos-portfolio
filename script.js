/**
 * MARINA MATEOS — PORTFOLIO INTERACTIVE CONTROLLER
 * High-performance, zero-dependency ES6 application
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initNavigation();
  initBackToTop();
  initVideoPlayer();
  initCvModals();
  initProjectShowcase();
  initChatbot();
  initContactForm();
  initDarwinTime();
});

/* ==========================================================================
   1. SCROLL REVEAL ANIMATIONS & PROGRESS TRACKING
   ========================================================================== */
function initScrollAnimations() {
  const reveals = document.querySelectorAll('.reveal-on-scroll');
  const progressBar = document.getElementById('scroll-progress');
  const expProgressLine = document.getElementById('exp-progress-line');
  const expSection = document.getElementById('experience');

  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, observerOptions);

    reveals.forEach(el => revealObserver.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progressBar) {
      progressBar.style.width = `${scrollPercent}%`;
    }

    if (expSection && expProgressLine) {
      const rect = expSection.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      if (rect.top < windowHeight && rect.bottom > 0) {
        const totalHeight = rect.height;
        const visibleProgress = Math.min(Math.max((windowHeight * 0.7 - rect.top) / totalHeight, 0), 1);
        expProgressLine.style.height = `${visibleProgress * 100}%`;
      }
    }
  }, { passive: true });
}

/* ==========================================================================
   2. NAVIGATION & ACTIVE SECTION HIGHLIGHTING (SMOOTH SCROLL)
   ========================================================================== */
function initNavigation() {
  const pillNav = document.querySelector('.pill-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileCloseBtn = document.getElementById('mobile-drawer-close');
  const mobileBackdrop = document.getElementById('mobile-drawer-close-area');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      pillNav?.classList.add('nav-scrolled');
    } else {
      pillNav?.classList.remove('nav-scrolled');
    }
  }, { passive: true });

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 90;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            const href = link.getAttribute('href').replace('#', '');
            if (href === currentId) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, {
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0
    });

    sections.forEach(sec => navObserver.observe(sec));
  }

  function openMobileMenu() {
    mobileMenu?.classList.add('open');
    mobileToggle?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    mobileMenu?.classList.remove('open');
    mobileToggle?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  mobileToggle?.addEventListener('click', openMobileMenu);
  mobileCloseBtn?.addEventListener('click', closeMobileMenu);
  mobileBackdrop?.addEventListener('click', closeMobileMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });
}

/* ==========================================================================
   3. BACK TO TOP BUTTON
   ========================================================================== */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top-btn');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 380) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }, { passive: true });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==========================================================================
   4. HOMEPAGE VIDEO PLAYER & MEDIA SWITCHER
   ========================================================================== */
function initVideoPlayer() {
  const tabVideo = document.getElementById('media-tab-video');
  const tabPhoto = document.getElementById('media-tab-photo');
  const viewVideo = document.getElementById('media-view-video');
  const viewPhoto = document.getElementById('media-view-photo');
  const heroWatchBtn = document.getElementById('hero-watch-video-btn');

  const video = document.getElementById('intro-video-element');
  const overlayPlayBtn = document.getElementById('video-overlay-play-btn');
  const ctrlPlayBtn = document.getElementById('video-ctrl-play');
  const iconPlay = document.getElementById('ctrl-icon-play');
  const iconPause = document.getElementById('ctrl-icon-pause');
  const scrubberTrack = document.getElementById('video-scrubber-track');
  const scrubberFill = document.getElementById('video-scrubber-fill');
  const timeDisplay = document.getElementById('video-time-display');
  const ctrlMuteBtn = document.getElementById('video-ctrl-mute');
  const iconVolOn = document.getElementById('ctrl-icon-vol-on');
  const iconVolOff = document.getElementById('ctrl-icon-vol-off');
  const ctrlFullscreenBtn = document.getElementById('video-ctrl-fullscreen');

  function setMediaView(view) {
    if (view === 'video') {
      tabVideo?.classList.add('active');
      tabVideo?.setAttribute('aria-selected', 'true');
      tabPhoto?.classList.remove('active');
      tabPhoto?.setAttribute('aria-selected', 'false');

      viewVideo?.classList.add('active');
      viewPhoto?.classList.remove('active');
    } else {
      tabPhoto?.classList.add('active');
      tabPhoto?.setAttribute('aria-selected', 'true');
      tabVideo?.classList.remove('active');
      tabVideo?.setAttribute('aria-selected', 'false');

      viewPhoto?.classList.add('active');
      viewVideo?.classList.remove('active');
      
      if (video && !video.paused) {
        video.pause();
      }
    }
  }

  tabVideo?.addEventListener('click', () => setMediaView('video'));
  tabPhoto?.addEventListener('click', () => setMediaView('photo'));

  heroWatchBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    setMediaView('video');

    if (window.innerWidth < 1024) {
      viewVideo?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    if (video && video.paused) {
      video.play().then(() => {
        overlayPlayBtn?.classList.add('is-playing');
        updatePlayIcons(true);
      }).catch(() => {
        video.muted = true;
        video.play();
      });
    }
  });

  if (!video) return;

  function updatePlayIcons(isPlaying) {
    if (isPlaying) {
      if (iconPlay) iconPlay.style.display = 'none';
      if (iconPause) iconPause.style.display = 'block';
      overlayPlayBtn?.classList.add('is-playing');
    } else {
      if (iconPlay) iconPlay.style.display = 'block';
      if (iconPause) iconPause.style.display = 'none';
      overlayPlayBtn?.classList.remove('is-playing');
    }
  }

  function togglePlay() {
    if (video.paused) {
      video.play().then(() => {
        updatePlayIcons(true);
      }).catch(err => {
        console.warn('Playback error:', err);
      });
    } else {
      video.pause();
      updatePlayIcons(false);
    }
  }

  overlayPlayBtn?.addEventListener('click', togglePlay);
  ctrlPlayBtn?.addEventListener('click', togglePlay);
  video.addEventListener('click', togglePlay);

  video.addEventListener('play', () => updatePlayIcons(true));
  video.addEventListener('pause', () => updatePlayIcons(false));
  video.addEventListener('ended', () => {
    updatePlayIcons(false);
    if (scrubberFill) scrubberFill.style.width = '100%';
  });

  function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  video.addEventListener('timeupdate', () => {
    if (!video.duration) return;
    const progress = (video.currentTime / video.duration) * 100;
    if (scrubberFill) scrubberFill.style.width = `${progress}%`;
    if (timeDisplay) {
      timeDisplay.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;
    }
  });

  video.addEventListener('loadedmetadata', () => {
    if (timeDisplay) {
      timeDisplay.textContent = `0:00 / ${formatTime(video.duration)}`;
    }
  });

  scrubberTrack?.addEventListener('click', (e) => {
    const rect = scrubberTrack.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    if (video.duration) {
      video.currentTime = pos * video.duration;
    }
  });

  ctrlMuteBtn?.addEventListener('click', () => {
    video.muted = !video.muted;
    if (video.muted) {
      if (iconVolOn) iconVolOn.style.display = 'none';
      if (iconVolOff) iconVolOff.style.display = 'block';
    } else {
      if (iconVolOn) iconVolOn.style.display = 'block';
      if (iconVolOff) iconVolOff.style.display = 'none';
    }
  });

  ctrlFullscreenBtn?.addEventListener('click', () => {
    const playerWrapper = video.closest('.video-player-wrapper') || video;
    if (!document.fullscreenElement) {
      if (playerWrapper.requestFullscreen) {
        playerWrapper.requestFullscreen();
      } else if (video.webkitRequestFullscreen) {
        video.webkitRequestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  });
}

/* ==========================================================================
   5. CV PREVIEW MODAL & ACTIONS
   ========================================================================== */
function initCvModals() {
  const cvModal = document.getElementById('cv-modal');
  const cvModalCloseBtn = document.getElementById('cv-modal-close-btn');
  const cvModalBackdrop = document.getElementById('cv-modal-close-backdrop');
  
  const triggerIds = [
    'nav-preview-cv-btn',
    'hero-preview-cv-btn',
    'mobile-preview-cv-btn',
    'banner-preview-cv-btn',
    'contact-preview-cv-btn',
    'footer-preview-cv-btn'
  ];

  triggerIds.forEach(id => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openCvModal();
      });
    }
  });

  function openCvModal() {
    if (cvModal) {
      cvModal.classList.add('open');
      document.body.style.overflow = 'hidden';
      switchCvTab('embed');
    }
  }

  function closeCvModal() {
    if (cvModal) {
      cvModal.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  cvModalCloseBtn?.addEventListener('click', closeCvModal);
  cvModalBackdrop?.addEventListener('click', closeCvModal);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cvModal?.classList.contains('open')) {
      closeCvModal();
    }
  });

  const tabEmbedBtn = document.getElementById('tab-embed-btn');
  const tabStructuredBtn = document.getElementById('tab-structured-btn');
  const tabEmbedPanel = document.getElementById('tab-embed-panel');
  const tabStructuredPanel = document.getElementById('tab-structured-panel');

  function switchCvTab(targetTab) {
    if (targetTab === 'embed') {
      tabEmbedBtn?.classList.add('active');
      tabStructuredBtn?.classList.remove('active');
      tabEmbedPanel?.classList.add('active');
      tabStructuredPanel?.classList.remove('active');
    } else {
      tabStructuredBtn?.classList.add('active');
      tabEmbedBtn?.classList.remove('active');
      tabStructuredPanel?.classList.add('active');
      tabEmbedPanel?.classList.remove('active');
    }
  }

  tabEmbedBtn?.addEventListener('click', () => switchCvTab('embed'));
  tabStructuredBtn?.addEventListener('click', () => switchCvTab('structured'));
}

/* ==========================================================================
   6. PROJECTS SHOWCASE: FILTERING & DETAILED CASE STUDY MODAL
   ========================================================================== */
const PROJECT_DETAILS = {
  'iveco-crm': {
    title: 'IVECO Dealer CRM Enablement & Power BI Intelligence',
    category: 'CRM &bull; BI Intelligence',
    icon: '📊',
    company: 'IVECO Group (Jun 2026 – Present)',
    summary: 'Transforming dealer network engagement through structured CRM workflows, customer data compliance audits, and actionable Power BI dashboards.',
    challenge: 'A dispersed commercial vehicle dealership network required uniform CRM adoption, consistent lead follow-ups, and executive visibility over nationwide marketing KPIs.',
    actions: [
      'Delivered structured CRM training directly to dealership teams, embedding standard customer records and consistent follow-up practices.',
      'Audited CRM customer databases to monitor data quality and compliance, successfully identifying gaps and optimization areas.',
      'Engineered interactive Power BI dashboards to track dealer performance metrics, giving leadership clear visibility into customer engagement pipelines.',
      'Contributed to brand campaigns and customer communications that reinforced brand visibility and customer retention.'
    ],
    tools: ['Power BI', 'CRM Database Management', 'Data Governance', 'Dealer Network Training', 'KPI Reporting'],
    impact: 'Established standardized record keeping across the network and unlocked real-time visibility for data-informed marketing decisions.'
  },
  'ad-education': {
    title: 'CES Photography Exhibition & Multi-Brand Creative Showcases',
    category: 'Campaigns &bull; Events',
    icon: '🎨',
    company: 'AD Education (Feb 2026 – May 2026)',
    summary: 'Multi-channel promotional campaigns, social media copywriting, and targeted HubSpot email journeys for major creative arts exhibitions.',
    challenge: 'Engaging prospective students, creative audiences, and industry guests for high-profile exhibitions including CES Photography Exhibition 2026, The Next You Vol. II, and Clase Zero 2026.',
    actions: [
      'Built segmented contact lists and orchestrated personalized HubSpot email journeys for prospective attendees and lead follow-up.',
      'Authored audience-centric copy and social media content to bring exhibition brands to life across digital channels.',
      'Monitored paid-media campaigns, lead acquisition rates, and engagement metrics to review campaign performance and recommend live optimizations.'
    ],
    tools: ['HubSpot CRM', 'Email Segmentation', 'Copywriting & Social Media', 'Event Promotion', 'Paid Media Tracking'],
    impact: 'Maximized event footfall and strengthened student lead pipelines through consistent, compelling brand storytelling.'
  },
  'carrefour-analytics': {
    title: 'Category Demand Modeling & Assortment Optimization',
    category: 'Data Science &bull; FMCG Retail',
    icon: '📈',
    company: 'Carrefour Spain (Sep 2025 – Feb 2026)',
    summary: 'Data-driven category management applying SQL, Python, and advanced Excel to forecast consumer demand and optimize supermarket shelf assortment.',
    challenge: 'Managing high-velocity perishable dairy products across retail stores, requiring balanced inventory levels, pricing competitiveness, and responsive supplier performance.',
    actions: [
      'Queried and synthesized sales, pricing, and product performance datasets using SQL, Python, and Excel to pinpoint growth trends.',
      'Maintained category KPI dashboards to support demand forecasting, inventory rebalancing, and optimal shelf assortment decisions.',
      'Conducted competitor price indexing and evaluated promotional lift to guide joint marketing agreements with suppliers.'
    ],
    tools: ['SQL', 'Python', 'Advanced Excel Modeling', 'Demand Forecasting', 'Assortment Strategy'],
    impact: 'Provided quantitative backing for category growth decisions and reduced stockout occurrences through analytical forecasting.'
  },
  'freelance-content': {
    title: 'Audience-Focused Digital Content & Storytelling',
    category: 'Creative Strategy &bull; Content',
    icon: '✨',
    company: 'Independent (Apr 2025 – Present)',
    summary: 'Partnering directly with businesses to craft bespoke digital content tailored to specific audience demographics and brand identities.',
    challenge: 'Different clients possess distinct customer archetypes requiring customized messaging styles that retain brand authenticity across diverse platforms.',
    actions: [
      'Conducted audience and tone-of-voice research to translate client briefs into cohesive digital narratives.',
      'Produced engaging copywriting and multimedia assets designed to foster meaningful customer dialogue and brand awareness.'
    ],
    tools: ['Digital Storytelling', 'Brand Messaging', 'Creative Strategy', 'Client Collaboration'],
    impact: 'Delivered versatile, high-engagement content campaigns that met tailored client business goals.'
  },
  'luzdostres-leads': {
    title: 'Direct Customer Activation & Lead Qualification Pipeline',
    category: 'Field Marketing &bull; Sales Handover',
    icon: '🎯',
    company: 'LuzDosTres (Sep 2023 – Dec 2023)',
    summary: 'Direct face-to-face consumer engagement, on-site lead qualification, and structured sales team pipeline handoffs.',
    challenge: 'Approaching and capturing qualified prospective customers in dynamic public venues and ensuring rapid coordination with sales representatives.',
    actions: [
      'Delivered consultative face-to-face brand demonstrations educating consumers on key product benefits.',
      'Qualified interested prospects on criteria-based checklists and coordinated swift follow-ups with the sales pipeline.'
    ],
    tools: ['Face-to-Face Engagement', 'Lead Qualification', 'Sales Pipeline Coordination', 'Brand Representation'],
    impact: 'Strengthened the sales pipeline by delivering thoroughly pre-qualified leads and enhancing real-time brand visibility.'
  }
};

function initProjectShowcase() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.classList.remove('is-hidden');
          card.classList.add('is-visible');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });

  const projectModal = document.getElementById('project-modal');
  const projectModalCloseBtn = document.getElementById('project-modal-close-btn');
  const projectModalBackdrop = document.getElementById('project-modal-close-backdrop');
  const projectModalDismissBtn = document.getElementById('project-modal-dismiss-btn');
  const modalIcon = document.getElementById('project-modal-icon');
  const modalCategory = document.getElementById('project-modal-category');
  const modalTitle = document.getElementById('project-modal-title');
  const modalContent = document.getElementById('project-modal-body-content');

  const detailButtons = document.querySelectorAll('.btn-project-detail');

  detailButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute('data-project-target');
      const data = PROJECT_DETAILS[targetId];

      if (data && projectModal) {
        modalIcon.textContent = data.icon;
        modalCategory.innerHTML = data.category;
        modalTitle.textContent = data.title;

        modalContent.innerHTML = `
          <div style="margin-bottom: 1.25rem;">
            <span style="font-family: var(--font-mono); font-size: 0.8rem; font-weight: 700; color: var(--accent-pink);">${data.company}</span>
            <p style="font-size: 1rem; color: var(--text-primary); margin-top: 0.5rem; line-height: 1.6;">${data.summary}</p>
          </div>

          <div style="background: var(--bg-primary); border-radius: var(--radius-md); padding: 1.25rem; margin-bottom: 1.25rem; border: 1px solid var(--border-light);">
            <h4 style="font-size: 0.88rem; font-weight: 700; color: var(--text-primary); margin-bottom: 0.4rem; font-family: var(--font-mono);">CONTEXT &amp; CHALLENGE</h4>
            <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.55;">${data.challenge}</p>
          </div>

          <div style="margin-bottom: 1.25rem;">
            <h4 style="font-size: 0.88rem; font-weight: 700; color: var(--text-primary); margin-bottom: 0.65rem; font-family: var(--font-mono);">KEY ACTIONS &amp; STRATEGY</h4>
            <ul style="padding-left: 1.25rem; font-size: 0.9rem; color: var(--text-secondary); line-height: 1.65;">
              ${data.actions.map(action => `<li style="margin-bottom: 0.35rem;">${action}</li>`).join('')}
            </ul>
          </div>

          <div style="margin-bottom: 1.25rem;">
            <h4 style="font-size: 0.88rem; font-weight: 700; color: var(--text-primary); margin-bottom: 0.5rem; font-family: var(--font-mono);">TOOLS USED</h4>
            <div style="display: flex; flex-wrap: wrap; gap: 0.4rem;">
              ${data.tools.map(tool => `<span style="font-family: var(--font-mono); font-size: 0.74rem; background: var(--bg-secondary); padding: 0.25rem 0.6rem; border-radius: 4px; color: var(--text-primary);">${tool}</span>`).join('')}
            </div>
          </div>

          <div style="border-top: 1px solid var(--border-light); padding-top: 1rem;">
            <h4 style="font-size: 0.88rem; font-weight: 700; color: var(--accent-pink); margin-bottom: 0.3rem; font-family: var(--font-mono);">OUTCOME &amp; IMPACT</h4>
            <p style="font-size: 0.92rem; color: var(--text-primary); font-weight: 600;">${data.impact}</p>
          </div>
        `;

        projectModal.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeProjectModal() {
    if (projectModal) {
      projectModal.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  projectModalCloseBtn?.addEventListener('click', closeProjectModal);
  projectModalBackdrop?.addEventListener('click', closeProjectModal);
  projectModalDismissBtn?.addEventListener('click', closeProjectModal);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal?.classList.contains('open')) {
      closeProjectModal();
    }
  });
}

/* ==========================================================================
   7. CHATBOT: ASK MARINA AI (REGLAS ESTRICTAS RAG + BILINGÜE ES/EN)
   ========================================================================== */
const MARINA_RAG_FICHAS = [
  {
    id: 'PROFILE-01',
    tags: ['marina', 'quien es', 'perfil', 'sobre ella', 'about', 'who is', 'profile', 'summary', 'overview', 'resumen'],
    es: `<strong>Marina Mateos</strong> es profesional de Marketing y CRM con experiencia en automoción, educación y retail. Combina apoyo a campañas, gestión y seguimiento de leads, formación CRM para concesionarios y análisis de datos (Power BI). El CV destaca un perfil comercial, orientado a las relaciones y práctico.`,
    en: `<strong>Marina Mateos</strong> is a Marketing &amp; CRM professional with experience across automotive, education, and retail. She combines campaign support, lead management, dealer network CRM training, and data analysis (Power BI). Her CV highlights a commercially minded, relationship-focused, and hands-on profile.`
  },
  {
    id: 'EXP-IVECO',
    tags: ['iveco', 'concesionarios', 'dealer', 'automocion', 'trabajo actual', 'puesto actual', 'current role', 'automotive'],
    es: `En <strong>IVECO Group</strong> (junio 2026 – actualidad según el CV), Marina trabaja en <strong>Digital Marketing &amp; CRM</strong>:<br>• Imparte formación CRM a la red de concesionarios para mantener registros y seguimientos consistentes.<br>• Supervisa la calidad y el cumplimiento de datos de clientes.<br>• Crea y mantiene paneles <strong>Power BI</strong> para seguir KPI y apoyar campañas digitales.<br><em>Nota: El CV describe sus funciones, pero no incluye métricas cuantificadas de resultados.</em>`,
    en: `At <strong>IVECO Group</strong> (June 2026 – present per her CV), Marina works in <strong>Digital Marketing &amp; CRM</strong>:<br>• Delivers CRM training across the dealership network to standardize workflows and records.<br>• Monitors customer data quality and compliance.<br>• Builds and maintains <strong>Power BI</strong> dashboards to track KPIs and support digital campaigns.<br><em>Note: The CV documents her responsibilities without quantified outcome metrics.</em>`
  },
  {
    id: 'EXP-OTHER',
    tags: ['experiencia', 'carrefour', 'ad education', 'freelance', 'luzdostres', 'practicas', 'experience', 'career', 'intern', 'retail'],
    es: `Además de IVECO Group, su trayectoria documentada incluye:<br>• <strong>AD Education</strong> (feb–may 2026): Marketing &amp; CRM Intern (segmentación y email en HubSpot, eventos como <em>CES Photography Exhibition 2026</em>, <em>The Next You Vol. II</em> y <em>Clase Zero 2026</em>).<br>• <strong>Carrefour Spain</strong> (sep 2025–feb 2026): Category Manager Intern en Dairy (análisis de ventas, precios y stock con Excel, SQL y Python).<br>• <strong>Freelance Content Creator</strong> (abr 2025–actualidad): Creación de contenido digital adaptado al briefing.<br>• <strong>LuzDosTres</strong> (sep–dic 2023): Promotions Intern (promoción presencial y captación de leads).`,
    en: `Alongside IVECO Group, her documented experience includes:<br>• <strong>AD Education</strong> (Feb–May 2026): Marketing &amp; CRM Intern (HubSpot segmentation/email campaigns, event promotion for <em>CES Photography Exhibition 2026</em>, <em>The Next You Vol. II</em>, and <em>Clase Zero 2026</em>).<br>• <strong>Carrefour Spain</strong> (Sep 2025–Feb 2026): Category Manager Intern, Dairy (sales, pricing, and inventory analysis using Excel, SQL, and Python).<br>• <strong>Freelance Content Creator</strong> (Apr 2025–present): Audience-focused digital content tailored to client briefs.<br>• <strong>LuzDosTres</strong> (Sep–Dec 2023): Promotions Intern (face-to-face brand promotion and lead generation).`
  },
  {
    id: 'SKILL-TOOLS',
    tags: ['python', 'sql', 'power bi', 'excel', 'hubspot', 'herramientas', 'datos', 'nivel', 'tools', 'data', 'bi', 'analytics', 'software'],
    es: `El CV documenta el uso práctico de estas herramientas, aunque <strong>no especifica niveles formales de dominio</strong> (no permite afirmar si es experta o avanzada):<br>• <strong>Power BI:</strong> Creación y mantenimiento de paneles de KPI en IVECO.<br>• <strong>Excel, SQL y Python:</strong> Análisis de ventas, precios, inventario y rendimiento de producto en Carrefour.<br>• <strong>HubSpot:</strong> Listas segmentadas y campañas de email en AD Education.`,
    en: `Her CV documents practical use of these tools, though <strong>it does not specify formal proficiency levels</strong>:<br>• <strong>Power BI:</strong> Building and maintaining KPI dashboards at IVECO.<br>• <strong>Excel, SQL &amp; Python:</strong> Analysing sales, pricing, inventory, and product performance at Carrefour.<br>• <strong>HubSpot:</strong> Segmented contact lists and email campaigns at AD Education.`
  },
  {
    id: 'EDU-01',
    tags: ['estudios', 'universidad', 'esic', 'eude', 'perth', 'erasmus', 'australia', 'grado', 'master', 'education', 'degree', 'study', 'university'],
    es: `Su formación académica según el CV es:<br>• <strong>Bachelor's Degree in Marketing:</strong> ESIC University, Madrid (2022–2026, completado).<br>• <strong>Higher-Level Qualification in Data Science:</strong> ESIC University (completada en 2026; el CV conserva esta denominación sin detallar equivalencia oficial a grado).<br>• <strong>Intercambio Erasmus+:</strong> Edith Cowan University, Perth (2025) — asignaturas de negociación, gestión de proyectos y comportamiento organizacional.<br>• <strong>Diplomas en EUDE Business School (2026):</strong> Ciberseguridad y CX (completado) y Comunicación Digital y Redes Sociales (en curso según el CV).`,
    en: `Her academic background per her CV includes:<br>• <strong>Bachelor’s Degree in Marketing:</strong> ESIC University, Madrid (2022–2026, completed).<br>• <strong>Higher-Level Qualification in Data Science:</strong> ESIC University (completed 2026; kept under its original CV title).<br>• <strong>Erasmus+ Exchange Scholarship:</strong> Edith Cowan University, Perth (2025) — Negotiation, Project Management, and Organisational Behaviour.<br>• <strong>EUDE Business School Diplomas (2026):</strong> Cybersecurity &amp; CX (completed) and Digital Communication &amp; Social Media (in progress per CV).`
  },
  {
    id: 'LANG-CERT',
    tags: ['idiomas', 'ingles', 'toefl', 'certificaciones', 'azure', 'lvmh', 'languages', 'english', 'spanish', 'certifications'],
    es: `• <strong>Idiomas:</strong> Español (nativo), Gallego (nativo), Inglés (C2 — se menciona TOEFL iBT, aunque el CV no indica la puntuación), Portugués (B2) y Francés (B1).<br>• <strong>Certificaciones:</strong> Microsoft Azure Fundamentals (AZ-900), Microsoft Office Specialist Certificate e Inside LVMH Branding Certificate.`,
    en: `• <strong>Languages:</strong> Spanish (native), Galician (native), English (C2 — TOEFL iBT is cited, though no score is listed), Portuguese (B2), and French (B1).<br>• <strong>Certifications:</strong> Microsoft Azure Fundamentals (AZ-900), Microsoft Office Specialist Certificate, and Inside LVMH Branding Certificate.`
  },
  {
    id: 'INFER-FIT',
    tags: ['interesa', 'encaje', 'puesto', 'rol', 'crm', 'analitica', 'fit', 'interest', 'suitable', 'role', 'job'],
    es: `<strong>Inferencia basada en su trayectoria:</strong> Por su experiencia en CRM (IVECO y AD Education) y su formación en Marketing, Data Science y CX, parece razonable que le interesen puestos junior o <em>early-career</em> en Marketing/CRM, marketing operations, analítica o experiencia de cliente. No obstante, el CV no recoge preferencias confirmadas y habría que validarlo directamente con ella.`,
    en: `<strong>Inference based on her background:</strong> Given her CRM experience (IVECO and AD Education) and studies in Marketing, Data Science, and CX, it seems reasonable that junior or early-career roles in Marketing/CRM, marketing operations, analytics, or customer experience could align with her profile. However, her CV does not state confirmed preferences, so this should be verified directly with Marina.`
  },
  {
    id: 'CONTACT-01',
    tags: ['contacto', 'correo', 'email', 'linkedin', 'ubicacion', 'darwin', 'contact', 'reach', 'location'],
    es: `El CV indica ubicación en <strong>Darwin, NT</strong>. Puedes contactar con ella por correo en <a href="mailto:marinamatlop@gmail.com" style="color: var(--accent-pink); font-weight: 700;">marinamatlop@gmail.com</a> o a través de <a href="https://www.linkedin.com/in/marina-mateos-369342293" target="_blank" rel="noopener" style="color: var(--accent-pink); font-weight: 700;">LinkedIn</a>.`,
    en: `Her CV lists her location as <strong>Darwin, NT</strong>. You can reach her at <a href="mailto:marinamatlop@gmail.com" style="color: var(--accent-pink); font-weight: 700;">marinamatlop@gmail.com</a> or via <a href="https://www.linkedin.com/in/marina-mateos-369342293" target="_blank" rel="noopener" style="color: var(--accent-pink); font-weight: 700;">LinkedIn</a>.`
  }
];

function initChatbot() {
  const launcher = document.getElementById('chat-launcher-btn');
  const chatWindow = document.getElementById('chat-window');
  const chatCloseBtn = document.getElementById('chat-close-btn');
  const chatResetBtn = document.getElementById('chat-reset-btn');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input-field');
  const messagesContainer = document.getElementById('chat-messages-container');
  const typingIndicator = document.getElementById('chat-typing-indicator');
  const heroChatBtn = document.getElementById('open-chat-hero-btn');
  const chips = document.querySelectorAll('.chat-chip');

  let isOpen = false;

  function toggleChat(forceState) {
    isOpen = typeof forceState === 'boolean' ? forceState : !isOpen;
    if (isOpen) {
      chatWindow.classList.add('open');
      launcher.setAttribute('aria-expanded', 'true');
      setTimeout(() => chatInput?.focus(), 200);
    } else {
      chatWindow.classList.remove('open');
      launcher.setAttribute('aria-expanded', 'false');
    }
  }

  launcher?.addEventListener('click', () => toggleChat());
  chatCloseBtn?.addEventListener('click', () => toggleChat(false));
  heroChatBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    toggleChat(true);
  });

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const query = chip.getAttribute('data-query');
      if (query) handleUserMessage(query);
    });
  });

  chatForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const message = chatInput.value.trim();
    if (message) {
      handleUserMessage(message);
      chatInput.value = '';
    }
  });

  chatResetBtn?.addEventListener('click', () => {
    messagesContainer.innerHTML = `
      <div class="chat-msg bot-msg">
        <div class="msg-avatar">✦</div>
        <div class="msg-bubble">
          <p><strong>Hello! / ¡Hola!</strong> 👋</p>
          <p>Ask me in English or Spanish about Marina's CV, experience at <strong>IVECO Group</strong>, studies at <strong>ESIC &amp; Perth</strong>, or tools (<strong>Power BI, SQL &amp; Python</strong>).</p>
          <span class="msg-time">Just now</span>
        </div>
      </div>
    `;
  });

  function handleUserMessage(userText) {
    appendMessage(userText, 'user');
    typingIndicator.classList.add('active');
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    setTimeout(() => {
      typingIndicator.classList.remove('active');
      const botResponse = generateRAGAnswer(userText);
      appendMessage(botResponse, 'bot');
    }, 450);
  }

  function appendMessage(htmlContent, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg ${sender}-msg`;
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (sender === 'user') {
      const div = document.createElement('div');
      div.textContent = htmlContent;
      msgDiv.innerHTML = `<div class="msg-bubble"><p>${div.innerHTML}</p><span class="msg-time">${timeStr}</span></div>`;
    } else {
      msgDiv.innerHTML = `<div class="msg-avatar">✦</div><div class="msg-bubble"><div>${htmlContent}</div><span class="msg-time">${timeStr}</span></div>`;
    }

    messagesContainer.appendChild(msgDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  function detectSpanish(text) {
    return /[áéíóúñ¿¡]|\b(que|qué|como|cómo|donde|dónde|cual|cuál|cuanto|cuánto|tiene|sabe|estudios|experiencia|idiomas|salario|disponibilidad|mudarse|hola|sobre|ella)\b/i.test(text);
  }

  function generateRAGAnswer(input) {
    const normalized = input.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const isEs = detectSpanish(input);

    const missingDataPatterns = [
      { regex: /(salario|sueldo|salary|compensation|pay)/, es: 'su expectativa salarial', en: 'salary expectations' },
      { regex: /(disponibilidad|incorporacion|empezar|available|availability|start date)/, es: 'su fecha de incorporación o disponibilidad', en: 'her availability or start date' },
      { regex: /(mudar|mudarse|viajar|movilidad|relocate|relocation|visa|visado|permiso)/, es: 'su disponibilidad para mudarse o situación de visado', en: 'her willingness to relocate or work authorization' },
      { regex: /(logros|metricas|porcentaje|roi|ventas|metrics|kpi results|achievements)/, es: 'resultados cuantificados o métricas de negocio', en: 'quantified campaign or business metrics' },
      { regex: /(cuantos anos|anos de experiencia|years of experience)/, es: 'un cómputo cerrado de años a tiempo completo (sus experiencias desde septiembre de 2023 incluyen prácticas, trabajo freelance y su puesto actual con periodos solapados)', en: 'a single full-time year count (her roles since September 2023 include internships, freelance work, and her current role with overlapping periods)' }
    ];

    for (const item of missingDataPatterns) {
      if (item.regex.test(normalized)) {
        return isEs
          ? `El CV no especifica ${item.es}. Lo que sí confirma es su trayectoria actual en IVECO Group (desde junio de 2026) y su ubicación en Darwin, NT. Habría que confirmarlo directamente con Marina para dar una respuesta definitiva.`
          : `The CV does not specify ${item.en}. What it does confirm is her current role at IVECO Group (since June 2026) and her location in Darwin, NT. This would need to be confirmed directly with Marina.`;
      }
    }

    let bestMatches = [];
    for (const ficha of MARINA_RAG_FICHAS) {
      let score = 0;
      for (const tag of ficha.tags) {
        if (normalized.includes(tag)) score += tag.length;
      }
      if (score > 0) bestMatches.push({ ficha, score });
    }

    bestMatches.sort((a, b) => b.score - a.score);

    if (bestMatches.length > 0) {
      const selected = bestMatches.slice(0, 2).map(m => isEs ? m.ficha.es : m.ficha.en);
      return selected.join('<br><br>');
    }

    return isEs
      ? `El CV no especifica ese detalle concreto. Lo que sí confirma es su perfil en Marketing, CRM y análisis de datos (IVECO Group, AD Education, Carrefour y formación en ESIC). Habría que confirmarlo directamente con Marina en <a href="mailto:marinamatlop@gmail.com" style="color: var(--accent-pink); font-weight: 700;">marinamatlop@gmail.com</a>.`
      : `The CV does not specify that detail. What it does confirm is her background in Marketing, CRM, and data analytics (IVECO Group, AD Education, Carrefour, and ESIC University). Please confirm directly with Marina at <a href="mailto:marinamatlop@gmail.com" style="color: var(--accent-pink); font-weight: 700;">marinamatlop@gmail.com</a>.`;
  }
}

/* ==========================================================================
   8. CONTACT FORM & CLIPBOARD COPY
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('portfolio-contact-form');
  const feedback = document.getElementById('form-feedback');
  const copyBtn = document.getElementById('copy-email-btn');
  const copyBtnText = document.getElementById('copy-btn-text');

  copyBtn?.addEventListener('click', () => {
    const email = 'marinamatlop@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
      copyBtnText.textContent = 'Copied!';
      showToast('Copied marinamatlop@gmail.com to clipboard');
      setTimeout(() => {
        copyBtnText.textContent = 'Copy';
      }, 2500);
    }).catch(() => {
      showToast('Email: marinamatlop@gmail.com');
    });
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');

    [nameInput, emailInput, subjectInput, messageInput].forEach(inp => {
      inp.parentElement.classList.remove('has-error');
    });

    if (!nameInput.value.trim()) {
      nameInput.parentElement.classList.add('has-error');
      isValid = false;
    }

    if (!emailInput.value.trim() || !validateEmail(emailInput.value)) {
      emailInput.parentElement.classList.add('has-error');
      isValid = false;
    }

    if (!subjectInput.value.trim()) {
      subjectInput.parentElement.classList.add('has-error');
      isValid = false;
    }

    if (!messageInput.value.trim()) {
      messageInput.parentElement.classList.add('has-error');
      isValid = false;
    }

    if (isValid) {
      const subject = encodeURIComponent(`[Portfolio Inquiry] ${subjectInput.value.trim()}`);
      const body = encodeURIComponent(
        `Hi Marina,\n\n${messageInput.value.trim()}\n\nFrom: ${nameInput.value.trim()} (${emailInput.value.trim()})`
      );

      feedback.className = 'form-feedback-alert success';
      feedback.textContent = 'Thank you! Opening your email client to send this message directly to marinamatlop@gmail.com...';
      feedback.style.display = 'block';

      setTimeout(() => {
        window.location.href = `mailto:marinamatlop@gmail.com?subject=${subject}&body=${body}`;
        form.reset();
      }, 800);
    }
  });

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast-item';
  toast.innerHTML = `<span>✓</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.4s ease';
    setTimeout(() => toast.remove(), 400);
  }, 2600);
}

/* ==========================================================================
   9. DARWIN, NT LIVE LOCAL TIME CLOCK
   ========================================================================== */
function initDarwinTime() {
  const darwinIndicator = document.getElementById('darwin-time-indicator');
  const cardDarwinTime = document.getElementById('card-darwin-time');

  function updateClock() {
    try {
      const now = new Date();
      const options = {
        timeZone: 'Australia/Darwin',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      };
      const formatter = new Intl.DateTimeFormat([], options);
      const darwinTime = formatter.format(now);

      if (darwinIndicator) {
        darwinIndicator.textContent = `Darwin Time: ${darwinTime} (ACST)`;
      }
      if (cardDarwinTime) {
        cardDarwinTime.textContent = `Darwin Local Time: ${darwinTime} (ACST)`;
      }
    } catch (e) {
      if (darwinIndicator) darwinIndicator.textContent = 'Darwin, NT (ACST UTC+9:30)';
    }
  }

  updateClock();
  setInterval(updateClock, 30000);
}
