/* ============================================
   MAIN MODULE - Core Features
   ============================================ */

/* --- Toast Manager --- */
const ToastManager = (() => {
  let container;

  function init() {
    container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
  }

  function show(message, duration = 3000) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, duration);
  }

  return { init, show };
})();

/* --- Scroll Progress --- */
const ScrollProgress = (() => {
  let bar;

  function init() {
    bar = document.getElementById('scroll-progress');
    if (bar) {
      window.addEventListener('scroll', update, { passive: true });
    }
  }

  function update() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (bar) bar.style.width = progress + '%';
  }

  return { init };
})();

/* --- Navbar Scroll --- */
const Navbar = (() => {
  let navbar;

  function init() {
    navbar = document.querySelector('.navbar');
    if (navbar) {
      window.addEventListener('scroll', handleScroll, { passive: true });
      handleScroll();
    }
  }

  function handleScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  return { init };
})();

/* --- Bottom Nav --- */
const BottomNav = (() => {
  let morePanel = null;
  let moreBtn = null;
  let isMoreOpen = false;

  function init() {
    moreBtn = document.querySelector('.bottom-nav-more');
    morePanel = document.querySelector('.bottom-nav-more-panel');

    if (moreBtn && morePanel) {
      moreBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        isMoreOpen = !isMoreOpen;
        morePanel.classList.toggle('active', isMoreOpen);
      });

      document.addEventListener('click', (e) => {
        if (isMoreOpen && !morePanel.contains(e.target) && !moreBtn.contains(e.target)) {
          isMoreOpen = false;
          morePanel.classList.remove('active');
        }
      });
    }

    setActiveLink();
  }

  function setActiveLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.bottom-nav-item').forEach(item => {
      const href = item.getAttribute('href');
      if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        item.classList.add('active');
      }
    });
    // Also set active in more panel
    document.querySelectorAll('.bottom-nav-more-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPage) {
        link.classList.add('active');
      }
    });
  }

  return { init };
})();

/* --- Active Nav Link (desktop) --- */
const ActiveNav = (() => {
  function init() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  return { init };
})();

/* --- Back to Top --- */
const BackToTop = (() => {
  let btn;

  function init() {
    btn = document.querySelector('.back-to-top');
    if (btn) {
      window.addEventListener('scroll', handleScroll, { passive: true });
      btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      handleScroll();
    }
  }

  function handleScroll() {
    if (btn) {
      if (window.scrollY > 400) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }
  }

  return { init };
})();

/* --- Reveal on Scroll (IntersectionObserver) --- */
const RevealOnScroll = (() => {
  function init() {
    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children');
    if (elements.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(el => observer.observe(el));
  }

  return { init };
})();

/* --- Parallax --- */
const Parallax = (() => {
  function init() {
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
      window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        if (scrolled < window.innerHeight) {
          heroBg.style.transform = `scale(1.05) translateY(${scrolled * 0.3}px)`;
        }
      }, { passive: true });
    }
  }

  return { init };
})();

/* --- Loading Screen --- */
const LoadingScreen = (() => {
  function init() {
    const screen = document.getElementById('loading-screen');
    if (screen) {
      window.addEventListener('load', () => {
        setTimeout(() => {
          screen.classList.add('hidden');
          setTimeout(() => screen.remove(), 600);
        }, 1500);
      });
    }
  }

  return { init };
})();

/* --- Placeholder Image Generator --- */
const PlaceholderGenerator = (() => {
  const colors = {
    jisoo: '#ff6b9d',
    jennie: '#ff4081',
    rose: '#f48fb1',
    lisa: '#e91e63',
    album: '#333333',
    gallery: '#2d2d2d',
    hero: '#1a1a1a'
  };

  function create(text, color = '#333', width = 400, height = 400) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, color);
    grad.addColorStop(1, adjustColor(color, -30));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.font = `bold ${Math.floor(width / 5)}px 'Bebas Neue', Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, width / 2, height / 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, width - 20, height - 20);
    return canvas.toDataURL();
  }

  function adjustColor(hex, amount) {
    const num = parseInt(hex.replace('#', ''), 16);
    const r = Math.max(0, Math.min(255, (num >> 16) + amount));
    const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + amount));
    const b = Math.max(0, Math.min(255, (num & 0x0000FF) + amount));
    return `#${(1 << 24 | r << 16 | g << 8 | b).toString(16).slice(1)}`;
  }

  function getMemberColor(name) {
    return colors[name.toLowerCase()] || '#333333';
  }

  return { create, getMemberColor, colors };
})();

/* --- Modal Manager --- */
const ModalManager = (() => {
  let currentModal = null;

  function open(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      currentModal = modal;
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
      modal.addEventListener('click', handleOverlayClick);
      document.addEventListener('keydown', handleEsc);
    }
  }

  function close() {
    if (currentModal) {
      currentModal.classList.remove('active');
      document.body.style.overflow = '';
      currentModal.removeEventListener('click', handleOverlayClick);
      document.removeEventListener('keydown', handleEsc);
      currentModal = null;
    }
  }

  function handleOverlayClick(e) {
    if (e.target.classList.contains('modal-overlay')) {
      close();
    }
  }

  function handleEsc(e) {
    if (e.key === 'Escape') close();
  }

  return { open, close };
})();

/* --- Utility Functions --- */
const Utils = (() => {
  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  function debounce(fn, delay) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  return { formatTime, debounce };
})();

/* --- Init Everything --- */
document.addEventListener('DOMContentLoaded', () => {
  LoadingScreen.init();
  ToastManager.init();
  ScrollProgress.init();
  Navbar.init();
  BottomNav.init();
  ActiveNav.init();
  BackToTop.init();
  RevealOnScroll.init();
  Parallax.init();
  ThemeManager.init();
});
