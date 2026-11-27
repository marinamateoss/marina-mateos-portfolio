/**
 * MARINA MATEOS — PORTFOLIO INTERACTIVE CONTROLLER
 * High-performance, zero-dependency ES6 application
 * Features:
 * - Homepage Video Player with custom controls & preview image
 * - Smooth navigation & active section highlighting
 * - Floating Back to Top button
 * - Bilingual RAG-inspired AI Chatbot grounded strictly in CV_Marina_Mateos.pdf
 * - CV preview modal & direct download
 * - Interactive project showcase with case studies
 * - Live Darwin, NT (ACST) clock
 * - Cute section-aware custom cursors for desktop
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
  initCustomCursors();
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

  // Scroll event for top progress bar & timeline fill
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

  // Pill navbar elevation on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      pillNav?.classList.add('nav-scrolled');
    } else {
      pillNav?.classList.remove('nav-scrolled');
    }
  }, { passive: true });

  // Smooth scroll with proper offset compensation for all hash links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 82;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // Active section indicator using IntersectionObserver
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

  // Mobile Drawer Controls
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

  // Media Switcher Tabs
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

      // Pause video when switching to photo
      if (video && !video.paused) {
        video.pause();
      }
    }
  }

  tabVideo?.addEventListener('click', () => setMediaView('video'));
  tabPhoto?.addEventListener('click', () => setMediaView('photo'));

  // Hero "Watch Video Intro" CTA Button
  heroWatchBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    setMediaView('video');

    // Smooth scroll to video on mobile if needed
    if (window.innerWidth < 1024) {
      viewVideo?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    if (video) {
      if (video.paused) {
        video.play().then(() => {
          overlayPlayBtn?.classList.add('is-playing');
          updatePlayIcons(true);
        }).catch(() => {
          // Fallback if browser requires unmuted interaction
          video.muted = true;
          video.play();
        });
      }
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

  // Play button clicks
  overlayPlayBtn?.addEventListener('click', togglePlay);
  ctrlPlayBtn?.addEventListener('click', togglePlay);
  video.addEventListener('click', togglePlay);

  video.addEventListener('play', () => updatePlayIcons(true));
  video.addEventListener('pause', () => updatePlayIcons(false));
  video.addEventListener('ended', () => {
    updatePlayIcons(false);
    if (scrubberFill) scrubberFill.style.width = '100%';
  });

  // Time formatting helper
  function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  // Progress Bar updates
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

  // Scrubber seeking
  scrubberTrack?.addEventListener('click', (e) => {
    const rect = scrubberTrack.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    if (video.duration) {
      video.currentTime = pos * video.duration;
    }
  });

  // Mute / Unmute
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

  // Fullscreen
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

  // Modal Tab Switching (PDF Embed vs Structured Clean Text)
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

  // Project Modal Handling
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
   7. CHATBOT: ASK MARINA AI — RAG-grounded Bilingual Assistant (EN / ES)
   Grounded strictly in CV_Marina_Mateos.pdf & Asistente_Virtual_Marina_Mateos_RAG.pdf
   ========================================================================== */
