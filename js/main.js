/**
 * YADAM GOPIKRISHNA - AI & SOFTWARE ENGINEER PORTFOLIO
 * Main Interactive Engine & Media Controller
 */

document.addEventListener('DOMContentLoaded', () => {
  initBackgroundCanvas();
  initScrollProgress();
  initHeaderScroll();
  initMobileDrawer();
  initScrollSpy();
  initHeroVideoPlayer();
  initSkillObserver();
  initProjectFilters();
  initProjectModals();
  initContactForm();
  initBackToTop();
});

/* --------------------------------------------------------------------------
   1. Dynamic Background Canvas: Neural Starfield & Particle Constellation
   -------------------------------------------------------------------------- */
function initBackgroundCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  const particleCount = window.innerWidth < 768 ? 40 : 80;
  const connectionDistance = 120;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 1.8 + 0.8;
      this.baseAlpha = Math.random() * 0.5 + 0.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(56, 189, 248, ${this.baseAlpha})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = '#38bdf8';
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < connectionDistance) {
          const alpha = (1 - dist / connectionDistance) * 0.15;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.shadowBlur = 0;
          ctx.stroke();
        }
      }
    }

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(animate);
  }

  animate();
}

/* --------------------------------------------------------------------------
   2. Scroll Progress Bar
   -------------------------------------------------------------------------- */
function initScrollProgress() {
  const progressBar = document.querySelector('.scroll-progress-bar');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   3. Sticky Header & Glassmorphism Transition
   -------------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.querySelector('.header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   4. Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileDrawer() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const closeBtn = document.querySelector('.drawer-close-btn');
  const drawer = document.querySelector('.mobile-drawer');
  const overlay = document.querySelector('.drawer-overlay');
  const links = document.querySelectorAll('.mobile-nav-link');

  if (!menuBtn || !drawer || !overlay) return;

  function openDrawer() {
    drawer.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  menuBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  links.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}

/* --------------------------------------------------------------------------
   5. Scroll Spy & Active Navigation Highlighting
   -------------------------------------------------------------------------- */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  function updateSpy() {
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPosition >= top && scrollPosition < top + height) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateSpy, { passive: true });
  updateSpy();
}

/* --------------------------------------------------------------------------
   6. Hero Talking Video Engine: Autoplay & Audio/Voice Activation
   -------------------------------------------------------------------------- */
