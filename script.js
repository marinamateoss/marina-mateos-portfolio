/**
 * MARINA MATEOS — PORTFOLIO INTERACTIVE CONTROLLER
 * High-performance, zero-dependency ES6 application
 * Features:
 * - Homepage Video Player with custom controls & preview image
 * - Smooth navigation & active section highlighting
 * - Floating Back to Top button
 * - Conversational AI Chatbot with friendly suggested questions
 * - CV preview modal & direct download
 * - Interactive project showcase with case studies
 * - Live Darwin, NT (ACST) clock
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
   7. CHATBOT: ASK MARINA AI (CONCISE, FRIENDLY & FACTUAL)
   ========================================================================== */
const MARINA_KNOWLEDGE_BASE = [
  {
    keywords: ['tell me about marina', 'who is', 'about marina', 'profile', 'summary', 'overview', 'marina mateos'],
    response: `<strong>Marina Mateos</strong> is a Marketing &amp; CRM Specialist based in <strong>Darwin, NT, Australia</strong>.
    <br><br>• <strong>Current Role:</strong> Digital Marketing &amp; CRM at <strong>IVECO Group</strong>.
    <br>• <strong>Dual Foundation:</strong> Bachelor's in Marketing &amp; Data Science qualification from ESIC University (Madrid).
    <br>• <strong>International Study:</strong> Erasmus+ scholarship at <strong>Edith Cowan University</strong> (Perth, Australia).
    <br>• <strong>Core Strengths:</strong> Blending campaign creativity with CRM workflows, dealer training, and Power BI/SQL data analytics.`
  },
  {
    keywords: ['marketing experience', 'what marketing', 'campaign', 'experience', 'background', 'career'],
    response: `Marina has solid cross-industry marketing and CRM experience:
    <br><br>1. <strong>IVECO Group (Jun 2026 – Present):</strong> Digital Marketing &amp; CRM, dealer network training, data governance, and Power BI KPI dashboards.
    <br>2. <strong>AD Education (Feb 2026 – May 2026):</strong> HubSpot email campaigns, copywriting, and event promotion for <em>CES Photography Exhibition 2026</em>, <em>The Next You Vol. II</em>, and <em>Clase Zero</em>.
    <br>3. <strong>Carrefour Spain (Sep 2025 – Feb 2026):</strong> Category Manager Intern (Dairy), pricing models, inventory demand forecasting, SQL &amp; Python analysis.
    <br>4. <strong>Freelance Content Creator (Apr 2025 – Present):</strong> Audience-focused digital content and bespoke brand messaging.
    <br>5. <strong>LuzDosTres (Sep 2023 – Dec 2023):</strong> Face-to-face consumer brand activation and qualified lead generation.`
  },
  {
    keywords: ['data tools', 'tools', 'software', 'technology', 'power bi', 'sql', 'python', 'excel', 'bi'],
    response: `Marina applies quantitative tools to support data-informed decisions:
    <br><br>• <strong>Business Intelligence &amp; Dashboards:</strong> Power BI (KPI dashboards, dealer reporting)
    <br>• <strong>Data Extraction &amp; Querying:</strong> SQL &amp; Python
    <br>• <strong>Modeling &amp; Analytics:</strong> Advanced Excel (MOS Certified)
    <br>• <strong>CRM &amp; Automation:</strong> HubSpot, CRM workflows &amp; database segmentation
    <br>• <strong>Cloud:</strong> Microsoft Azure Fundamentals (AZ-900 Certified)`
  },
  {
    keywords: ['iveco', 'dealer', 'dealership', 'commercial vehicles', 'current role'],
    response: `At <strong>IVECO Group</strong> (Jun 2026 – Present), Marina drives <strong>Digital Marketing &amp; CRM</strong>:
    <br><br>• Delivers hands-on CRM training across the commercial vehicle dealership network.
    <br>• Audits customer databases to monitor data quality, hygiene, and compliance.
    <br>• Builds and maintains interactive <strong>Power BI dashboards</strong> tracking commercial marketing KPIs.
    <br>• Creates digital campaign content supporting brand visibility and customer retention.`
  },
  {
    keywords: ['perth', 'australia', 'edith cowan', 'ecu', 'erasmus', 'western australia'],
    response: `Marina completed an academic exchange in <strong>Perth, Western Australia (2025)</strong> through the <strong>Erasmus+ Exchange Scholarship</strong> at <strong>Edith Cowan University (ECU)</strong>.
    <br><br>• <strong>Key Focus:</strong> High-stakes negotiation, international project management, and cross-cultural organizational leadership.
    <br>• <strong>Language:</strong> Certified English C2 Mastery (TOEFL iBT).
    <br>• She is currently based in <strong>Darwin, Northern Territory, Australia</strong>, with a global mindset connecting European and Australian markets.`
  },
  {
    keywords: ['contact', 'email', 'linkedin', 'reach', 'message', 'hire', 'locate', 'location', 'darwin'],
    response: `You can connect with Marina directly:
    <br><br>• 📍 <strong>Location:</strong> Darwin, Northern Territory, Australia (ACST Timezone)
    <br>• ✉️ <strong>Email:</strong> <a href="mailto:marinamatlop@gmail.com" style="color: var(--accent-pink); font-weight: 700;">marinamatlop@gmail.com</a>
    <br>• 🔗 <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/marina-mateos-369342293" target="_blank" rel="noopener" style="color: var(--accent-pink); font-weight: 700;">linkedin.com/in/marina-mateos-369342293</a>`
  },
  {
    keywords: ['education', 'degree', 'study', 'university', 'esic', 'eude', 'bachelor'],
    response: `Marina's verified academic qualifications:
    <br><br>• <strong>Bachelor’s Degree in Marketing:</strong> ESIC University, Madrid (2022–2026)
    <br>• <strong>Higher-Level Qualification in Data Science:</strong> ESIC University (2026)
    <br>• <strong>Erasmus+ Exchange Scholarship:</strong> Edith Cowan University, Perth, Australia (2025)
    <br>• <strong>Specialisation Diplomas:</strong> EUDE Business School (Digital Communication &amp; Social Media; Cybersecurity &amp; CX, 2026)`
  },
  {
    keywords: ['languages', 'speak', 'english', 'spanish', 'french', 'portuguese', 'galician', 'polyglot'],
    response: `Marina speaks <strong>5 languages</strong>:
    <br><br>• <strong>Spanish:</strong> Native
    <br>• <strong>Galician:</strong> Native
    <br>• <strong>English:</strong> C2 Mastery (TOEFL iBT certified, studied in Australia)
    <br>• <strong>Portuguese:</strong> B2 Independent
    <br>• <strong>French:</strong> B1 Intermediate`
  },
  {
    keywords: ['certifications', 'azure', 'az-900', 'microsoft', 'lvmh', 'toefl', 'mos'],
    response: `Marina holds 4 verified certifications:
    <br><br>• <strong>Microsoft Azure Fundamentals (AZ-900)</strong>
    <br>• <strong>Microsoft Office Specialist Certificate</strong> (Advanced Excel)
    <br>• <strong>Inside LVMH Branding Certificate</strong>
    <br>• <strong>TOEFL iBT</strong> (English C2 Proficient)`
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
          <p>I can answer any questions about her marketing experience at <strong>IVECO Group</strong>, <strong>AD Education</strong> and <strong>Carrefour</strong>, her degrees at <strong>ESIC</strong> and <strong>Edith Cowan University (Perth)</strong>, and her technical tools (<strong>Power BI, SQL &amp; Python</strong>).</p>
          <p class="msg-sub">Click any suggestion above or type your question below!</p>
          <span class="msg-time">Just now</span>
        </div>
      </div>
    `;
  });

  function handleUserMessage(userText) {
    appendMessage(userText, 'user');

    // Show typing indicator
    typingIndicator.classList.add('active');
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Simulate natural thinking delay (500ms)
    setTimeout(() => {
      typingIndicator.classList.remove('active');
      const botResponse = generateFactualAnswer(userText);
      appendMessage(botResponse, 'bot');
    }, 550);
  }

  function appendMessage(htmlContent, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg ${sender}-msg`;

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (sender === 'user') {
      msgDiv.innerHTML = `
        <div class="msg-bubble">
          <p>${escapeHtml(userTextSanitized(htmlContent))}</p>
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

  function generateFactualAnswer(input) {
    const cleanInput = input.toLowerCase();

    for (const entry of MARINA_KNOWLEDGE_BASE) {
      for (const kw of entry.keywords) {
        if (cleanInput.includes(kw)) {
          return entry.response;
        }
      }
    }

    // Strict guardrail: Do not hallucinate. Direct to Marina if not found in CV.
    return `That specific question is not documented in Marina's official CV. 
    <br><br>Marina would be delighted to answer your inquiry directly! Reach out via email at <a href="mailto:marinamatlop@gmail.com" style="color: var(--accent-pink); font-weight: 700;">marinamatlop@gmail.com</a> or connect on <a href="https://www.linkedin.com/in/marina-mateos-369342293" target="_blank" rel="noopener" style="color: var(--accent-pink); font-weight: 700;">LinkedIn</a>.`;
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function userTextSanitized(text) {
    return text || '';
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
