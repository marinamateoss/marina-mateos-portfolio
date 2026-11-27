/* ==========================================================================
   MARINA MATEOS PORTFOLIO — INTERACTIVE FUNCTIONALITY (script.js)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------------------------------
     1. SCROLL PROGRESS BAR & BACK-TO-TOP BUTTON
     ------------------------------------------------------------------------ */
  const scrollProgress = document.getElementById("scroll-progress");
  const backToTopBtn = document.getElementById("back-to-top-btn");

  const handleScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    if (backToTopBtn) {
      if (scrollTop > 400) {
        backToTopBtn.classList.add("visible");
      } else {
        backToTopBtn.classList.remove("visible");
      }
    }

    const expSection = document.getElementById("experience");
    const expLine = document.getElementById("exp-progress-line");
    if (expSection && expLine) {
      const rect = expSection.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      if (rect.top < windowHeight && rect.bottom > 0) {
        const total = rect.height;
        const scrolled = Math.min(Math.max(windowHeight * 0.5 - rect.top, 0), total);
        expLine.style.height = `${(scrolled / total) * 100}%`;
      }
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
     2. MOBILE DRAWER NAVIGATION
     ------------------------------------------------------------------------ */
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-menu");
  const mobileClose = document.getElementById("mobile-drawer-close");
  const mobileCloseArea = document.getElementById("mobile-drawer-close-area");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  const openMobileDrawer = () => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add("open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    if (mobileToggle) mobileToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  };

  const closeMobileDrawer = () => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove("open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    if (mobileToggle) mobileToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  if (mobileToggle) mobileToggle.addEventListener("click", openMobileDrawer);
  if (mobileClose) mobileClose.addEventListener("click", closeMobileDrawer);
  if (mobileCloseArea) mobileCloseArea.addEventListener("click", closeMobileDrawer);
  mobileLinks.forEach((link) => link.addEventListener("click", closeMobileDrawer));

  /* ------------------------------------------------------------------------
     3. LIVE DARWIN (ACST) CLOCK INDICATOR
     ------------------------------------------------------------------------ */
  const updateDarwinTime = () => {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat("en-AU", {
      timeZone: "Australia/Darwin",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const darwinTime = formatter.format(now);

    const heroTimeEl = document.getElementById("darwin-time-indicator");
    const cardTimeEl = document.getElementById("card-darwin-time");

    if (heroTimeEl) heroTimeEl.textContent = `ACST (Darwin): ${darwinTime}`;
    if (cardTimeEl) cardTimeEl.textContent = `ACST Timezone (UTC+9:30) • ${darwinTime}`;
  };

  updateDarwinTime();
  setInterval(updateDarwinTime, 30000);

  /* ------------------------------------------------------------------------
     4. HERO MEDIA SWITCHER (VIDEO INTRO <-> PORTRAIT & ID) + CUSTOM VIDEO PLAYER
     ------------------------------------------------------------------------ */
  const tabVideo = document.getElementById("media-tab-video");
  const tabPhoto = document.getElementById("media-tab-photo");
  const viewVideo = document.getElementById("media-view-video");
  const viewPhoto = document.getElementById("media-view-photo");
  const heroWatchVideoBtn = document.getElementById("hero-watch-video-btn");

  const videoEl = document.getElementById("intro-video-element");
  const overlayPlayBtn = document.getElementById("video-overlay-play-btn");
  const ctrlPlayBtn = document.getElementById("video-ctrl-play");
  const iconPlay = document.getElementById("ctrl-icon-play");
  const iconPause = document.getElementById("ctrl-icon-pause");
  const scrubberTrack = document.getElementById("video-scrubber-track");
  const scrubberFill = document.getElementById("video-scrubber-fill");
  const timeDisplay = document.getElementById("video-time-display");
  const ctrlMuteBtn = document.getElementById("video-ctrl-mute");
  const iconVolOn = document.getElementById("ctrl-icon-vol-on");
  const iconVolOff = document.getElementById("ctrl-icon-vol-off");
  const ctrlFullscreenBtn = document.getElementById("video-ctrl-fullscreen");

  const switchToVideoTab = (autoPlay = false) => {
    if (!tabVideo || !tabPhoto || !viewVideo || !viewPhoto) return;
    tabVideo.classList.add("active");
    tabVideo.setAttribute("aria-selected", "true");
    tabPhoto.classList.remove("active");
    tabPhoto.setAttribute("aria-selected", "false");

    viewVideo.classList.add("active");
    viewPhoto.classList.remove("active");

    if (autoPlay && videoEl) {
      videoEl.play().catch(() => {});
    }
  };

  const switchToPhotoTab = () => {
    if (!tabVideo || !tabPhoto || !viewVideo || !viewPhoto) return;
    tabPhoto.classList.add("active");
    tabPhoto.setAttribute("aria-selected", "true");
    tabVideo.classList.remove("active");
    tabVideo.setAttribute("aria-selected", "false");

    viewPhoto.classList.add("active");
    viewVideo.classList.remove("active");

    if (videoEl && !videoEl.paused) {
      videoEl.pause();
    }
  };

  if (tabVideo) tabVideo.addEventListener("click", () => switchToVideoTab(false));
  if (tabPhoto) tabPhoto.addEventListener("click", switchToPhotoTab);
  if (heroWatchVideoBtn) {
    heroWatchVideoBtn.addEventListener("click", () => {
      switchToVideoTab(true);
      const visualCard = document.querySelector(".hero-visual");
      if (visualCard) visualCard.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  const formatSeconds = (sec) => {
    if (isNaN(sec) || !isFinite(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const togglePlayPause = () => {
    if (!videoEl) return;
    if (videoEl.paused || videoEl.ended) {
      videoEl.play().catch(() => {});
    } else {
      videoEl.pause();
    }
  };

  if (videoEl) {
    videoEl.addEventListener("click", togglePlayPause);
    if (overlayPlayBtn) overlayPlayBtn.addEventListener("click", togglePlayPause);
    if (ctrlPlayBtn) ctrlPlayBtn.addEventListener("click", togglePlayPause);

    videoEl.addEventListener("play", () => {
      if (overlayPlayBtn) overlayPlayBtn.style.display = "none";
      if (iconPlay) iconPlay.style.display = "none";
      if (iconPause) iconPause.style.display = "block";
    });

    videoEl.addEventListener("pause", () => {
      if (overlayPlayBtn) overlayPlayBtn.style.display = "flex";
      if (iconPlay) iconPlay.style.display = "block";
      if (iconPause) iconPause.style.display = "none";
    });

    videoEl.addEventListener("ended", () => {
      if (overlayPlayBtn) overlayPlayBtn.style.display = "flex";
      if (iconPlay) iconPlay.style.display = "block";
      if (iconPause) iconPause.style.display = "none";
    });

    videoEl.addEventListener("loadedmetadata", () => {
      if (timeDisplay) {
        timeDisplay.textContent = `0:00 / ${formatSeconds(videoEl.duration)}`;
      }
    });

    videoEl.addEventListener("timeupdate", () => {
      if (videoEl.duration) {
        const pct = (videoEl.currentTime / videoEl.duration) * 100;
        if (scrubberFill) scrubberFill.style.width = `${pct}%`;
        if (timeDisplay) {
          timeDisplay.textContent = `${formatSeconds(videoEl.currentTime)} / ${formatSeconds(videoEl.duration)}`;
        }
      }
    });

    if (scrubberTrack) {
      scrubberTrack.addEventListener("click", (e) => {
        if (!videoEl.duration) return;
        const rect = scrubberTrack.getBoundingClientRect();
        const clickRatio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
        videoEl.currentTime = clickRatio * videoEl.duration;
      });
    }

    if (ctrlMuteBtn) {
      ctrlMuteBtn.addEventListener("click", () => {
        videoEl.muted = !videoEl.muted;
        if (iconVolOn) iconVolOn.style.display = videoEl.muted ? "none" : "block";
        if (iconVolOff) iconVolOff.style.display = videoEl.muted ? "block" : "none";
      });
    }

    if (ctrlFullscreenBtn) {
      ctrlFullscreenBtn.addEventListener("click", () => {
        if (videoEl.requestFullscreen) {
          videoEl.requestFullscreen();
        } else if (videoEl.webkitRequestFullscreen) {
          videoEl.webkitRequestFullscreen();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll(".reveal-on-scroll");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     6. PROJECTS CATEGORY FILTERING
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      const filterValue = btn.getAttribute("data-filter");

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        if (filterValue === "all" || category === filterValue) {
          card.style.display = "";
          requestAnimationFrame(() => card.classList.add("is-visible"));
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. PROJECT CASE STUDY DETAIL MODAL
     ------------------------------------------------------------------------ */
  const projectData = {
    "iveco-crm": {
      icon: "📊",
      category: "CRM • BI Intelligence",
      title: "IVECO Dealer CRM Enablement & Power BI Intelligence",
      company: "IVECO Group (Jun 2026 – Present)",
      overview:
        "Driving CRM adoption, standardized customer records, and executive Power BI reporting across the commercial vehicle dealership network.",
      highlights: [
        "Delivered structured CRM training sessions across dealer teams to standardize lead follow-up and database entry.",
        "Monitored customer data quality and compliance, resolving gaps across network touchpoints.",
        "Built and maintained interactive Power BI KPI dashboards supporting data-informed marketing decisions.",
      ],
      tools: ["Power BI", "CRM Workflows", "Data Governance", "Dealer Training", "KPI Reporting"],
    },
    "ad-education": {
      icon: "🎨",
      category: "Campaigns • Events",
      title: "CES Photography Exhibition & Cultural Showcases",
      company: "AD Education (Feb 2026 – May 2026)",
      overview:
        "Executed multi-channel event promotion, copywriting, and HubSpot lead nurturing journeys for flagship creative arts exhibitions.",
      highlights: [
        "Built segmented contact lists and automated email journeys in HubSpot for student lead generation and event follow-up.",
        "Created social media content and promotional copy for CES Photography Exhibition 2026, The Next You Vol. II, and Clase Zero 2026.",
        "Tracked paid-media metrics and lead conversions to refine campaign targeting.",
      ],
      tools: ["HubSpot CRM", "Email Segmentation", "Event Promotion", "Copywriting", "Paid Media"],
    },
    "carrefour-analytics": {
      icon: "📈",
      category: "Data Science • FMCG",
      title: "Category Demand Modeling & Assortment Optimization",
      company: "Carrefour Spain (Sep 2025 – Feb 2026)",
      overview:
        "Quantitative analysis of dairy category sales, competitor pricing, and inventory performance to guide shelf assortment and replenishment.",
      highlights: [
        "Extracted and modeled sales, pricing, and stock datasets using SQL, Python, and advanced Excel.",
        "Maintained category KPI dashboards supporting demand forecasting and assortment decisions.",
        "Tracked supplier performance and competitor price indexes to identify growth opportunities.",
      ],
      tools: ["SQL", "Python", "Advanced Excel", "Demand Forecasting", "Stock Optimization"],
    },
    "freelance-content": {
      icon: "✨",
      category: "Creative Strategy • Content",
      title: "Audience-Focused Digital Content & Storytelling",
      company: "Independent Freelance (Apr 2025 – Present)",
      overview:
        "Producing tailored digital content, social narratives, and brand-aligned copywriting adapted to individual client briefs.",
      highlights: [
        "Translated strategic client briefs into audience-centric multimedia copy and social assets.",
        "Maintained consistent brand voice and visual identity across digital channels.",
      ],
      tools: ["Content Strategy", "Brand Voice", "Social Adaptation", "Copywriting"],
    },
    "luzdostres-leads": {
      icon: "🎯",
      category: "Field Marketing • Sales Handover",
      title: "Direct Customer Activation & Lead Qualification Pipeline",
      company: "LuzDosTres (Sep 2023 – Dec 2023)",
      overview:
        "On-site brand activation and consultative prospect qualification feeding directly into commercial sales follow-up pipelines.",
      highlights: [
        "Delivered face-to-face product demonstrations and direct consumer engagement.",
        "Qualified prospective leads on site and coordinated structured handovers to the sales team.",
      ],
      tools: ["Brand Activation", "Lead Qualification", "Sales Pipeline", "Field Marketing"],
    },
  };

  const projectModal = document.getElementById("project-modal");
  const projectModalBackdrop = document.getElementById("project-modal-close-backdrop");
  const projectModalCloseBtn = document.getElementById("project-modal-close-btn");
  const projectModalDismissBtn = document.getElementById("project-modal-dismiss-btn");
  const projectDetailBtns = document.querySelectorAll(".btn-project-detail");

  const openProjectModal = (key) => {
    const item = projectData[key];
    if (!item || !projectModal) return;

    document.getElementById("project-modal-icon").textContent = item.icon;
    document.getElementById("project-modal-category").textContent = item.category;
    document.getElementById("project-modal-title").textContent = item.title;

    const bodyEl = document.getElementById("project-modal-body-content");
    bodyEl.innerHTML = `
      <p style="font-weight: 600; color: var(--accent-pink); margin-bottom: 0.75rem;">${item.company}</p>
      <p style="margin-bottom: 1rem; line-height: 1.6;">${item.overview}</p>
      <h4 style="font-size: 0.9rem; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem;">Key Contributions &amp; Impact</h4>
      <ul style="list-style: disc; padding-left: 1.25rem; margin-bottom: 1.25rem; line-height: 1.6;">
        ${item.highlights.map((h) => `<li style="margin-bottom: 0.4rem;">${h}</li>`).join("")}
      </ul>
      <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
        ${item.tools.map((t) => `<span class="meta-tag">${t}</span>`).join("")}
      </div>
    `;

    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeProjectModal = () => {
    if (!projectModal) return;
    projectModal.classList.remove("open");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  projectDetailBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-project-target");
      openProjectModal(target);
    });
  });

  if (projectModalBackdrop) projectModalBackdrop.addEventListener("click", closeProjectModal);
  if (projectModalCloseBtn) projectModalCloseBtn.addEventListener("click", closeProjectModal);
  if (projectModalDismissBtn) projectModalDismissBtn.addEventListener("click", closeProjectModal);

  /* ------------------------------------------------------------------------
     8. CV PREVIEW MODAL & TABS
     ------------------------------------------------------------------------ */
  const cvModal = document.getElementById("cv-modal");
  const cvModalBackdrop = document.getElementById("cv-modal-close-backdrop");
  const cvModalCloseBtn = document.getElementById("cv-modal-close-btn");

  const cvTriggerIds = [
    "nav-preview-cv-btn",
    "mobile-preview-cv-btn",
    "hero-preview-cv-btn",
    "banner-preview-cv-btn",
    "contact-preview-cv-btn",
    "footer-preview-cv-btn",
  ];

  const openCvModal = () => {
    if (!cvModal) return;
    closeMobileDrawer();
    cvModal.classList.add("open");
    cvModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeCvModal = () => {
    if (!cvModal) return;
    cvModal.classList.remove("open");
    cvModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  cvTriggerIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", openCvModal);
  });

  if (cvModalBackdrop) cvModalBackdrop.addEventListener("click", closeCvModal);
  if (cvModalCloseBtn) cvModalCloseBtn.addEventListener("click", closeCvModal);

  const tabEmbedBtn = document.getElementById("tab-embed-btn");
  const tabStructuredBtn = document.getElementById("tab-structured-btn");
  const tabEmbedPanel = document.getElementById("tab-embed-panel");
  const tabStructuredPanel = document.getElementById("tab-structured-panel");

  if (tabEmbedBtn && tabStructuredBtn && tabEmbedPanel && tabStructuredPanel) {
    tabEmbedBtn.addEventListener("click", () => {
      tabEmbedBtn.classList.add("active");
      tabStructuredBtn.classList.remove("active");
      tabEmbedPanel.classList.add("active");
      tabStructuredPanel.classList.remove("active");
    });

    tabStructuredBtn.addEventListener("click", () => {
      tabStructuredBtn.classList.add("active");
      tabEmbedBtn.classList.remove("active");
      tabStructuredPanel.classList.add("active");
      tabEmbedPanel.classList.remove("active");
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCvModal();
      closeProjectModal();
      closeMobileDrawer();
      closeChatWindow();
    }
  });

  /* ------------------------------------------------------------------------
     9. TOAST NOTIFICATIONS, COPY EMAIL & CONTACT FORM
     ------------------------------------------------------------------------ */
  const showToast = (message) => {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast-item";
    toast.textContent = message;
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add("show"));
    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  };

  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyBtnText = document.getElementById("copy-btn-text");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = "marinamatlop@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const temp = document.createElement("input");
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
      }
      if (copyBtnText) copyBtnText.textContent = "Copied!";
      showToast("Email copied to clipboard: marinamatlop@gmail.com");
      setTimeout(() => {
        if (copyBtnText) copyBtnText.textContent = "Copy";
      }, 2500);
    });
  }

  const contactForm = document.getElementById("portfolio-contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("contact-name");
      const emailInput = document.getElementById("contact-email");
      const subjectInput = document.getElementById("contact-subject");
      const messageInput = document.getElementById("contact-message");
      const feedbackEl = document.getElementById("form-feedback");

      let isValid = true;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      const toggleError = (input, show) => {
        const group = input.closest(".form-group");
        if (!group) return;
        if (show) {
          group.classList.add("has-error");
          isValid = false;
        } else {
          group.classList.remove("has-error");
        }
      };

      toggleError(nameInput, !nameInput.value.trim());
      toggleError(emailInput, !emailRegex.test(emailInput.value.trim()));
      toggleError(subjectInput, !subjectInput.value.trim());
      toggleError(messageInput, !messageInput.value.trim());

      if (!isValid) return;

      const mailSubject = encodeURIComponent(subjectInput.value.trim());
      const mailBody = encodeURIComponent(
        `Hi Marina,\n\n${messageInput.value.trim()}\n\nBest regards,\n${nameInput.value.trim()}\n(${emailInput.value.trim()})`
      );

      if (feedbackEl) {
        feedbackEl.textContent = "Opening your email client with the prepared message...";
        feedbackEl.classList.add("visible");
      }
      showToast("Drafting email to Marina...");

      window.location.href = `mailto:marinamatlop@gmail.com?subject=${mailSubject}&body=${mailBody}`;
    });
  }

  /* ------------------------------------------------------------------------
     10. INTERACTIVE CV-GROUNDED CHATBOT ("ASK MARINA AI")
     ------------------------------------------------------------------------ */
  const chatLauncherBtn = document.getElementById("chat-launcher-btn");
  const openChatHeroBtn = document.getElementById("open-chat-hero-btn");
  const chatWindow = document.getElementById("chat-window");
  const chatCloseBtn = document.getElementById("chat-close-btn");
  const chatResetBtn = document.getElementById("chat-reset-btn");
  const chatForm = document.getElementById("chat-form");
  const chatInputField = document.getElementById("chat-input-field");
  const chatMessagesContainer = document.getElementById("chat-messages-container");
  const chatTypingIndicator = document.getElementById("chat-typing-indicator");
  const chatChips = document.querySelectorAll(".chat-chip");

  const openChatWindow = () => {
    if (!chatWindow) return;
    chatWindow.classList.add("open");
    chatWindow.setAttribute("aria-hidden", "false");
    if (chatLauncherBtn) chatLauncherBtn.setAttribute("aria-expanded", "true");
    if (chatInputField) chatInputField.focus();
  };

  function closeChatWindow() {
    if (!chatWindow) return;
    chatWindow.classList.remove("open");
    chatWindow.setAttribute("aria-hidden", "true");
    if (chatLauncherBtn) chatLauncherBtn.setAttribute("aria-expanded", "false");
  }

  if (chatLauncherBtn) {
    chatLauncherBtn.addEventListener("click", () => {
      if (chatWindow && chatWindow.classList.contains("open")) {
        closeChatWindow();
      } else {
        openChatWindow();
      }
    });
  }
  if (openChatHeroBtn) openChatHeroBtn.addEventListener("click", openChatWindow);
  if (chatCloseBtn) chatCloseBtn.addEventListener("click", closeChatWindow);

  const getBotReply = (query) => {
    const q = query.toLowerCase();

    if (q.includes("iveco") || q.includes("current") || q.includes("actual")) {
      return "At <strong>IVECO Group</strong> (Jun 2026 – Present), Marina works in <strong>Digital Marketing &amp; CRM</strong>. She delivers CRM training across the dealership network, monitors customer data quality and compliance, and builds executive <strong>Power BI dashboards</strong> to track marketing KPIs.";
    }
    if (q.includes("perth") || q.includes("australia") || q.includes("erasmus") || q.includes("ecu")) {
      return "In 2025, Marina completed an <strong>Erasmus+ Exchange Scholarship</strong> at <strong>Edith Cowan University (ECU) in Perth, Western Australia</strong>, studying Negotiation, Project Management, and Organisational Behaviour. She is currently based in <strong>Darwin, NT, Australia</strong>.";
    }
    if (q.includes("data") || q.includes("tool") || q.includes("power bi") || q.includes("sql") || q.includes("python")) {
      return "Marina’s data &amp; BI toolkit includes <strong>Power BI</strong> (KPI dashboards at IVECO), <strong>SQL, Python, and Advanced Excel</strong> (applied at Carrefour Spain for dairy demand forecasting), plus <strong>HubSpot CRM</strong> and <strong>Microsoft Azure Fundamentals (AZ-900)</strong>.";
    }
    if (q.includes("experience") || q.includes("work") || q.includes("carrefour") || q.includes("ad education")) {
      return "Marina has 5 industry roles: <strong>Digital Marketing &amp; CRM at IVECO Group</strong>, <strong>Marketing &amp; CRM Intern at AD Education</strong> (HubSpot &amp; cultural exhibitions), <strong>Category Manager Intern at Carrefour Spain</strong> (SQL/Python retail analytics), <strong>Freelance Content Creator</strong>, and <strong>Promotions Intern at LuzDosTres</strong>.";
    }
    if (q.includes("education") || q.includes("degree") || q.includes("study") || q.includes("esic") || q.includes("certif")) {
      return "She holds a <strong>Bachelor’s Degree in Marketing</strong> and a <strong>Higher-Level Qualification in Data Science</strong> from <strong>ESIC University (Madrid)</strong>, an Erasmus+ exchange at <strong>Edith Cowan University (Perth)</strong>, EUDE diplomas in Digital Communication &amp; CX/Cybersecurity, plus <strong>Azure AZ-900, MOS, Inside LVMH, and TOEFL iBT</strong> certifications.";
    }
    if (q.includes("language") || q.includes("idioma") || q.includes("speak")) {
      return "Marina speaks <strong>5 languages</strong>: <strong>Spanish</strong> (Native), <strong>Galician</strong> (Native), <strong>English</strong> (C2 / TOEFL iBT), <strong>Portuguese</strong> (B2), and <strong>French</strong> (B1).";
    }
    if (q.includes("contact") || q.includes("email") || q.includes("linkedin") || q.includes("reach")) {
      return "You can reach Marina directly at <strong>marinamatlop@gmail.com</strong> or connect via LinkedIn at <strong>linkedin.com/in/marina-mateos-369342293</strong>. She is based in Darwin, NT (ACST).";
    }
    return "<strong>Marina Mateos</strong> is a Marketing &amp; CRM Specialist based in Darwin, NT, combining dealership CRM enablement and Power BI analytics at <strong>IVECO Group</strong> with dual qualifications in Marketing &amp; Data Science (ESIC) and international experience in Perth, Australia. Ask about her roles, tools, education, or contact details!";
  };

  const appendMessage = (html, isUser = false) => {
    if (!chatMessagesContainer) return;
    const msgDiv = document.createElement("div");
    msgDiv.className = isUser ? "chat-msg user-msg" : "chat-msg bot-msg";

    if (isUser) {
      msgDiv.innerHTML = `
        <div class="msg-bubble">
          <p>${html}</p>
          <span class="msg-time">Just now</span>
        </div>
      `;
    } else {
      msgDiv.innerHTML = `
        <div class="msg-avatar">✦</div>
        <div class="msg-bubble">
          <p>${html}</p>
          <span class="msg-time">Just now</span>
        </div>
      `;
    }

    chatMessagesContainer.appendChild(msgDiv);
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
  };

  const processUserQuery = (rawText) => {
    const clean = rawText.trim();
    if (!clean) return;

    const escaped = clean.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    appendMessage(escaped, true);

    if (chatTypingIndicator) {
      chatTypingIndicator.classList.add("visible");
      chatTypingIndicator.setAttribute("aria-hidden", "false");
    }

    setTimeout(() => {
      if (chatTypingIndicator) {
        chatTypingIndicator.classList.remove("visible");
        chatTypingIndicator.setAttribute("aria-hidden", "true");
      }
      appendMessage(getBotReply(clean), false);
    }, 450);
  };

  if (chatForm) {
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!chatInputField) return;
      const val = chatInputField.value;
      chatInputField.value = "";
      processUserQuery(val);
    });
  }

  chatChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const q = chip.getAttribute("data-query");
      if (q) processUserQuery(q);
    });
  });

  if (chatResetBtn && chatMessagesContainer) {
    chatResetBtn.addEventListener("click", () => {
      chatMessagesContainer.innerHTML = `
        <div class="chat-msg bot-msg">
          <div class="msg-avatar">✦</div>
          <div class="msg-bubble">
            <p><strong>Conversation reset!</strong> 👋 Ask me anything about Marina's CV, IVECO Group role, Perth exchange, or data analytics tools.</p>
            <span class="msg-time">Just now</span>
          </div>
        </div>
      `;
    });
  }
});

