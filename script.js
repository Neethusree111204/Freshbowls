/* ============================================================
   FreshBowl — Interactive Functionality
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // ── State ──
  let cartCount = 0;

  // ── DOM Elements ──
  const cartCountEl = document.getElementById('cart-count');
  const hamburgerEl = document.getElementById('hamburger');
  const mobileNavEl = document.getElementById('mobile-nav');
  const toastEl = document.getElementById('toast');
  const toastText = document.getElementById('toast-text');
  const categoryTabs = document.querySelectorAll('.category-tab');
  const productCards = document.querySelectorAll('.product-card');
  const addButtons = document.querySelectorAll('.add-btn');
  const ghostLinks = document.querySelectorAll('.ghost-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  // ============================================================
  // SCROLL ANIMATIONS — Intersection Observer
  // ============================================================
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  };

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        scrollObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-up').forEach(el => {
    scrollObserver.observe(el);
  });

  // ============================================================
  // CATEGORY TAB FILTERING
  // ============================================================
  categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Update active state
      categoryTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const category = tab.dataset.category;

      // Filter cards with animation
      productCards.forEach((card, index) => {
        const cardCategory = card.dataset.category;
        const shouldShow = category === 'all' || cardCategory === category;

        if (shouldShow) {
          card.classList.remove('hidden');
          // Re-trigger fade animation with stagger
          card.style.opacity = '0';
          card.style.transform = 'translateY(24px)';
          setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, index * 60);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(24px)';
          setTimeout(() => {
            card.classList.add('hidden');
          }, 300);
        }
      });
    });
  });

  // ============================================================
  // ADD TO CART
  // ============================================================
  addButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();

      // Get product name
      const card = btn.closest('.product-card');
      const productName = card.querySelector('.product-card-name').textContent;

      // Update cart count
      cartCount++;
      cartCountEl.textContent = cartCount;

      // Bump animation
      cartCountEl.classList.add('bump');
      setTimeout(() => cartCountEl.classList.remove('bump'), 300);

      // Button click effect
      btn.style.transform = 'scale(0.85)';
      btn.textContent = '✓';
      setTimeout(() => {
        btn.style.transform = '';
        btn.textContent = '+';
      }, 800);

      // Show toast
      showToast(`${productName} added to your order!`);
    });
  });

  // Ghost links also add to cart
  ghostLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const card = link.closest('.product-card');
      if (!card) return;

      const productName = card.querySelector('.product-card-name').textContent;
      cartCount++;
      cartCountEl.textContent = cartCount;

      cartCountEl.classList.add('bump');
      setTimeout(() => cartCountEl.classList.remove('bump'), 300);

      showToast(`${productName} added to your order!`);
    });
  });

  // ============================================================
  // TOAST NOTIFICATION
  // ============================================================
  let toastTimeout;

  function showToast(message) {
    toastText.textContent = message;
    toastEl.classList.add('show');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2500);
  }

  // ============================================================
  // MOBILE HAMBURGER MENU
  // ============================================================
  hamburgerEl.addEventListener('click', () => {
    hamburgerEl.classList.toggle('active');
    mobileNavEl.classList.toggle('open');
    document.body.style.overflow = mobileNavEl.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile nav on link click
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburgerEl.classList.remove('active');
      mobileNavEl.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ============================================================
  // NAVBAR SCROLL BEHAVIOR
  // ============================================================
  const navbar = document.getElementById('navbar');
  let lastScrollY = 0;

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    // Add subtle shadow when scrolled
    if (currentScrollY > 20) {
      navbar.style.boxShadow = '0 2px 20px rgba(14, 21, 14, 0.06)';
    } else {
      navbar.style.boxShadow = 'none';
    }

    lastScrollY = currentScrollY;
  }, { passive: true });

  // ============================================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight;
        const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - navHeight - 20;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ============================================================
  // HERO CTA SCROLL TO MENU
  // ============================================================
  const heroCta = document.getElementById('hero-cta');
  const heroExplore = document.getElementById('hero-explore');

  if (heroCta) {
    heroCta.addEventListener('click', () => {
      const menuSection = document.getElementById('menu');
      if (menuSection) {
        const navHeight = navbar.offsetHeight;
        window.scrollTo({
          top: menuSection.getBoundingClientRect().top + window.scrollY - navHeight - 20,
          behavior: 'smooth'
        });
      }
    });
  }

  if (heroExplore) {
    heroExplore.addEventListener('click', () => {
      const menuSection = document.getElementById('menu');
      if (menuSection) {
        const navHeight = navbar.offsetHeight;
        window.scrollTo({
          top: menuSection.getBoundingClientRect().top + window.scrollY - navHeight - 20,
          behavior: 'smooth'
        });
      }
    });
  }

  // ============================================================
  // IMAGE LOADING — Progressive Enhancement
  // ============================================================
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');

  lazyImages.forEach(img => {
    img.addEventListener('load', () => {
      img.style.opacity = '0';
      img.style.transition = 'opacity 0.6s ease';
      requestAnimationFrame(() => {
        img.style.opacity = '1';
      });
    });
  });
});