function initHeroVideoPlayer() {
  const video = document.getElementById('hero-main-video');
  const soundBanner = document.getElementById('hero-unmute-banner');
  const playToggleBtn = document.getElementById('hero-play-toggle-btn');
  const toggleIcon = document.getElementById('hero-toggle-icon');
  const heroSection = document.getElementById('hero');

  if (!video) return;

  // Single play settings
  video.loop = false;
  video.muted = false;
  video.volume = 1.0;

  let isHeroInView = true;
  let hasPlayedInitialIntro = false;

  // Voice / Audio Activation Function
  function enableAudio() {
    video.muted = false;
    video.volume = 1.0;
    if (soundBanner) {
      soundBanner.classList.add('hidden');
    }
  }

  function setPlayingUI() {
    if (playToggleBtn) playToggleBtn.classList.add('is-playing');
    if (toggleIcon) toggleIcon.className = 'fa-solid fa-pause play-btn-icon';
  }

  function setPausedUI() {
    if (playToggleBtn) playToggleBtn.classList.remove('is-playing');
    if (toggleIcon) toggleIcon.className = 'fa-solid fa-play play-btn-icon';
  }

  function playVideo() {
    enableAudio();
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        setPlayingUI();
      }).catch(err => {
        // If unmuted autoplay is deferred by browser, start muted and unlock on interaction
        console.log('Autoplay unmuted deferred, starting muted:', err);
        video.muted = true;
        video.play().then(() => {
          setPlayingUI();
        }).catch(e => console.log('Video error:', e));
      });
    }
  }

  function pauseVideo() {
    video.pause();
    setPausedUI();
  }

  function resetToBeginningAndPause() {
    video.pause();
    video.currentTime = 0;
    setPausedUI();
  }

  // 1. Initial Entry to Website: Play video automatically ONCE after 1 second
  setTimeout(() => {
    if (isHeroInView && !hasPlayedInitialIntro) {
      hasPlayedInitialIntro = true;
      playVideo();
    }
  }, 1000);

  // 2. When moving away from Home: Automatically RESET to beginning (0:00) and pause
  if (heroSection && 'IntersectionObserver' in window) {
    const heroObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        isHeroInView = entry.isIntersecting;
        if (!entry.isIntersecting) {
          // User scrolled away from home: Reset to beginning and pause immediately
          resetToBeginningAndPause();
        } else {
          // Returning to home later: Ensure it is reset at 0:00 ready for click
          if (hasPlayedInitialIntro && video.paused) {
            video.currentTime = 0;
            setPausedUI();
          }
        }
      });
    }, { threshold: 0.15 });
    heroObserver.observe(heroSection);
  }

  // Scroll listener fallback to ensure reset when leaving home
  window.addEventListener('scroll', () => {
    if (heroSection) {
      const rect = heroSection.getBoundingClientRect();
      const isVisible = rect.bottom > 120 && rect.top < window.innerHeight;
      isHeroInView = isVisible;
      if (!isVisible) {
        if (!video.paused || video.currentTime > 0) {
          resetToBeginningAndPause();
        }
      }
    }
  }, { passive: true });

  // Nav Links click listener: instantly reset to beginning when navigating
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      const targetId = link.getAttribute('href');
      if (targetId !== '#hero' && targetId !== '#') {
        resetToBeginningAndPause();
      } else if (targetId === '#hero') {
        video.currentTime = 0;
        setPausedUI();
      }
    });
  });

  // 3. Play / Pause Button Over Hero Video
  function togglePlayPause() {
    if (video.paused || video.ended) {
      if (video.ended) {
        video.currentTime = 0;
      }
      playVideo();
    } else {
      pauseVideo(); // Only pauses where the user stopped it
    }
  }

  if (playToggleBtn) {
    playToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      togglePlayPause();
    });
  }

  // Video click also toggles play / pause
  video.addEventListener('click', (e) => {
    e.stopPropagation();
    togglePlayPause();
  });

  // When video completes playing, reset to beginning (0:00) and show play button
  video.addEventListener('ended', () => {
    video.currentTime = 0;
    setPausedUI();
  });

  // Unmute on first gesture/interaction anywhere on page
  function handleUnlockInteraction() {
    enableAudio();
    window.removeEventListener('mousemove', handleUnlockInteraction);
    window.removeEventListener('click', handleUnlockInteraction);
    window.removeEventListener('touchstart', handleUnlockInteraction);
    window.removeEventListener('keydown', handleUnlockInteraction);
  }

  window.addEventListener('mousemove', handleUnlockInteraction, { once: true });
  window.addEventListener('click', handleUnlockInteraction, { once: true });
  window.addEventListener('touchstart', handleUnlockInteraction, { once: true });
  window.addEventListener('keydown', handleUnlockInteraction, { once: true });

  if (soundBanner) {
    soundBanner.addEventListener('click', (e) => {
      e.stopPropagation();
      enableAudio();
      playVideo();
    });
  }
}

/* --------------------------------------------------------------------------
   8. Skill Progress Bars Animated on Viewport Entry
   -------------------------------------------------------------------------- */