/* ------------------------------------------------------------------------
     11. CUSTOM SECTION-AWARE EMOJI CURSOR FOLLOWER
     ------------------------------------------------------------------------ */
  if (window.matchMedia("(pointer: fine)").matches) {
    const cursorEl = document.createElement("div");
    cursorEl.className = "custom-emoji-cursor";
    cursorEl.setAttribute("aria-hidden", "true");
    cursorEl.textContent = "🌸";
    document.body.appendChild(cursorEl);

    const sectionEmojis = {
      hero: "🌸",
      about: "✨",
      experience: "💼",
      projects: "📊",
      skills: "🎯",
      education: "🎓",
      contact: "💌",
    };

    let currentEmoji = "🌸";

    document.addEventListener("mousemove", (e) => {
      cursorEl.style.transform = `translate3d(${e.clientX + 14}px, ${e.clientY + 14}px, 0)`;

      const target = e.target;
      if (!target || typeof target.closest !== "function") return;

      const isInteractive = target.closest("a, button, input, textarea, .project-card");
      cursorEl.classList.toggle("is-hovering", Boolean(isInteractive));

      let nextEmoji = "🌸";

      if (target.closest(".perth-pill, .edu-card-featured-perth")) {
        nextEmoji = "🦘";
      } else if (target.closest(".iveco-pill")) {
        nextEmoji = "🚛";
      } else if (target.closest("#chatbot-widget")) {
        nextEmoji = "🤖";
      } else {
        const activeSection = target.closest("section[id]");
        if (activeSection && sectionEmojis[activeSection.id]) {
          nextEmoji = sectionEmojis[activeSection.id];
        }
      }

      if (nextEmoji !== currentEmoji) {
        currentEmoji = nextEmoji;
        cursorEl.textContent = nextEmoji;
      }
    });

    document.addEventListener("mouseleave", () => {
      cursorEl.style.opacity = "0";
    });

    document.addEventListener("mouseenter", () => {
      cursorEl.style.opacity = "1";
    });
  }