const MARINA_RAG_CHUNKS = [
  {
    id: 'greeting',
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'hola', 'buenas', 'buenos dias', 'buenas tardes', 'saludos'],
    en: `Hi! 👋 I'm Marina's virtual assistant. Ask me anything about her experience at <strong>IVECO Group</strong>, <strong>AD Education</strong>, or <strong>Carrefour</strong>, her studies at <strong>ESIC</strong> and <strong>Perth (ECU)</strong>, or her tools like <strong>Power BI, SQL &amp; Python</strong>!`,
    es: `¡Hola! 👋 Soy el asistente virtual de Marina. Puedes preguntarme sobre su experiencia en <strong>IVECO Group</strong>, <strong>AD Education</strong> o <strong>Carrefour</strong>, sus estudios en <strong>ESIC</strong> y <strong>Perth (ECU)</strong>, o sus herramientas como <strong>Power BI, SQL y Python</strong>.`
  },
  {
    id: 'thanks',
    keywords: ['thank you', 'thanks', 'thx', 'gracias', 'muchas gracias', 'genial', 'perfecto', 'awesome', 'great'],
    en: `You're welcome! 🌸 Feel free to ask anything else about Marina's background, or reach her directly via the Contact section if you'd like to connect.`,
    es: `¡De nada! 🌸 Si tienes cualquier otra pregunta sobre la trayectoria de Marina, dime sin problema, o puedes escribirle directamente desde la sección de Contacto.`
  },
  {
    id: 'profile',
    keywords: ['tell me about marina', 'who is marina', 'about marina', 'profile', 'summary', 'overview', 'marina mateos', 'introduce', 'quien es marina', 'hablame de marina', 'resumen', 'perfil profesional', 'sobre marina'],
    en: `<strong>Marina Mateos</strong> is a <strong>Marketing &amp; CRM professional</strong> based in <strong>Darwin, NT</strong>.<br><br>
    • <strong>Current Role:</strong> Digital Marketing &amp; CRM at <strong>IVECO Group</strong> (Jun 2026–present per CV).<br>
    • <strong>Experience sectors:</strong> Automotive (IVECO), education (AD Education), retail (Carrefour Spain), freelance content creation, and field promotions (LuzDosTres).<br>
    • <strong>Education:</strong> Bachelor's Degree in Marketing &amp; Higher-Level Qualification in Data Science (ESIC University, 2022–2026), plus an Erasmus+ exchange in <strong>Perth, Australia</strong> (2025).<br>
    • <strong>Approach:</strong> Commercially minded, relationship-focused, and hands-on, combining campaign creativity with CRM workflows and Power BI/data analysis.`,
    es: `<strong>Marina Mateos</strong> es una profesional de <strong>Marketing y CRM</strong> ubicada en <strong>Darwin, NT (Australia)</strong>.<br><br>
    • <strong>Puesto actual:</strong> Digital Marketing &amp; CRM en <strong>IVECO Group</strong> (junio 2026–actualidad según su CV).<br>
    • <strong>Sectores de experiencia:</strong> Automoción (IVECO), educación (AD Education), retail (Carrefour España), creación de contenido freelance y promoción de marca (LuzDosTres).<br>
    • <strong>Formación:</strong> Grado en Marketing y cualificación de nivel superior en Data Science en <strong>ESIC University</strong> (2022–2026), más un intercambio Erasmus+ en <strong>Perth, Australia</strong> (2025).<br>
    • <strong>Enfoque:</strong> Comercial, orientado a las relaciones y práctico, combinando campañas creativas, CRM y análisis de datos con Power BI.`
  },
  {
    id: 'iveco',
    keywords: ['iveco', 'dealer', 'dealership', 'concesionarios', 'commercial vehicles', 'current role', 'current job', 'logros', 'achievements', 'puesto actual', 'trabaja ahora'],
    en: `At <strong>IVECO Group</strong> (Jun 2026–present per CV), Marina works in <strong>Digital Marketing &amp; CRM</strong>:<br><br>
    • Delivers <strong>CRM training</strong> to the dealership network to support consistent workflows, customer records, and follow-up.<br>
    • Analyses CRM and customer data, monitoring <strong>data quality and compliance</strong> and identifying gaps and opportunities across the network.<br>
    • Builds and maintains <strong>Power BI dashboards</strong> to track KPIs and improve reporting visibility.<br>
    • Contributes to <strong>digital marketing campaigns</strong> and customer communications to support brand visibility and engagement, reviewing campaign performance for improvement opportunities.<br><br>
    <em>Note: The CV documents her responsibilities and contributions, but does not state quantified business metrics (such as % growth or ROI).</em>`,
    es: `En <strong>IVECO Group</strong> (junio 2026–actualidad según el CV), Marina trabaja en <strong>Digital Marketing &amp; CRM</strong>:<br><br>
    • Imparte <strong>formación CRM</strong> a la red de concesionarios para apoyar el uso de flujos de trabajo y el mantenimiento consistente de registros y seguimientos.<br>
    • Analiza datos CRM y de clientes, supervisa la <strong>calidad y el cumplimiento de datos</strong> e identifica brechas y oportunidades en la red.<br>
    • Crea y mantiene <strong>paneles en Power BI</strong> para seguir KPIs y mejorar la visibilidad de los informes.<br>
    • Contribuye a <strong>campañas digitales</strong> y comunicaciones con clientes, revisando el rendimiento para detectar mejoras en alcance, engagement y leads.<br><br>
    <em>Nota: El CV describe sus responsabilidades y contribuciones, pero no incluye métricas cuantificadas de resultados (como porcentajes o ROI).</em>`
  },
  {
    id: 'ad-education',
    keywords: ['ad education', 'photography exhibition', 'ces photography', 'next you', 'clase zero', 'hubspot', 'email campaigns', 'eventos', 'exposiciones'],
    en: `At <strong>AD Education</strong> (Feb–May 2026) as Marketing &amp; CRM Intern, Marina:<br><br>
    • Built <strong>segmented contact lists</strong> and supported <strong>HubSpot email campaigns</strong>, CRM communications, lead generation, and event follow-up.<br>
    • Supported social media content, copywriting, and event promotion for <em>CES Photography Exhibition 2026</em>, <em>The Next You Vol. II</em>, and <em>Clase Zero 2026</em>.<br>
    • Assisted with paid-media monitoring, lead tracking, and performance reporting to identify optimisation opportunities.`,
    es: `En <strong>AD Education</strong> (febrero–mayo 2026) como Marketing &amp; CRM Intern, Marina:<br><br>
    • Creó <strong>listas de contactos segmentadas</strong> y apoyó campañas de email en <strong>HubSpot</strong>, comunicaciones CRM, generación de leads y seguimiento de eventos.<br>
    • Apoyó contenidos para redes sociales, copywriting y promoción de eventos para <em>CES Photography Exhibition 2026</em>, <em>The Next You Vol. II</em> y <em>Clase Zero 2026</em>.<br>
    • Colaboró en el seguimiento de paid media, control de leads e informes de rendimiento para detectar oportunidades de optimización.`
  },
  {
    id: 'carrefour',
    keywords: ['carrefour', 'category manager', 'dairy', 'lacteos', 'retail', 'supermarket', 'stock', 'inventory', 'inventario', 'demand forecasting', 'prevision', 'assortment', 'surtido'],
    en: `At <strong>Carrefour Spain</strong> (Sep 2025–Feb 2026) as Category Manager Intern (Dairy), Marina:<br><br>
    • Analysed sales, pricing, inventory, and product performance using <strong>Excel, SQL, and Python</strong> to identify trends and growth opportunities.<br>
    • Supported category dashboards and KPI reporting, demand forecasting, stock optimisation, and assortment decisions.<br>
    • Contributed to promotion planning, supplier performance monitoring, and competitor and market research.<br><br>
    <em>The CV documents these functions without stating quantified business results.</em>`,
    es: `En <strong>Carrefour España</strong> (septiembre 2025–febrero 2026) como Category Manager Intern (Lácteos), Marina:<br><br>
    • Analizó ventas, precios, inventario y rendimiento de productos con <strong>Excel, SQL y Python</strong> para detectar tendencias y oportunidades.<br>
    • Apoyó paneles de categoría, informes KPI, previsión de demanda, optimización de stock y decisiones de surtido.<br>
    • Contribuyó a la planificación promocional, seguimiento de proveedores e investigación de mercado y competencia.<br><br>
    <em>El CV describe estas funciones sin incluir cifras de resultados cuantificados.</em>`
  },
  {
    id: 'freelance',
    keywords: ['freelance', 'content creator', 'independent', 'creadora de contenido', 'autonoma', 'briefing', 'brief'],
    en: `As an independent <strong>Freelance Content Creator</strong> (Apr 2025–present per CV), Marina creates audience-focused digital content and adapts messaging and creative execution to each client brief.`,
    es: `Como <strong>Freelance Content Creator</strong> independiente (abril 2025–actualidad según el CV), Marina crea contenido digital orientado a la audiencia y adapta el mensaje y la ejecución creativa al briefing de cada cliente.`
  },
  {
    id: 'luzdostres',
    keywords: ['luzdostres', 'luz dos tres', 'promotions', 'face-to-face', 'presencial', 'field marketing'],
    en: `At <strong>LuzDosTres</strong> (Sep–Dec 2023) as Promotions Intern, Marina delivered face-to-face brand promotion, engaged prospective customers, generated leads, and coordinated qualified-lead follow-up with the sales team.`,
    es: `En <strong>LuzDosTres</strong> (septiembre–diciembre 2023) como Promotions Intern, Marina realizó promoción presencial de marca, interactuó con clientes potenciales, generó leads y coordinó el seguimiento de leads cualificados con el equipo comercial.`
  },
  {
    id: 'all-experience',
    keywords: ['marketing experience', 'what marketing', 'career', 'work history', 'professional experience', 'experiencia', 'trayectoria', 'trabajos', 'puestos', 'empresas'],
    en: `Marina's CV documents experience across five roles since September 2023:<br><br>
    1. <strong>IVECO Group</strong> — Digital Marketing &amp; CRM (Jun 2026–present)<br>
    2. <strong>AD Education</strong> — Marketing &amp; CRM Intern (Feb–May 2026)<br>
    3. <strong>Carrefour Spain</strong> — Category Manager Intern, Dairy (Sep 2025–Feb 2026)<br>
    4. <strong>Independent</strong> — Freelance Content Creator (Apr 2025–present)<br>
    5. <strong>LuzDosTres</strong> — Promotions Intern (Sep–Dec 2023)<br><br>
    <em>Note: Some periods overlap, so it is more accurate to review her responsibilities and dates than to sum them as full-time equivalent years.</em>`,
    es: `El CV de Marina recoge cinco experiencias desde septiembre de 2023:<br><br>
    1. <strong>IVECO Group</strong> — Digital Marketing &amp; CRM (junio 2026–actualidad)<br>
    2. <strong>AD Education</strong> — Marketing &amp; CRM Intern (febrero–mayo 2026)<br>
    3. <strong>Carrefour España</strong> — Category Manager Intern, Dairy (septiembre 2025–febrero 2026)<br>
    4. <strong>Independiente</strong> — Freelance Content Creator (abril 2025–actualidad)<br>
    5. <strong>LuzDosTres</strong> — Promotions Intern (septiembre–diciembre 2023)<br><br>
    <em>Nota: Algunos periodos se solapan, por lo que es más preciso resumir sus funciones y fechas que sumarlos como años equivalentes a tiempo completo.</em>`
  },
  {
    id: 'python',
    keywords: ['python', 'cuanto sabe de python', 'sabe python', 'programacion', 'programming'],
    en: `The CV confirms that Marina used <strong>Python</strong> at <strong>Carrefour Spain</strong> to analyse sales, pricing, inventory, and product performance.<br><br>
    <em>It does not specify a formal proficiency level, so it cannot be claimed that she is an expert programmer without confirming with her.</em>`,
    es: `El CV confirma que Marina utilizó <strong>Python</strong> en <strong>Carrefour España</strong> para analizar ventas, precios, inventario y rendimiento de productos.<br><br>
    <em>No especifica su nivel formal de dominio, por lo que no permite afirmar un nivel experto sin confirmarlo con ella.</em>`
  },
  {
    id: 'powerbi',
    keywords: ['power bi', 'powerbi', 'dashboards', 'paneles', 'kpi', 'reporting', 'business intelligence'],
    en: `At <strong>IVECO Group</strong>, Marina builds and maintains <strong>Power BI dashboards</strong> to track KPIs and improve reporting visibility. She also supported category dashboards and KPI reporting at <strong>Carrefour Spain</strong>.<br><br>
    <em>This is documented hands-on experience; the CV does not specify a formal proficiency level.</em>`,
    es: `En <strong>IVECO Group</strong>, Marina crea y mantiene <strong>paneles Power BI</strong> para seguir KPIs y dar visibilidad a los informes. También apoyó paneles de categoría e informes KPI en <strong>Carrefour España</strong>.<br><br>
    <em>Es experiencia práctica documentada; el CV no indica un nivel formal de dominio.</em>`
  },
  {
    id: 'sql',
    keywords: ['sql', 'database', 'bases de datos', 'querying', 'consultas'],
    en: `Marina used <strong>SQL</strong> at <strong>Carrefour Spain</strong> to analyse sales, pricing, inventory, and product performance.<br><br>
    <em>The CV confirms practical use in retail analysis, without specifying a formal proficiency level.</em>`,
    es: `Marina utilizó <strong>SQL</strong> en <strong>Carrefour España</strong> para analizar ventas, precios, inventario y rendimiento de productos.<br><br>
    <em>El CV confirma su uso práctico, sin detallar un nivel formal de dominio.</em>`
  },
  {
    id: 'excel',
    keywords: ['excel', 'mos', 'microsoft office specialist', 'hojas de calculo'],
    en: `Marina holds the <strong>Microsoft Office Specialist Certificate</strong> and used <strong>Excel</strong> at <strong>Carrefour Spain</strong> to analyse sales, pricing, inventory, and product performance.`,
    es: `Marina cuenta con el certificado <strong>Microsoft Office Specialist</strong> y utilizó <strong>Excel</strong> en <strong>Carrefour España</strong> para analizar ventas, precios, inventario y rendimiento de productos.`
  },
  {
    id: 'data-tools',
    keywords: ['data tools', 'tools', 'software', 'herramientas', 'tecnologias', 'stack', 'programas'],
    en: `Documented tools and platforms in Marina's CV:<br><br>
    • <strong>BI &amp; Reporting:</strong> Power BI (dashboards &amp; KPIs at IVECO)<br>
    • <strong>Data Analysis:</strong> Excel, SQL &amp; Python (used at Carrefour)<br>
    • <strong>CRM &amp; Email:</strong> HubSpot (email campaigns &amp; segmentation at AD Education) + dealer CRM workflows at IVECO<br>
    • <strong>Cloud:</strong> Microsoft Azure Fundamentals (AZ-900 certification)<br><br>
    <em>Note: Using these tools in her roles does not by itself define an advanced/expert certification level unless stated.</em>`,
    es: `Herramientas documentadas en el CV de Marina:<br><br>
    • <strong>BI y Reporting:</strong> Power BI (paneles e informes KPI en IVECO)<br>
    • <strong>Análisis de datos:</strong> Excel, SQL y Python (usados en Carrefour)<br>
    • <strong>CRM y Email:</strong> HubSpot (campañas y segmentación en AD Education) y flujos CRM en IVECO<br>
    • <strong>Cloud:</strong> Certificación Microsoft Azure Fundamentals (AZ-900)<br><br>
    <em>Nota: El CV documenta el uso práctico de estas herramientas, sin especificar niveles formales de dominio.</em>`
  },
  {
    id: 'crm',
    keywords: ['crm', 'customer relationship', 'segmentacion', 'segmentation', 'lead follow', 'seguimiento de leads', 'concesionarios'],
    en: `Yes — Marina has documented CRM experience across two roles:<br><br>
    • <strong>IVECO Group:</strong> Delivers CRM training to the dealership network, analyses customer data, and monitors data quality and compliance.<br>
    • <strong>AD Education:</strong> Built segmented contact lists, supported HubSpot email campaigns, CRM communications, lead generation, and event follow-up.`,
    es: `Sí. Marina tiene experiencia documentada en CRM en dos empresas:<br><br>
    • <strong>IVECO Group:</strong> Imparte formación CRM a la red de concesionarios, analiza datos de clientes y supervisa la calidad y el cumplimiento de los registros.<br>
    • <strong>AD Education:</strong> Creó listas de contactos segmentadas y apoyó campañas de email en HubSpot, comunicaciones CRM, generación de leads y seguimiento de eventos.`
  },
  {
    id: 'education',
    keywords: ['education', 'degree', 'study', 'studied', 'university', 'esic', 'eude', 'estudios', 'estudiado', 'carrera', 'universidad', 'formacion', 'diploma', 'data science'],
    en: `Marina's education and professional development (per CV):<br><br>
    • <strong>Bachelor's Degree in Marketing</strong> — ESIC University, Madrid (2022–2026, completed)<br>
    • <strong>Higher-Level Qualification in Data Science</strong> — ESIC University (completed 2026; kept with original CV title as formal equivalence is not specified)<br>
    • <strong>Erasmus+ Exchange Scholarship</strong> — Edith Cowan University, Perth (2025; Negotiation, Project Management &amp; Organisational Behaviour)<br>
    • <strong>Cybersecurity &amp; Customer Experience (CX) Specialisation Diploma</strong> — EUDE Business School (Jun–Sep 2026, completed per CV)<br>
    • <strong>Digital Communication &amp; Social Media Specialisation Diploma</strong> — EUDE Business School (Sep–Dec 2026, in progress per CV)`,
    es: `Formación y desarrollo profesional de Marina (según su CV):<br><br>
    • <strong>Bachelor's Degree in Marketing</strong> — ESIC University, Madrid (2022–2026, completado)<br>
    • <strong>Higher-Level Qualification in Data Science</strong> — ESIC University (completada en 2026; el CV la recoge con esta denominación original sin equipararla a un grado universitario)<br>
    • <strong>Beca de intercambio Erasmus+</strong> — Edith Cowan University, Perth (2025; Negotiation, Project Management y Organisational Behaviour)<br>
    • <strong>Diploma de Especialización en Ciberseguridad y Experiencia de Cliente (CX)</strong> — EUDE Business School (jun–sep 2026, completado según el CV)<br>
    • <strong>Diploma de Especialización en Comunicación Digital y Redes Sociales</strong> — EUDE Business School (sep–dic 2026, en curso según el CV)`
  },
  {
    id: 'perth',
    keywords: ['perth', 'australia', 'edith cowan', 'ecu', 'erasmus', 'western australia', 'intercambio', 'exchange'],
    en: `In <strong>2025</strong>, Marina completed an <strong>Erasmus+ Exchange Scholarship</strong> at <strong>Edith Cowan University (ECU)</strong> in <strong>Perth, Western Australia</strong>.<br><br>
    • <strong>Subjects indicated in CV:</strong> Negotiation, Project Management, and Organisational Behaviour.<br>
    • She is also currently located in <strong>Darwin, NT, Australia</strong>.`,
    es: `En <strong>2025</strong>, Marina realizó un intercambio con beca <strong>Erasmus+</strong> en <strong>Edith Cowan University (ECU)</strong>, en <strong>Perth, Australia Occidental</strong>.<br><br>
    • <strong>Asignaturas indicadas en el CV:</strong> Negotiation (negociación), Project Management (gestión de proyectos) y Organisational Behaviour (comportamiento organizacional).<br>
    • Además, su ubicación actual indicada en el CV es <strong>Darwin, NT (Australia)</strong>.`
  },
  {
    id: 'languages',
    keywords: ['languages', 'speak', 'english', 'spanish', 'french', 'portuguese', 'galician', 'idiomas', 'habla', 'ingles', 'espanol', 'gallego', 'portugues', 'frances', 'toefl'],
    en: `According to her CV, Marina speaks <strong>5 languages</strong>:<br><br>
    • <strong>Spanish:</strong> Native<br>
    • <strong>Galician:</strong> Native<br>
    • <strong>English:</strong> C2 (TOEFL iBT listed; numeric score not stated in CV)<br>
    • <strong>Portuguese:</strong> B2<br>
    • <strong>French:</strong> B1`,
    es: `Según su CV, Marina habla <strong>5 idiomas</strong>:<br><br>
    • <strong>Español:</strong> Nativo<br>
    • <strong>Gallego:</strong> Nativo<br>
    • <strong>Inglés:</strong> C2 (menciona TOEFL iBT, aunque el CV no incluye la puntuación)<br>
    • <strong>Portugués:</strong> B2<br>
    • <strong>Francés:</strong> B1`
  },
  {
    id: 'certifications',
    keywords: ['certifications', 'certificates', 'certificaciones', 'certificados', 'azure', 'az-900', 'lvmh', 'toefl'],
    en: `Certifications listed in Marina's CV:<br><br>
    • <strong>Microsoft Azure Fundamentals (AZ-900)</strong><br>
    • <strong>Microsoft Office Specialist Certificate</strong><br>
    • <strong>Inside LVMH Branding Certificate</strong><br>
    • <strong>TOEFL iBT</strong> (score not stated in CV)`,
    es: `Certificaciones incluidas en el CV de Marina:<br><br>
    • <strong>Microsoft Azure Fundamentals (AZ-900)</strong><br>
    • <strong>Microsoft Office Specialist Certificate</strong><br>
    • <strong>Inside LVMH Branding Certificate</strong><br>
    • <strong>TOEFL iBT</strong> (el CV no detalla la puntuación)`
  },
  {
    id: 'skills',
    keywords: ['skills', 'competencies', 'habilidades', 'competencias', 'what can she do', 'strengths', 'que sabe hacer'],
    en: `Core skills highlighted in Marina's CV:<br><br>
    • Campaign planning and execution<br>
    • CRM database segmentation &amp; dealer network CRM training<br>
    • Lead generation, follow-up &amp; customer relationship retention<br>
    • Digital marketing, social media, brand promotion &amp; events<br>
    • Data analysis, quality and compliance monitoring<br>
    • Power BI dashboards, KPI reporting &amp; campaign optimisation`,
    es: `Competencias clave destacadas en el CV de Marina:<br><br>
    • Planificación y ejecución de campañas<br>
    • Segmentación de bases de datos CRM y formación CRM a concesionarios<br>
    • Generación y seguimiento de leads, relación y retención de clientes<br>
    • Marketing digital, redes sociales, promoción de marca y eventos<br>
    • Análisis, calidad y cumplimiento de datos<br>
    • Paneles Power BI, informes KPI y medición/optimización de campañas`
  },
  {
    id: 'fit-inference',
    keywords: ['fit', 'suitable', 'interesar', 'interesaria', 'encajar', 'encaje', 'puesto', 'analitica de marketing', 'marketing analytics', 'customer experience', 'cx', 'career goals'],
    en: `<strong>Inference based on her CV:</strong> Because of her background in Marketing and Data Science, combined with hands-on CRM, Power BI KPI reporting, SQL/Python analysis, and a CX specialisation, it is reasonable to infer that Marina could fit well in <strong>Digital Marketing, CRM, Marketing Analytics, Reporting, or Customer Experience</strong> roles.<br><br>
    <em>However, this is an inference from her CV — her personal career preferences and specific role fit should be confirmed directly with Marina.</em>`,
    es: `<strong>Inferencia basada en su CV:</strong> Por su formación en Marketing y Data Science, junto con su experiencia práctica en CRM, paneles Power BI, análisis con SQL/Python y su especialización en CX, parece razonable que pueda interesarle o encajar en puestos de <strong>Marketing Digital, CRM, Analítica de Marketing, Reporting o Experiencia de Cliente</strong>.<br><br>
    <em>Esto es una interpretación prudente a partir de su trayectoria; su interés personal concreto habría que confirmarlo directamente con Marina.</em>`
  },
  {
    id: 'years-experience',
    keywords: ['years of experience', 'how many years', 'anos de experiencia', 'cuantos anos', 'tiempo de experiencia'],
    en: `Marina's CV records roles starting from <strong>September 2023</strong>, including freelance work from April 2025 and her current role at IVECO Group from June 2026.<br><br>
    Because several periods overlap, it is more accurate to review her individual roles and dates than to sum them into equivalent full-time years.`,
    es: `El CV recoge experiencias desde <strong>septiembre de 2023</strong>, además de trabajo freelance desde abril de 2025 y su puesto en IVECO Group desde junio de 2026.<br><br>
    Como varios periodos se solapan, es más preciso revisar sus funciones y fechas que sumar todo como experiencia equivalente a tiempo completo.`
  },
  {
    id: 'unknowns',
    keywords: ['available', 'availability', 'disponible', 'disponibilidad', 'empezar', 'start', 'relocate', 'mudaria', 'mudarse', 'salary', 'salario', 'sueldo', 'visa', 'work authorization', 'permiso de trabajo', 'phone', 'telefono', 'address', 'direccion'],
    en: `The CV does <strong>not</strong> specify Marina's availability, start date, salary expectations, relocation preferences, work authorisation, phone number, or street address.<br><br>
    What the CV confirms is that she is currently listed in <strong>Darwin, NT</strong> and in a role at <strong>IVECO Group</strong> (Jun 2026–present). Please contact Marina directly at <a href="mailto:marinamatlop@gmail.com" style="color: var(--accent-pink); font-weight: 700;">marinamatlop@gmail.com</a> to confirm these details.`,
    es: `El CV <strong>no especifica</strong> disponibilidad, fecha de incorporación, salario objetivo, disposición a mudarse, autorización de trabajo, teléfono ni dirección postal.<br><br>
    Lo que sí confirma es su ubicación indicada en <strong>Darwin, NT</strong> y su puesto en <strong>IVECO Group</strong> (junio 2026–actualidad). Habría que confirmarlo directamente con Marina escribiéndole a <a href="mailto:marinamatlop@gmail.com" style="color: var(--accent-pink); font-weight: 700;">marinamatlop@gmail.com</a>.`
  },
  {
    id: 'contact',
    keywords: ['contact', 'contacto', 'contactar', 'email', 'correo', 'linkedin', 'reach', 'location', 'darwin', 'ubicacion', 'donde vive', 'where is she'],
    en: `You can reach Marina directly:<br><br>
    • 📍 <strong>Location (per CV):</strong> Darwin, NT, Australia<br>
    • ✉️ <strong>Email:</strong> <a href="mailto:marinamatlop@gmail.com" style="color: var(--accent-pink); font-weight: 700;">marinamatlop@gmail.com</a><br>
    • 🔗 <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/marina-mateos-369342293" target="_blank" rel="noopener" style="color: var(--accent-pink); font-weight: 700;">linkedin.com/in/marina-mateos-369342293</a>`,
    es: `Puedes contactar directamente con Marina aquí:<br><br>
    • 📍 <strong>Ubicación (según CV):</strong> Darwin, NT, Australia<br>
    • ✉️ <strong>Email:</strong> <a href="mailto:marinamatlop@gmail.com" style="color: var(--accent-pink); font-weight: 700;">marinamatlop@gmail.com</a><br>
    • 🔗 <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/marina-mateos-369342293" target="_blank" rel="noopener" style="color: var(--accent-pink); font-weight: 700;">linkedin.com/in/marina-mateos-369342293</a>`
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

  launcher.addEventListener('click', () => toggleChat());
  chatCloseBtn.addEventListener('click', () => toggleChat(false));
  heroChatBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    toggleChat(true);
  });

  // Clickable suggested question chips
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const query = chip.getAttribute('data-query');
      if (query) {
        handleUserMessage(query);
      }
    });
  });

  // Input submission
  chatForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const message = chatInput.value.trim();
    if (message) {
      handleUserMessage(message);
      chatInput.value = '';
    }
  });

  // Reset conversation
  chatResetBtn?.addEventListener('click', () => {
    messagesContainer.innerHTML = `
      <div class="chat-msg bot-msg">
        <div class="msg-avatar">✦</div>
        <div class="msg-bubble">
          <p><strong>Hello! I'm Marina's portfolio assistant.</strong> 👋</p>
          <p>Ask me in <strong>English or Spanish</strong> about her experience at <strong>IVECO Group</strong>, <strong>AD Education</strong> and <strong>Carrefour</strong>, her studies at <strong>ESIC</strong> and <strong>Perth (ECU)</strong>, or her tools (<strong>Power BI, SQL &amp; Python</strong>).</p>
          <p class="msg-sub">Click any suggestion above or type your question below!</p>
          <span class="msg-time">Just now</span>
        </div>
      </div>
    `;
  });

  function handleUserMessage(userText) {
    appendMessage(userText, 'user');

    typingIndicator.classList.add('active');
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    const delay = 450 + Math.random() * 350;
    setTimeout(() => {
      typingIndicator.classList.remove('active');
      const botResponse = generateRagResponse(userText);
      appendMessage(botResponse, 'bot');
    }, delay);
  }

  function appendMessage(htmlContent, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg ${sender}-msg`;

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (sender === 'user') {
      msgDiv.innerHTML = `
        <div class="msg-bubble">
          <p>${escapeHtml(htmlContent)}</p>
          <span class="msg-time">${timeStr}</span>
        </div>
      `;
    } else {
      msgDiv.innerHTML = `
        <div class="msg-avatar">✦</div>
        <div class="msg-bubble">
          <div>${htmlContent}</div>
          <span class="msg-time">${timeStr}</span>
        </div>
      `;
    }

    messagesContainer.appendChild(msgDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  function normalizeText(str) {
    return str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[¿?¡!.,;:()"]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function isSpanishQuery(raw, normalized) {
    if (/[áéíóúñü¿¡]/i.test(raw)) return true;
    const spanishMarkers = [
      'que ', 'quien', 'cual', 'cuanto', 'donde', 'como', 'tiene', 'sabe',
      'habla', 'estudios', 'estudiado', 'experiencia', 'idiomas', 'puesto',
      'trabaja', 'trabajo', 'habilidades', 'competencias', 'certificados',
      'certificaciones', 'herramientas', 'disponible', 'mudaria', 'salario',
      'hola', 'gracias', 'sobre marina', 'hablame', 'encajar', 'interesaria',
      'logros', 'anos', 'contacto', 'correo'
    ];
    return spanishMarkers.some(marker => (` ${normalized} `).includes(marker) || normalized.startsWith(marker.trim()));
  }

  function generateRagResponse(rawInput) {
    const normalized = normalizeText(rawInput);
    const inSpanish = isSpanishQuery(rawInput, normalized);

    let bestScore = 0;
    let bestChunk = null;

    for (const chunk of MARINA_RAG_CHUNKS) {
      let score = 0;
      for (const kw of chunk.keywords) {
        if (normalized.includes(kw)) {
          score += kw.includes(' ') ? 5 : kw.length >= 6 ? 3 : 2;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestChunk = chunk;
      }
    }

    if (bestScore > 0 && bestChunk) {
      return inSpanish ? bestChunk.es : bestChunk.en;
    }

    if (inSpanish) {
      return `El CV no especifica ese dato concreto. Lo que sí confirma es la trayectoria de Marina en <strong>Marketing, CRM y Análisis de Datos</strong> (IVECO Group, AD Education, Carrefour España, ESIC y Perth).<br><br>
      Para confirmarlo directamente, puedes escribirle a <a href="mailto:marinamatlop@gmail.com" style="color: var(--accent-pink); font-weight: 700;">marinamatlop@gmail.com</a> o conectar en <a href="https://www.linkedin.com/in/marina-mateos-369342293" target="_blank" rel="noopener" style="color: var(--accent-pink); font-weight: 700;">LinkedIn</a>.`;
    }

    return `Marina's CV does not specify that exact detail. What it confirms is her background across <strong>Marketing, CRM &amp; Data Analytics</strong> (IVECO Group, AD Education, Carrefour Spain, ESIC University, and Perth).<br><br>
    To confirm directly with Marina, reach out at <a href="mailto:marinamatlop@gmail.com" style="color: var(--accent-pink); font-weight: 700;">marinamatlop@gmail.com</a> or on <a href="https://www.linkedin.com/in/marina-mateos-369342293" target="_blank" rel="noopener" style="color: var(--accent-pink); font-weight: 700;">LinkedIn</a>.`;
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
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

/* ==========================================================================
   10. CUSTOM CURSORS — Cute themed cursors per section & element
   ========================================================================== */
function initCustomCursors() {
  // Skip on touch devices or reduced-motion preference
  if (
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }

  document.body.classList.add('has-custom-cursor');

  const cursor = document.createElement('div');
  cursor.id = 'custom-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML = `<span id="cursor-emoji">🌸</span>`;
  document.body.appendChild(cursor);

  const cursorDot = document.createElement('div');
  cursorDot.id = 'custom-cursor-dot';
  cursorDot.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cursorDot);

  const cursorEmoji = document.getElementById('cursor-emoji');

  let mouseX = -100, mouseY = -100;
  let dotX = -100, dotY = -100;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (cursor.style.opacity !== '1') {
      cursor.style.opacity = '1';
      cursorDot.style.opacity = '1';
    }
  });

  function animateCursor() {
    cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    dotX += (mouseX - dotX) * 0.22;
    dotY += (mouseY - dotY) * 0.22;
    cursorDot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
    requestAnimationFrame(animateCursor);
  }
  requestAnimationFrame(animateCursor);

  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    cursorDot.style.opacity = '0';
  });

  // Restore native cursor in fullscreen video so controls remain intuitive
  document.addEventListener('fullscreenchange', () => {
    if (document.fullscreenElement) {
      document.body.classList.remove('has-custom-cursor');
      cursor.style.display = 'none';
      cursorDot.style.display = 'none';
    } else {
      document.body.classList.add('has-custom-cursor');
      cursor.style.display = 'flex';
      cursorDot.style.display = 'block';
    }
  });

  const sectionCursors = {
    hero: '🌸',
    about: '💖',
    experience: '💼',
    projects: '✨',
    skills: '📊',
    education: '🎓',
    contact: '💌'
  };

  let currentSection = 'hero';

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          if (id && sectionCursors[id]) {
            currentSection = id;
            if (!cursor.classList.contains('cursor-interactive')) {
              cursorEmoji.textContent = sectionCursors[id];
            }
          }
        }
      });
    }, { rootMargin: '-25% 0px -55% 0px', threshold: 0 });

    document.querySelectorAll('main section[id]').forEach(sec => sectionObserver.observe(sec));
  }

  const interactiveRules = [
    { selector: '#chat-launcher-btn, .btn-chat-trigger, .chat-chip', emoji: '💬' },
    { selector: '.hero-featured-pill.iveco-pill', emoji: '🚛' },
    { selector: '.hero-featured-pill.perth-pill', emoji: '✈️' },
    { selector: '.video-player-wrapper, #hero-watch-video-btn, .video-overlay-play', emoji: '🎬' },
    { selector: '.btn-primary, .btn-nav-solid', emoji: '💕' },
    { selector: '.btn-secondary, .btn-nav-outline', emoji: '📄' },
    { selector: '.project-card, .btn-project-detail', emoji: '✨' },
    { selector: '.skill-category-card, .skill-clean-item, .lang-clean-item', emoji: '🌟' },
    { selector: '.exp-card', emoji: '💼' },
    { selector: '.edu-card, .cert-card', emoji: '🎓' },
    { selector: '.nav-link, .brand-signature', emoji: '🌷' },
    { selector: 'a, button, .filter-btn, .media-tab-btn', emoji: '👆' }
  ];

  // Event delegation for reliable hover across dynamic elements too
  document.addEventListener('mouseover', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    if (target.closest('input, textarea, select')) {
      cursorEmoji.textContent = '✏️';
      cursor.classList.add('cursor-interactive', 'cursor-scale-up');
      cursorDot.classList.add('cursor-dot-active');
      return;
    }

    for (const rule of interactiveRules) {
      if (target.closest(rule.selector)) {
        cursorEmoji.textContent = rule.emoji;
        cursor.classList.add('cursor-interactive', 'cursor-scale-up');
        cursorDot.classList.add('cursor-dot-active');
        return;
      }
    }

    cursorEmoji.textContent = sectionCursors[currentSection] || '🌸';
    cursor.classList.remove('cursor-interactive', 'cursor-scale-up');
    cursorDot.classList.remove('cursor-dot-active');
  });

  document.addEventListener('mousedown', () => {
    cursor.classList.add('cursor-pressed');
  });
  document.addEventListener('mouseup', () => {
    cursor.classList.remove('cursor-pressed');
  });
}
