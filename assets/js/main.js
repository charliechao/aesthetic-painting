document.addEventListener('DOMContentLoaded', async () => {
  // Load header and footer via fetch
  await Promise.all([
    loadComponent('header-placeholder', 'partials/header.html'),
    loadComponent('footer-placeholder', 'partials/footer.html')
  ]);

  // Initialize after components are loaded
  initializeApp();
});

async function loadComponent(placeholderId, componentPath) {
  const placeholder = document.getElementById(placeholderId);
  if (!placeholder) return;

  try {
    const response = await fetch(componentPath);
    if (!response.ok) throw new Error(`Failed to load ${componentPath}`);
    const html = await response.text();
    placeholder.innerHTML = html;
  } catch (error) {
    console.error(`Error loading component: ${error.message}`);
  }
}

function initializeApp() {
  // Set current year in footer
  const yearElement = document.getElementById('currentYear');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Highlight active nav link
  highlightActiveNavLink();

  // Mobile menu toggle
  const toggle = document.getElementById('mobileToggle');
  const mobileNav = document.getElementById('mobileNav');
  const mobileLinks = document.querySelectorAll('#mobileNav .mobile-link');

  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      mobileNav.classList.toggle('hidden');
    });
  }

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.add('hidden');
    });
  });

  // Gallery filter
  const filterButtons = document.querySelectorAll('[data-filter]');
  const galleryItems = document.querySelectorAll('[data-category]');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-filter');
      filterButtons.forEach((b) => b.classList.remove('active-filter'));
      btn.classList.add('active-filter');

      galleryItems.forEach((item) => {
        const matches = category === 'All' || item.getAttribute('data-category') === category;
        item.classList.toggle('hidden', !matches);
      });
    });
  });

  // Initialize Lucide icons
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  // Testimonial Slider
  initTestimonialSlider();
}

function highlightActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  // Desktop nav links
  document.querySelectorAll('#desktopNav .nav-link').forEach(link => {
    const linkPage = link.getAttribute('data-page');
    if (linkPage === currentPage) {
      link.classList.add('text-primary', 'font-semibold');
      link.classList.remove('text-charcoal/80');
    } else {
      link.classList.add('text-charcoal/80', 'hover:text-primary', 'transition-colors');
      link.classList.remove('text-primary', 'font-semibold');
    }
  });

  // Mobile nav links
  document.querySelectorAll('#mobileNav .mobile-link').forEach(link => {
    const linkPage = link.getAttribute('data-page');
    if (linkPage === currentPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

function initTestimonialSlider() {
  const track = document.getElementById('testimonialTrack');
  if (!track) return;

  const cards = track.querySelectorAll('.testimonial-card');
  let index = 0;
  let interval;

  function getVisibleCards() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  }

  function moveSlider() {
    const visible = getVisibleCards();
    const total = cards.length;

    index++;
    if (index > total - visible) {
      index = 0;
    }

    const cardWidth = cards[0].offsetWidth;
    const gap = 24; // 1.5rem = 24px
    const offset = index * (cardWidth + gap);

    track.style.transform = `translateX(-${offset}px)`;
  }

  function startInterval() {
    if (interval) clearInterval(interval);
    interval = setInterval(moveSlider, 5000);
  }

  // Initialize
  setTimeout(() => {
    startInterval();
  }, 100);

  // Pause on hover
  const container = document.querySelector('.testimonials-container');
  if (container) {
    container.addEventListener('mouseenter', () => clearInterval(interval));
    container.addEventListener('mouseleave', () => startInterval());
  }

  // Responsive reset
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      index = 0;
      track.style.transition = 'none';
      track.style.transform = 'translateX(0)';
      setTimeout(() => {
        track.style.transition = 'transform 0.6s cubic-bezier(0.65, 0, 0.35, 1)';
      }, 50);
    }, 250);
  });
}
