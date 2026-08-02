/* ==========================================================================
   PORTFOLIO INTERACTIVE JAVASCRIPT LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Init features
  initTheme();
  initNavbar();
  initTypingEffect();
  initStatsCounter();
  initSkillsFilter();
  initProjectsFilter();
  initProjectModal();
  initContactForm();
  initCopyButtons();
  initBackToTop();
});

/* --------------------------------------------------------------------------
   1. Theme Switcher (Dark / Light)
   -------------------------------------------------------------------------- */
function initTheme() {
  const themeBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = themeBtn ? themeBtn.querySelector('.theme-icon') : null;
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';

  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('portfolio-theme', newTheme);
      updateThemeIcon(newTheme);
      showToast(`Switched to ${newTheme} theme`);
    });
  }

  function updateThemeIcon(theme) {
    if (!themeIcon) return;
    if (theme === 'light') {
      themeIcon.className = 'theme-icon fa-solid fa-moon';
    } else {
      themeIcon.className = 'theme-icon fa-solid fa-sun';
    }
  }
}

/* --------------------------------------------------------------------------
   2. Navbar Scroll & Mobile Menu
   -------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  const links = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    highlightNavOnScroll();
  });

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-active');
      const icon = mobileBtn.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
      }
    });
  }

  links.forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks) navLinks.classList.remove('mobile-active');
    });
  });

  function highlightNavOnScroll() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 200;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      const targetLink = document.querySelector(`.nav-link[href="#${id}"]`);

      if (scrollPos >= top && scrollPos < top + height) {
        links.forEach(l => l.classList.remove('active'));
        if (targetLink) targetLink.classList.add('active');
      }
    });
  }
}

/* --------------------------------------------------------------------------
   3. Hero Section Dynamic Typing Effect
   -------------------------------------------------------------------------- */
function initTypingEffect() {
  const typingElement = document.getElementById('typing-text');
  if (!typingElement) return;

  const phrases = [
    'Full-Stack Developer',
    'UI/UX Designer',
    'AI & Cloud Architect',
    'Creative Technologist'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typeSpeed = 100;
  const backSpeed = 50;
  const pauseTime = 2000;

  function type() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      setTimeout(type, pauseTime);
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(type, 500);
    } else {
      setTimeout(type, isDeleting ? backSpeed : typeSpeed);
    }
  }

  type();
}

/* --------------------------------------------------------------------------
   4. Animated Stats Counter
   -------------------------------------------------------------------------- */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  let started = false;

  window.addEventListener('scroll', () => {
    const statsSection = document.getElementById('about');
    if (!statsSection) return;

    const sectionPos = statsSection.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.3;

    if (sectionPos < screenPos && !started) {
      started = true;
      statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target') || '0', 10);
        const duration = 2000;
        const step = Math.ceil(target / (duration / 16));
        let count = 0;

        const counter = setInterval(() => {
          count += step;
          if (count >= target) {
            stat.textContent = target + '+';
            clearInterval(counter);
          } else {
            stat.textContent = count + '+';
          }
        }, 16);
      });
    }
  });
}

/* --------------------------------------------------------------------------
   5. Skills Matrix Filtering & Progress Bars
   -------------------------------------------------------------------------- */
function initSkillsFilter() {
  const tabs = document.querySelectorAll('.skill-tab');
  const skillCards = document.querySelectorAll('.skill-card');
  const progressBars = document.querySelectorAll('.progress-bar-fill');

  // Trigger progress bar widths
  window.addEventListener('scroll', animateSkills);
  animateSkills(); // check on load

  function animateSkills() {
    const skillsSection = document.getElementById('skills');
    if (!skillsSection) return;

    const top = skillsSection.getBoundingClientRect().top;
    if (top < window.innerHeight / 1.2) {
      progressBars.forEach(bar => {
        const targetWidth = bar.getAttribute('data-width') || '85%';
        bar.style.width = targetWidth;
      });
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-skill-category');

      skillCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   6. Projects Gallery Filter
   -------------------------------------------------------------------------- */
function initProjectsFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCat = card.getAttribute('data-project-category');
        if (category === 'all' || cardCat === category) {
          card.style.display = 'flex';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
          card.style.opacity = '0';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   7. Project Detail Modal
   -------------------------------------------------------------------------- */
const projectsData = {
  1: {
    title: 'AI Web Analytics Dashboard',
    category: 'Web App / AI',
    image: 'assets/dashboard.jpg',
    description: 'A comprehensive real-time analytics web dashboard powered by machine learning algorithms for predictive traffic modeling, user cohort visualization, and automated anomaly detection.',
    tech: ['React', 'TypeScript', 'Node.js', 'Chart.js', 'TailwindCSS', 'Python / FastAPI'],
    liveUrl: '#',
    githubUrl: '#'
  },
  2: {
    title: 'Luxury E-Commerce Platform',
    category: 'Full Stack',
    image: 'assets/ecommerce.jpg',
    description: 'An ultra-fast e-commerce shopping experience featuring dark mode luxury aesthetics, instant search indexing, Stripe payment processing, and interactive product customization previews.',
    tech: ['Next.js', 'GraphQL', 'Stripe API', 'PostgreSQL', 'Framer Motion'],
    liveUrl: '#',
    githubUrl: '#'
  },
  3: {
    title: 'Futuristic SaaS Workspace',
    category: 'SaaS Tool',
    image: 'assets/saas.jpg',
    description: 'A developer productivity SaaS application with integrated code snippet vaults, collaborative visual whiteboard canvas, and team workflow automation tools.',
    tech: ['Vue.js 3', 'WebSockets', 'Tailwind', 'Express', 'MongoDB'],
    liveUrl: '#',
    githubUrl: '#'
  }
};

function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const detailBtns = document.querySelectorAll('.view-project-detail');

  detailBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = btn.getAttribute('data-project-id');
      const data = projectsData[id];

      if (data && modal) {
        document.getElementById('modal-title').textContent = data.title;
        document.getElementById('modal-category').textContent = data.category;
        document.getElementById('modal-img').src = data.image;
        document.getElementById('modal-desc').textContent = data.description;
        
        const techWrap = document.getElementById('modal-tech');
        techWrap.innerHTML = data.tech.map(t => `<span class="tech-tag">${t}</span>`).join('');

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  function closeModal() {
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

/* --------------------------------------------------------------------------
   8. Contact Form Handler & Validation
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const message = document.getElementById('form-message').value.trim();

    if (!name || !email || !message) {
      showToast('Please fill out all required fields!', 'error');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

    // Simulate Network Request
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      form.reset();
      showToast('Thank you! Your message has been sent successfully.', 'success');
    }, 1500);
  });
}

/* --------------------------------------------------------------------------
   9. Copy To Clipboard
   -------------------------------------------------------------------------- */
function initCopyButtons() {
  const copyBtns = document.querySelectorAll('.copy-btn');
  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`Copied "${textToCopy}" to clipboard!`);
        });
      }
    });
  });
}

/* --------------------------------------------------------------------------
   10. Back to Top Button
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const backBtn = document.getElementById('back-to-top');
  if (!backBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backBtn.classList.add('visible');
    } else {
      backBtn.classList.remove('visible');
    }
  });

  backBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* --------------------------------------------------------------------------
   11. Helper Toast Notification System
   -------------------------------------------------------------------------- */
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  
  const iconClass = type === 'error' ? 'fa-triangle-exclamation' : 'fa-circle-check';
  const iconColor = type === 'error' ? '#ef4444' : '#00f2fe';

  toast.innerHTML = `
    <i class="fa-solid ${iconClass}" style="color: ${iconColor};"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('show');
  }, 10);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3500);
}