function initSkillObserver() {
  const skillBars = document.querySelectorAll('.progress-fill');
  if (!skillBars.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const targetWidth = bar.getAttribute('data-level') || '85%';
        bar.style.width = targetWidth;
        obs.unobserve(bar);
      }
    });
  }, { threshold: 0.2 });

  skillBars.forEach(bar => observer.observe(bar));

  // Category Tabs filtering
  const tabs = document.querySelectorAll('.skill-tab-btn');
  const cards = document.querySelectorAll('.skill-category-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      cards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   9. Projects Filter Tabs
   -------------------------------------------------------------------------- */
function initProjectFilters() {
  const tabs = document.querySelectorAll('.project-tab-btn');
  const projects = document.querySelectorAll('.project-card');

  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const category = tab.getAttribute('data-category');

      projects.forEach(project => {
        if (category === 'all' || project.getAttribute('data-category') === category) {
          project.style.display = 'flex';
        } else {
          project.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   10. Project Details Modal Dynamic Content
   -------------------------------------------------------------------------- */
const projectData = {
  'chatbot': {
    title: 'OG AI — Production Multimodal AI Assistant',
    category: 'Multimodal AI & LLM Systems',
    image: 'assets/projects/og-ai.svg',
    summary: 'A production-grade, multimodal AI assistant designed for seamless text, document intelligence, spreadsheet analytics, image forensics, and conversational reasoning powered by Google GenAI SDK & Python 3.12.',
    architecture: [
      'Multimodal Processing: Ingests text, PDF documents, spreadsheet data, and images with contextual cross-modal reasoning.',
      'Conversational Memory: Persistent session memory retaining conversation context across complex analytical queries.',
      'Prompt Optimization: Systematic prompt engineering templates with structured JSON outputs for developer tools.',
      'Robust Backend: High-speed asynchronous Python API server with strict error-handling and automated CI/CD workflows.'
    ],
    techStack: ['Python 3.12', 'Google GenAI SDK', 'FastAPI / Flask', 'NLP', 'Multimodal RAG', 'Git / GitHub Actions'],
    github: 'https://github.com/yadamgopikrishna/chatbot'
  },
  'sarkari-scheme': {
    title: 'Sarkari Scheme Finder — Government Scheme Recommendation Portal',
    category: 'Full-Stack MERN Application',
    image: 'assets/projects/sarkari-scheme.svg',
    summary: 'A modern, responsive, full-stack MERN application for Indian citizens to automatically discover Central, State, and Union Territory welfare schemes tailored to their demographic, financial, occupational, educational, and agricultural profile.',
    architecture: [
      'Eligibility Engine: Custom rule-matching algorithm matching user profile data against dynamic scheme requirements.',
      'MERN Architecture: React.js frontend connected to an Express.js / Node.js backend with MongoDB Atlas database.',
      'Category Search & Filter: High-speed filtering by Age, Annual Income, Occupation, Caste, Gender, and State/UT.',
      'Citizen Portal UI: Mobile-responsive card layouts with direct government application links and documentation guidelines.'
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB Atlas', 'RESTful APIs', 'TailwindCSS / CSS3'],
    github: 'https://github.com/yadamgopikrishna/sarkari-scheme-finder'
  },
  'agriseed': {
    title: 'AgriSeed — Direct Agricultural Marketplace Platform',
    category: 'E-Commerce & Agricultural Web Systems',
    image: 'assets/projects/agriseed.svg',
    summary: 'A digital agricultural marketplace connecting rural farmers directly with verified seed producers, certified fertilizers, and equipment, eliminating 20% to 40% middlemen markups and counteracting counterfeit farming inputs.',
    architecture: [
      'Direct-to-Farmer Catalog: Verified listings of certified hybrid seeds, bio-fertilizers, and organic pest protection.',
      'Vendor Authentication: Secure role-based producer management and inventory tracking.',
      'Order & Cart Workflow: Interactive shopping cart, instant price calculation, and order dispatch status.',
      'Full-Stack Integration: Python Flask backend with MongoDB Atlas database and responsive frontend interface.'
    ],
    techStack: ['Python', 'Flask', 'MongoDB Atlas', 'JavaScript ES6+', 'HTML5', 'CSS3 Glassmorphism'],
    github: 'https://github.com/yadamgopikrishna/AgriSeed-Marketplace'
  },
  'tastyhub': {
    title: 'TastyHub — Mobile Food Discovery & Delivery App',
    category: 'Cross-Platform Mobile Application',
    image: 'assets/projects/tastyhub.svg',
    summary: 'A cross-platform mobile application developed with Flutter & Dart for seamless food browsing, category filtering, cart management, and real-time ordering.',
    architecture: [
      'Cross-Platform UI: Native performance across Android and iOS with custom Flutter widget hierarchy.',
      'State Management: Reactive state handling for live cart items, subtotal calculation, and delivery fees.',
      'Menu Navigation: Interactive category carousels (Pizzas, Burgers, Biryanis, Healthy) with search filters.',
      'REST Integration: Clean architecture separating UI presentation layers from backend data endpoints.'
    ],
    techStack: ['Flutter', 'Dart', 'Mobile UI Design', 'State Management', 'REST APIs', 'Android Studio'],
    github: 'https://github.com/yadamgopikrishna/TastyHub'
  },
  'student-pred': {
    title: 'AI-Powered Student Academic Performance Predictor & Study Planner',
    category: 'Machine Learning & EdTech AI',
    image: 'assets/projects/student-prediction.svg',
    summary: 'An end-to-end, production-grade Machine Learning application that predicts academic performance, analyzes individual subject marks, identifies weak subjects, generates personalized improvement warnings and suggestions, and creates an actionable 7-day personalized weekly study timetable.',
    architecture: [
      'Zero-Leakage ML Pipeline: Standalone preprocessing and regression pipeline using Scikit-learn (Random Forest, Gradient Boosting, Ridge) serialized via Joblib.',
      'Dynamic Subject Intake: Custom maximum marks, latest exam scores, confidence ratings, and strict human input validation (1.0–14.0 hrs/day).',
      'Configurable Passing & Warning Engine: Evaluates institutional passing thresholds (40%) and performance bands (Excellent, Good, Needs Improvement, Critical).',
      'Smart 7-Day Timetable Allocation: Intelligently balances student study schedules with dedicated revision slots for identified weak subjects.',
      'Interactive Streamlit UI: Standalone web application with historical CSV tracking, Seaborn/Matplotlib visual diagnostics, and zero external DB dependencies.'
    ],
    techStack: ['Python 3.12', 'Scikit-learn', 'Streamlit', 'Pandas', 'NumPy', 'Joblib', 'Matplotlib & Seaborn'],
    github: 'https://github.com/yadamgopikrishna/student-performance-predictor'
  },
  'portfolio-site': {
    title: 'Personal AI Engineer Portfolio Platform',
    category: 'Modern Web Architecture & UX',
    image: 'assets/projects/portfolio-preview.svg',
    summary: 'A production-grade, cinematic personal portfolio designed to showcase verified AI/ML projects, talking video telemetry, 10 official certification credentials, and interactive ATS resume preview.',
    architecture: [
      'Canvas Engine: Lightweight JavaScript particle physics canvas simulating neural constellation links.',
      'Video Controller: Custom video player with automatic reset-on-navigation and audio activation engine.',
      'ATS Document Integration: Embedded live resume preview and consolidated multi-certificate PDF bundle.',
      'Modern Design System: CSS Custom Properties, backdrop filters, glowing cyan/purple gradients, and responsive CSS grids.'
    ],
    techStack: ['HTML5', 'CSS3 (Glassmorphism)', 'JavaScript ES6+', 'Canvas API', 'Web APIs', 'GitHub Pages'],
    github: 'https://github.com/yadamgopikrishna/Portfolio'
  }
};

function initProjectModals() {
  const modalOverlay = document.getElementById('project-modal');
  const modalContent = document.getElementById('project-modal-content');
  const detailButtons = document.querySelectorAll('[data-project-id]');
  const closeBtn = document.getElementById('close-project-modal');

  if (!modalOverlay || !modalContent) return;

  function openProjectModal(projectId) {
    const data = projectData[projectId];
    if (!data) return;

    modalContent.innerHTML = `
      <div class="project-modal-header" style="margin-bottom: 1.5rem;">
        <span class="project-category-tag" style="position: static; display: inline-block; margin-bottom: 0.75rem;">${data.category}</span>
        <h2 style="font-size: 1.8rem; font-weight: 800; color: #f8fafc; line-height: 1.2;">${data.title}</h2>
      </div>

      <div style="border-radius: 14px; overflow: hidden; margin-bottom: 1.75rem; border: 1px solid rgba(56, 189, 248, 0.2);">
        <img src="${data.image}" alt="${data.title}" style="width: 100%; aspect-ratio: 16/9; object-fit: cover;">
      </div>

      <div style="margin-bottom: 1.75rem;">
        <h3 style="font-size: 1.1rem; font-weight: 700; color: #38bdf8; margin-bottom: 0.5rem;">Project Overview</h3>
        <p style="color: #cbd5e1; line-height: 1.7; font-size: 0.95rem;">${data.summary}</p>
      </div>

      <div style="margin-bottom: 1.75rem;">
        <h3 style="font-size: 1.1rem; font-weight: 700; color: #38bdf8; margin-bottom: 0.75rem;">System Architecture & Implementation</h3>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.6rem; color: #94a3b8; font-size: 0.9rem;">
          ${data.architecture.map(item => `<li style="position: relative; padding-left: 1.25rem;"><span style="position: absolute; left: 0; color: #00f2fe;">▹</span>${item}</li>`).join('')}
        </ul>
      </div>

      <div style="margin-bottom: 2rem;">
        <h3 style="font-size: 1.1rem; font-weight: 700; color: #38bdf8; margin-bottom: 0.75rem;">Technologies & Tools</h3>
        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
          ${data.techStack.map(tech => `<span class="tech-chip" style="background: rgba(30, 41, 59, 0.8); color: #38bdf8; font-weight: 600;">${tech}</span>`).join('')}
        </div>
      </div>

      <div style="display: flex; align-items: center; gap: 1rem; padding-top: 1.25rem; border-top: 1px solid rgba(255, 255, 255, 0.1);">
        <a href="${data.github}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="padding: 0.75rem 1.5rem; font-size: 0.9rem;">
          <i class="fa-brands fa-github"></i> View GitHub Repository
        </a>
        <button class="btn-outline" onclick="document.getElementById('project-modal').classList.remove('active'); document.body.style.overflow='';" style="padding: 0.75rem 1.5rem; font-size: 0.9rem;">
          Close Window
        </button>
      </div>
    `;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  detailButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = btn.getAttribute('data-project-id');
      openProjectModal(id);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

/* --------------------------------------------------------------------------
   11. Contact Form Real Email Dispatcher (FormSubmit AJAX + Mailto Fallback)
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const CONTACT_EMAIL = 'gopikrishnayadam53@gmail.com';
  const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;
  const statusEl = document.getElementById('form-status');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');
  const submitBtn = form.querySelector('.btn-form-submit');
  const originalBtnContent = submitBtn.innerHTML;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Clear inline validation state as the user edits
  [nameInput, emailInput, messageInput].forEach((field) => {
    field.addEventListener('input', () => {
      field.setCustomValidity('');
      field.removeAttribute('aria-invalid');
    });
  });

  function setStatus(type, text, mailtoHref, mailtoLabel) {
    if (!statusEl) return;
    statusEl.className = `form-status ${type}`;
    statusEl.setAttribute('role', type === 'error' ? 'alert' : 'status');
    statusEl.textContent = '';

    const icon = document.createElement('i');
    if (type === 'success') {
      icon.className = 'fa-solid fa-circle-check';
    } else if (type === 'warning') {
      icon.className = 'fa-solid fa-envelope-circle-check';
    } else {
      icon.className = 'fa-solid fa-circle-exclamation';
    }
    icon.setAttribute('aria-hidden', 'true');
    icon.style.marginTop = '0.15rem';
    icon.style.flexShrink = '0';

    const body = document.createElement('span');
    body.appendChild(document.createTextNode(text));
    if (mailtoHref && mailtoLabel) {
      body.appendChild(document.createTextNode(' '));
      const link = document.createElement('a');
      link.href = mailtoHref;
      link.textContent = mailtoLabel;
      body.appendChild(link);
    }

    statusEl.appendChild(icon);
    statusEl.appendChild(body);
    statusEl.hidden = false;
  }

  function buildMailtoUrl(name, email, subject, message) {
    const mailSubject = `[Portfolio] ${subject} — ${name}`;
    const mailBody = `Name: ${name}\nEmail: ${email}\nInquiry Type: ${subject}\n\n${message}`;
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
  }

  function resetButton(delayMs = 0) {
    const restore = () => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnContent;
      submitBtn.style.background = '';
    };
    if (delayMs > 0) {
      setTimeout(restore, delayMs);
    } else {
      restore();
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Silently ignore bot submissions caught by the honeypot field
    const honeyInput = form.querySelector('input[name="_honey"]');
    if (honeyInput && honeyInput.value.trim() !== '') {
      form.reset();
      return;
    }

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = subjectInput.value;
    const message = messageInput.value.trim();

    if (!name) {
      nameInput.setAttribute('aria-invalid', 'true');
      nameInput.focus();
      setStatus('error', 'Please enter your name.');
      showToast('Please enter your name.', 'error');
      return;
    }

    if (!email || !emailRegex.test(email)) {
      emailInput.setAttribute('aria-invalid', 'true');
      emailInput.focus();
      setStatus('error', 'Please enter a valid email address.');
      showToast('Please enter a valid email address.', 'error');
      return;
    }

    if (!message) {
      messageInput.setAttribute('aria-invalid', 'true');
      messageInput.focus();
      setStatus('error', 'Please enter your message.');
      showToast('Please enter your message.', 'error');
      return;
    }

    const mailtoHref = buildMailtoUrl(name, email, subject, message);

    // FormSubmit blocks requests sent directly from file:// pages
    if (window.location.protocol === 'file:') {
      setStatus(
        'warning',
        'Contact form delivery requires opening this site via HTTP/HTTPS (such as GitHub Pages). You can still send your message directly:',
        mailtoHref,
        `Email ${CONTACT_EMAIL}`
      );
      showToast('Please open this page on a web server or use the direct email link.', 'error');
      return;
    }

    // Loading state to prevent duplicate submissions
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin" aria-hidden="true"></i> <span>Sending Message...</span>';
    if (statusEl) statusEl.hidden = true;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(FORMSUBMIT_AJAX_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          inquiry_type: subject,
          message,
          _subject: `[Portfolio] ${subject} — from ${name}`,
          _replyto: email,
          _template: 'table',
          _captcha: 'false',
          _honey: ''
        }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      let data = {};
      try {
        data = await response.json();
      } catch (_) {
        data = {};
      }

      const apiSuccess = response.ok && (data.success === true || data.success === 'true');
      const apiMessage = typeof data.message === 'string' ? data.message : '';
      const needsActivation = /activat|confirm|verify/i.test(apiMessage);

      if (apiSuccess) {
        submitBtn.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> <span>Message Sent!</span>';
        submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
        setStatus(
          'success',
          `Thank you, ${name}! Your message has been delivered to ${CONTACT_EMAIL}. I will reply to ${email} soon.`
        );
        showToast(`Message sent successfully to ${CONTACT_EMAIL}!`, 'success');
        form.reset();
        resetButton(3500);
      } else if (needsActivation) {
        setStatus(
          'warning',
          `Almost ready! FormSubmit sent a one-time activation email to ${CONTACT_EMAIL}. Once activated, form messages arrive automatically. In the meantime, you can`,
          mailtoHref,
          'send via your email app.'
        );
        showToast(`One-time activation email sent to ${CONTACT_EMAIL}.`, 'warning');
        resetButton(0);
      } else {
        throw new Error(apiMessage || `Server returned status ${response.status}`);
      }
    } catch (err) {
      clearTimeout(timeoutId);
      console.error('Contact form submission failed:', err);
      setStatus(
        'error',
        `Could not send your message automatically right now. Please`,
        mailtoHref,
        `email ${CONTACT_EMAIL} directly.`
      );
      showToast('Failed to send message. Please use the direct email link below.', 'error');
      resetButton(0);
    }
  });
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container') || createToastContainer();
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.setAttribute('role', type === 'error' ? 'alert' : 'status');

  const icon = document.createElement('i');
  if (type === 'success') {
    icon.className = 'fa-solid fa-circle-check';
    icon.style.color = '#10b981';
  } else if (type === 'warning') {
    icon.className = 'fa-solid fa-envelope-circle-check';
    icon.style.color = '#f59e0b';
  } else {
    icon.className = 'fa-solid fa-circle-exclamation';
    icon.style.color = '#f43f5e';
  }
  icon.style.fontSize = '1.1rem';
  icon.setAttribute('aria-hidden', 'true');

  const textSpan = document.createElement('span');
  textSpan.textContent = message;

  toast.appendChild(icon);
  toast.appendChild(textSpan);
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 5000);
}

function createToastContainer() {
  const div = document.createElement('div');
  div.id = 'toast-container';
  div.className = 'toast-container';
  div.setAttribute('role', 'status');
  div.setAttribute('aria-live', 'polite');
  document.body.appendChild(div);
  return div;
}

/* --------------------------------------------------------------------------
   12. Back to Top Smooth Trigger
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById('back-to-top-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
