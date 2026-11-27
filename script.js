/**
 * MARINA MATEOS — EXECUTIVE PORTFOLIO CONTROLLER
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

/* 1. SCROLL REVEAL & PROGRESS */
function initScrollAnimations() {
  const reveals = document.querySelectorAll('.reveal-on-scroll');
  const progressBar = document.getElementById('scroll-progress');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${(scrollTop / docHeight) * 100}%`;
    }
  }, { passive: true });
}

/* 2. NAVIGATION */
function initNavigation() {
  const pillNav = document.querySelector('.pill-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileCloseBtn = document.getElementById('mobile-drawer-close');
  const mobileBackdrop = document.getElementById('mobile-drawer-close-area');

  window.addEventListener('scroll', () => {
    pillNav?.classList.toggle('nav-scrolled', window.scrollY > 30);
  }, { passive: true });

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.pageYOffset - 85,
          behavior: 'smooth'
        });
      }
    });
  });

  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });

    sections.forEach(sec => navObserver.observe(sec));
  }

  const closeMobile = () => {
    mobileMenu?.classList.remove('open');
    document.body.style.overflow = '';
  };

  mobileToggle?.addEventListener('click', () => {
    mobileMenu?.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
  mobileCloseBtn?.addEventListener('click', closeMobile);
  mobileBackdrop?.addEventListener('click', closeMobile);
  document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', closeMobile));
}

/* 3. BACK TO TOP */
function initBackToTop() {
  const btn = document.getElementById('back-to-top-btn');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* 4. VIDEO PLAYER & MEDIA SWITCHER */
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
    const isVideo = view === 'video';
    tabVideo?.classList.toggle('active', isVideo);
    tabPhoto?.classList.toggle('active', !isVideo);
    viewVideo?.classList.toggle('active', isVideo);
    viewPhoto?.classList.toggle('active', !isVideo);
    if (!isVideo && video && !video.paused) video.pause();
  }

  tabVideo?.addEventListener('click', () => setMediaView('video'));
  tabPhoto?.addEventListener('click', () => setMediaView('photo'));

  heroWatchBtn?.addEventListener('click', () => {
    setMediaView('video');
    if (video && video.paused) {
      video.play().catch(() => { video.muted = true; video.play(); });
    }
  });

  if (!video) return;

  const updateIcons = (playing) => {
    if (iconPlay) iconPlay.style.display = playing ? 'none' : 'inline';
    if (iconPause) iconPause.style.display = playing ? 'inline' : 'none';
    overlayPlayBtn?.classList.toggle('is-playing', playing);
  };

  const togglePlay = () => video.paused ? video.play() : video.pause();

  overlayPlayBtn?.addEventListener('click', togglePlay);
  ctrlPlayBtn?.addEventListener('click', togglePlay);
  video.addEventListener('click', togglePlay);
  video.addEventListener('play', () => updateIcons(true));
  video.addEventListener('pause', () => updateIcons(false));

  video.addEventListener('timeupdate', () => {
    if (!video.duration) return;
    if (scrubberFill) scrubberFill.style.width = `${(video.currentTime / video.duration) * 100}%`;
    if (timeDisplay) {
      const m = Math.floor(video.currentTime / 60);
      const s = Math.floor(video.currentTime % 60);
      timeDisplay.textContent = `${m}:${s < 10 ? '0' : ''}${s}`;
    }
  });

  scrubberTrack?.addEventListener('click', (e) => {
    const rect = scrubberTrack.getBoundingClientRect();
    if (video.duration) video.currentTime = ((e.clientX - rect.left) / rect.width) * video.duration;
  });

  ctrlMuteBtn?.addEventListener('click', () => {
    video.muted = !video.muted;
    if (iconVolOn) iconVolOn.style.display = video.muted ? 'none' : 'inline';
    if (iconVolOff) iconVolOff.style.display = video.muted ? 'inline' : 'none';
  });

  ctrlFullscreenBtn?.addEventListener('click', () => {
    const wrapper = video.closest('.video-player-wrapper') || video;
    if (!document.fullscreenElement) wrapper.requestFullscreen?.();
    else document.exitFullscreen?.();
  });
}

/* 5. CV PREVIEW MODAL */
function initCvModals() {
  const cvModal = document.getElementById('cv-modal');
  const openModal = () => {
    cvModal?.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  const closeModal = () => {
    cvModal?.classList.remove('open');
    document.body.style.overflow = '';
  };

  ['nav-preview-cv-btn', 'mobile-preview-cv-btn', 'banner-preview-cv-btn', 'footer-preview-cv-btn'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', openModal);
  });

  document.getElementById('cv-modal-close-btn')?.addEventListener('click', closeModal);
  document.getElementById('cv-modal-close-backdrop')?.addEventListener('click', closeModal);

  const tabEmbed = document.getElementById('tab-embed-btn');
  const tabStruct = document.getElementById('tab-structured-btn');
  const panelEmbed = document.getElementById('tab-embed-panel');
  const panelStruct = document.getElementById('tab-structured-panel');

  tabEmbed?.addEventListener('click', () => {
    tabEmbed.classList.add('active');
    tabStruct?.classList.remove('active');
    panelEmbed?.classList.add('active');
    panelStruct?.classList.remove('active');
  });

  tabStruct?.addEventListener('click', () => {
    tabStruct.classList.add('active');
    tabEmbed?.classList.remove('active');
    panelStruct?.classList.add('active');
    panelEmbed?.classList.remove('active');
  });
}

/* 6. PROJECT FILTERING & MODAL */
const PROJECT_DETAILS = {
  'iveco-crm': {
    title: 'Dealer Network CRM Enablement & Power BI',
    category: 'CRM & BI — IVECO Group (Jun 2026 – Present)',
    summary: 'Standardizing CRM workflows across commercial vehicle dealerships and building KPI dashboards in Power BI.',
    actions: [
      'Delivered CRM training to dealership teams to standardize lead records and follow-up workflows.',
      'Monitored customer database quality and compliance.',
      'Built and maintained Power BI dashboards tracking dealer KPIs and digital campaigns.'
    ],
    tools: ['Power BI', 'CRM Governance', 'Dealer Training', 'KPI Reporting']
  },
  'ad-education': {
    title: 'CES Photography Exhibition & HubSpot Journeys',
    category: 'Campaigns — AD Education (Feb 2026 – May 2026)',
    summary: 'Segmented email automation and digital promotion for flagship creative exhibitions.',
    actions: [
      'Built segmented contact lists and email campaigns in HubSpot.',
      'Supported promotion for CES Photography Exhibition 2026, The Next You Vol. II, and Clase Zero 2026.',
      'Tracked paid media and engagement metrics to optimize lead acquisition.'
    ],
    tools: ['HubSpot CRM', 'Email Segmentation', 'Event Promotion']
  },
  'carrefour-analytics': {
    title: 'Dairy Category Demand & Assortment Analysis',
    category: 'Retail Analytics — Carrefour Spain (Sep 2025 – Feb 2026)',
    summary: 'Quantitative sales, pricing, and inventory modeling for high-rotation dairy categories.',
    actions: [
      'Analyzed sales, pricing, and stock datasets using SQL, Python, and Excel.',
      'Maintained category KPI dashboards supporting demand forecasting and shelf assortment.'
    ],
    tools: ['SQL', 'Python', 'Excel Modeling', 'Demand Forecasting']
  }
};

function initProjectShowcase() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      cards.forEach(card => {
        card.classList.toggle('is-hidden', filter !== 'all' && card.getAttribute('data-category') !== filter);
      });
    });
  });

  const modal = document.getElementById('project-modal');
  const closeModal = () => {
    modal?.classList.remove('open');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.btn-project-detail').forEach(btn => {
    btn.addEventListener('click', () => {
      const data = PROJECT_DETAILS[btn.getAttribute('data-project-target')];
      if (!data || !modal) return;
      document.getElementById('project-modal-category').textContent = data.category;
      document.getElementById('project-modal-title').textContent = data.title;
      document.getElementById('project-modal-body-content').innerHTML = `
        <p style="margin-bottom: 1rem; color: var(--text-secondary);">${data.summary}</p>
        <h4 style="font-size: 0.85rem; margin-bottom: 0.5rem;">Key Actions</h4>
        <ul style="padding-left: 1.2rem; margin-bottom: 1.25rem; color: var(--text-secondary); font-size: 0.9rem;">
          ${data.actions.map(a => `<li style="margin-bottom: 0.35rem;">${a}</li>`).join('')}
        </ul>
        <div style="display:flex; flex-wrap:wrap; gap:0.4rem;">
          ${data.tools.map(t => `<span class="meta-tag">${t}</span>`).join('')}
        </div>
      `;
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  document.getElementById('project-modal-close-btn')?.addEventListener('click', closeModal);
  document.getElementById('project-modal-close-backdrop')?.addEventListener('click', closeModal);
  document.getElementById('project-modal-dismiss-btn')?.addEventListener('click', closeModal);
}

/* 7. CHATBOT (CONCISE BILINGUAL RAG) */
const MARINA_RAG_FICHAS = [
  {
    tags: ['iveco', 'current', 'actual', 'concesionarios', 'dealer'],
    es: `En <strong>IVECO Group</strong> (junio 2026 – actualidad), Marina trabaja en <strong>Digital Marketing &amp; CRM</strong>: forma en CRM a la red de concesionarios, supervisa la calidad de datos y crea paneles en <strong>Power BI</strong>. El CV no incluye métricas cuantificadas.`,
    en: `At <strong>IVECO Group</strong> (June 2026 – present), Marina works in <strong>Digital Marketing &amp; CRM</strong>: delivering dealership CRM training, monitoring data compliance, and building <strong>Power BI</strong> KPI dashboards. No quantified outcome metrics are listed in the CV.`
  },
  {
    tags: ['experiencia', 'carrefour', 'ad education', 'freelance', 'luzdostres', 'experience', 'career'],
    es: `Además de IVECO, su CV recoge prácticas en <strong>AD Education</strong> (HubSpot y eventos), <strong>Carrefour Spain</strong> (análisis de categoría con Excel, SQL y Python), <strong>LuzDosTres</strong> (captación de leads) y creación de contenido freelance.`,
    en: `Alongside IVECO, her CV includes internships at <strong>AD Education</strong> (HubSpot &amp; events), <strong>Carrefour Spain</strong> (category analysis with Excel, SQL &amp; Python), <strong>LuzDosTres</strong> (lead generation), plus freelance content creation.`
  },
  {
    tags: ['python', 'sql', 'power bi', 'excel', 'hubspot', 'tools', 'herramientas', 'datos', 'data'],
    es: `Usa <strong>Power BI</strong> (IVECO), <strong>Excel, SQL y Python</strong> (Carrefour) y <strong>HubSpot</strong> (AD Education). El CV documenta su uso práctico, pero no especifica niveles formales de dominio.`,
    en: `She uses <strong>Power BI</strong> (IVECO), <strong>Excel, SQL &amp; Python</strong> (Carrefour), and <strong>HubSpot</strong> (AD Education). Her CV documents practical use without specifying formal proficiency levels.`
  },
  {
    tags: ['estudios', 'universidad', 'esic', 'perth', 'erasmus', 'eude', 'education', 'degree', 'study'],
    es: `Tiene el <strong>Grado en Marketing</strong> y la <strong>Cualificación Superior en Data Science</strong> por ESIC University (2022–2026), un intercambio <strong>Erasmus+ en Perth</strong> (Edith Cowan University, 2025) y diplomas en EUDE Business School.`,
    en: `She holds a <strong>Bachelor’s in Marketing</strong> and a <strong>Higher-Level Qualification in Data Science</strong> from ESIC University (2022–2026), an <strong>Erasmus+ exchange in Perth</strong> (Edith Cowan University, 2025), and diplomas from EUDE Business School.`
  },
  {
    tags: ['idiomas', 'ingles', 'toefl', 'certificaciones', 'azure', 'lvmh', 'languages', 'english'],
    es: `Habla <strong>Español</strong> (nativo), <strong>Gallego</strong> (nativo), <strong>Inglés</strong> (C2, TOEFL iBT sin nota especificada), <strong>Portugués</strong> (B2) y <strong>Francés</strong> (B1). Certificada en Azure (AZ-900), Microsoft Office e Inside LVMH.`,
    en: `She speaks <strong>Spanish</strong> (native), <strong>Galician</strong> (native), <strong>English</strong> (C2, TOEFL iBT score not listed), <strong>Portuguese</strong> (B2), and <strong>French</strong> (B1). Certified in Azure (AZ-900), Microsoft Office, and Inside LVMH.`
  },
  {
    tags: ['contacto', 'correo', 'email', 'linkedin', 'darwin', 'contact', 'location'],
    es: `Reside en <strong>Darwin, NT</strong>. Contacto directo: <a href="mailto:marinamatlop@gmail.com" style="color:var(--accent-primary);font-weight:600;">marinamatlop@gmail.com</a>.`,
    en: `Based in <strong>Darwin, NT</strong>. Direct contact: <a href="mailto:marinamatlop@gmail.com" style="color:var(--accent-primary);font-weight:600;">marinamatlop@gmail.com</a>.`
  }
];

function initChatbot() {
  const launcher = document.getElementById('chat-launcher-btn');
  const chatWindow = document.getElementById('chat-window');
  const messagesContainer = document.getElementById('chat-messages-container');
  const typingIndicator = document.getElementById('chat-typing-indicator');
  const chatInput = document.getElementById('chat-input-field');

  const toggleChat = (force) => {
    const open = typeof force === 'boolean' ? force : !chatWindow?.classList.contains('open');
    chatWindow?.classList.toggle('open', open);
    launcher?.setAttribute('aria-expanded', String(open));
    if (open) setTimeout(() => chatInput?.focus(), 150);
  };

  launcher?.addEventListener('click', () => toggleChat());
  document.getElementById('chat-close-btn')?.addEventListener('click', () => toggleChat(false));
  document.getElementById('open-chat-hero-btn')?.addEventListener('click', () => toggleChat(true));

  document.querySelectorAll('.chat-chip').forEach(chip => {
    chip.addEventListener('click', () => handleMessage(chip.getAttribute('data-query')));
  });

  document.getElementById('chat-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = chatInput?.value.trim();
    if (val) {
      handleMessage(val);
      chatInput.value = '';
    }
  });

  document.getElementById('chat-reset-btn')?.addEventListener('click', () => {
    if (messagesContainer) {
      messagesContainer.innerHTML = `<div class="chat-msg bot-msg"><div class="msg-bubble"><p><strong>Hello / Hola.</strong> Ask me in English or Spanish about Marina’s experience, education, or technical tools.</p></div></div>`;
    }
  });

  function handleMessage(text) {
    if (!text) return;
    appendMsg(text, 'user');
    typingIndicator?.classList.add('active');
    setTimeout(() => {
      typingIndicator?.classList.remove('active');
      appendMsg(getRAGReply(text), 'bot');
    }, 350);
  }

  function appendMsg(html, sender) {
    if (!messagesContainer) return;
    const div = document.createElement('div');
    div.className = `chat-msg ${sender}-msg`;
    if (sender === 'user') {
      const safe = document.createElement('span');
      safe.textContent = html;
      div.innerHTML = `<div class="msg-bubble">${safe.innerHTML}</div>`;
    } else {
      div.innerHTML = `<div class="msg-bubble">${html}</div>`;
    }
    messagesContainer.appendChild(div);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  function getRAGReply(input) {
    const norm = input.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const isEs = /[áéíóúñ¿¡]|\b(que|como|donde|cual|cuanto|tiene|sabe|estudios|experiencia|idiomas|salario|disponibilidad|hola)\b/i.test(input);

    if (/(salario|sueldo|salary|disponibilidad|availability|mudar|relocate|visa|visado|metricas|metrics)/.test(norm)) {
      return isEs
        ? `El CV no especifica ese dato. Habría que confirmarlo directamente con Marina en <a href="mailto:marinamatlop@gmail.com" style="color:var(--accent-primary);font-weight:600;">marinamatlop@gmail.com</a>.`
        : `The CV does not specify that detail. Please confirm directly with Marina at <a href="mailto:marinamatlop@gmail.com" style="color:var(--accent-primary);font-weight:600;">marinamatlop@gmail.com</a>.`;
    }

    let best = null;
    let topScore = 0;
    for (const f of MARINA_RAG_FICHAS) {
      const score = f.tags.reduce((acc, t) => norm.includes(t) ? acc + t.length : acc, 0);
      if (score > topScore) {
        topScore = score;
        best = f;
      }
    }

    if (best) return isEs ? best.es : best.en;

    return isEs
      ? `El CV no recoge ese detalle concreto, pero confirma su perfil en Marketing, CRM y analítica de datos (IVECO Group, AD Education, Carrefour y ESIC).`
      : `The CV does not state that specific detail, though it confirms her background in Marketing, CRM, and data analytics (IVECO Group, AD Education, Carrefour, and ESIC).`;
  }
}

/* 8. CONTACT FORM & COPY */
function initContactForm() {
  const copyBtn = document.getElementById('copy-email-btn');
  const copyText = document.getElementById('copy-btn-text');

  copyBtn?.addEventListener('click', () => {
    navigator.clipboard?.writeText('marinamatlop@gmail.com').then(() => {
      if (copyText) copyText.textContent = 'Copied';
      setTimeout(() => { if (copyText) copyText.textContent = 'Copy'; }, 2000);
    });
  });

  document.getElementById('portfolio-contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name');
    const email = document.getElementById('contact-email');
    const subject = document.getElementById('contact-subject');
    const msg = document.getElementById('contact-message');
    const feedback = document.getElementById('form-feedback');

    let valid = true;
    [name, email, subject, msg].forEach(el => {
      const ok = el && el.value.trim().length > 0 && (el !== email || /\S+@\S+\.\S+/.test(el.value));
      el?.parentElement.classList.toggle('has-error', !ok);
      if (!ok) valid = false;
    });

    if (valid && feedback) {
      feedback.style.display = 'block';
      feedback.textContent = 'Opening your email client...';
      window.location.href = `mailto:marinamatlop@gmail.com?subject=${encodeURIComponent(subject.value)}&body=${encodeURIComponent(msg.value + '\n\n— ' + name.value)}`;
    }
  });
}

/* 9. DARWIN LOCAL TIME */
function initDarwinTime() {
  const update = () => {
    try {
      const time = new Intl.DateTimeFormat([], {
        timeZone: 'Australia/Darwin',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(new Date());
      const el1 = document.getElementById('darwin-time-indicator');
      const el2 = document.getElementById('card-darwin-time');
      if (el1) el1.textContent = `${time} ACST`;
      if (el2) el2.textContent = `Local time: ${time} ACST`;
    } catch (_) {}
  };
  update();
  setInterval(update, 30000);
}
