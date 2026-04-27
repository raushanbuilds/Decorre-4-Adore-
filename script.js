// ============================================
// 7 STAR INTERIOR - JAVASCRIPT
// ============================================

// ============================================
// CONFIG INJECTION — reads from config.js
// ============================================
function applyConfig() {
  const C = BUSINESS_CONFIG;

  // ── Page meta ──────────────────────────────
  document.title = C.metaTitle || C.businessName;
  const metaDesc = document.getElementById('meta-description');
  if (metaDesc) metaDesc.setAttribute('content', C.metaDescription || '');

  // ── Navbar logo ────────────────────────────
  // Keep the star symbol; only update surrounding text if you wish.
  // Logo subtitle (e.g. "INTERIOR · PATNA")
  const navLogoSubtitle = document.getElementById('nav-logo-subtitle');
  if (navLogoSubtitle) navLogoSubtitle.textContent = C.tagline || '';

  // ── Hero section ───────────────────────────
  const heroEyebrow = document.getElementById('hero-eyebrow');
  if (heroEyebrow) heroEyebrow.textContent = C.tagline || '';

  const heroHeading = document.getElementById('hero-heading');
  if (heroHeading) heroHeading.innerHTML = C.heroHeading || '';

  const heroSubtext = document.getElementById('hero-subtext');
  if (heroSubtext) heroSubtext.textContent = C.heroSubtext || '';

  // ── About section ──────────────────────────
  const aboutHeading = document.getElementById('about-heading');
  if (aboutHeading) aboutHeading.textContent = C.aboutHeading || '';

  const aboutPara1 = document.getElementById('about-para1');
  if (aboutPara1) aboutPara1.textContent = C.aboutPara1 || '';

  const aboutPara2 = document.getElementById('about-para2');
  if (aboutPara2) aboutPara2.textContent = C.aboutPara2 || '';

  // Stats
  if (C.stats && C.stats.length) {
    C.stats.forEach((stat, i) => {
      const numEl   = document.getElementById('stat-' + i);
      const labelEl = document.getElementById('stat-label-' + i);
      if (numEl)   numEl.textContent   = stat.number + (stat.suffix || '');
      if (labelEl) labelEl.textContent = stat.label  || '';
    });
  }

  // ── Services section ───────────────────────
  const servicesGrid = document.getElementById('services-grid');
  if (servicesGrid && C.services && C.services.length) {
    servicesGrid.innerHTML = C.services.map(service => `
      <div class="service-card">
        <div class="service-card-image">
          <img src="${service.image}" alt="${service.name}">
        </div>
        <div class="service-card-body">
          <div class="service-name-row">
            <h3 class="service-name">${service.name}</h3>
            <span class="service-arrow">↗</span>
          </div>
          <p class="service-desc">${service.description}</p>
        </div>
      </div>
    `).join('');
  }

  // ── Contact section ────────────────────────
  const contactPhoneLink = document.getElementById('contact-phone-link');
  if (contactPhoneLink) {
    contactPhoneLink.href        = 'tel:' + C.phone;
    contactPhoneLink.textContent = C.phone;
  }

  const contactWhatsappLink = document.getElementById('contact-whatsapp-link');
  if (contactWhatsappLink) {
    contactWhatsappLink.href = 'https://wa.me/' + C.whatsapp;
  }

  const contactAddress = document.getElementById('contact-address');
  if (contactAddress) contactAddress.textContent = C.address || '';

  // ── Footer ─────────────────────────────────
  const footerBusinessName = document.getElementById('footer-business-name');
  if (footerBusinessName) footerBusinessName.textContent = C.businessName || '';

  const footerTagline = document.getElementById('footer-tagline');
  if (footerTagline) footerTagline.textContent = C.footerTagline || '';

  const footerPhoneLink = document.getElementById('footer-phone-link');
  if (footerPhoneLink) {
    footerPhoneLink.href        = 'tel:' + C.phone;
    footerPhoneLink.textContent = C.phone;
  }

  const footerWhatsappLink = document.getElementById('footer-whatsapp-link');
  if (footerWhatsappLink) {
    footerWhatsappLink.href = 'https://wa.me/' + C.whatsapp;
  }

  const footerCopyright = document.getElementById('footer-copyright');
  if (footerCopyright) {
    footerCopyright.innerHTML = `&copy; ${C.copyrightYear} ${C.businessName}. All rights reserved.`;
  }

  // ── Social links ───────────────────────────
  const socialInstagram = document.getElementById('social-instagram');
  if (socialInstagram && C.social && C.social.instagram) {
    socialInstagram.href = C.social.instagram;
  }

  const socialFacebook = document.getElementById('social-facebook');
  if (socialFacebook && C.social && C.social.facebook) {
    socialFacebook.href = C.social.facebook;
  }

  const socialYoutube = document.getElementById('social-youtube');
  if (socialYoutube && C.social && C.social.youtube) {
    socialYoutube.href = C.social.youtube;
  }

  // ── WhatsApp number used in contact form ───
  // Stored on window so the form handler below can pick it up
  window._waNumber = C.whatsapp || '919297766777';
}

// Run config injection immediately (config.js loaded before this file)
applyConfig();

// ============================================
// HERO CINEMATIC SLIDER
// ============================================
(function initHeroSlider() {
  const C        = BUSINESS_CONFIG;
  const images   = C.heroImages   || [];
  const interval = C.sliderInterval || 4000;

  if (!images.length) return;

  const slider      = document.getElementById('hero-slider');
  const dotsWrap    = document.getElementById('hero-dots');
  const progressBar = document.getElementById('hero-progress-bar');
  const currentEl   = document.getElementById('hero-slide-current');
  const totalEl     = document.getElementById('hero-slide-total');

  if (!slider) return;

  // ── Build slides ──────────────────────────
  images.forEach((img, i) => {
    const slide = document.createElement('div');
    slide.className = 'hero-slide' + (i === 0 ? ' active' : '');
    slide.innerHTML = `<img src="${img.url}" alt="${img.alt}" loading="${i === 0 ? 'eager' : 'lazy'}">`;
    slider.appendChild(slide);
  });

  // ── Build dots ────────────────────────────
  if (dotsWrap) {
    images.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });
  }

  // ── Update total counter ──────────────────
  if (totalEl) totalEl.textContent = String(images.length).padStart(2, '0');

  // ── State ─────────────────────────────────
  let current   = 0;
  let timer     = null;
  let progTimer = null;
  let isPaused  = false;

  const slides  = slider.querySelectorAll('.hero-slide');
  const dots    = dotsWrap ? dotsWrap.querySelectorAll('.hero-dot') : [];

  // ── Go to slide N ─────────────────────────
  function goTo(n) {
    // Remove active from current slide
    slides[current].classList.remove('active');
    if (dots[current]) dots[current].classList.remove('active');

    current = (n + images.length) % images.length;

    // Translate the track
    slider.style.transform = `translateX(-${current * 100}%)`;

    // Activate new slide (triggers Ken Burns)
    slides[current].classList.add('active');
    if (dots[current]) dots[current].classList.add('active');

    // Update counter
    if (currentEl) currentEl.textContent = String(current + 1).padStart(2, '0');

    // Restart progress bar
    startProgress();
  }

  // ── Progress bar animation ─────────────────
  function startProgress() {
    if (!progressBar) return;
    clearTimeout(progTimer);
    progressBar.style.transition = 'none';
    progressBar.style.width = '0%';

    // Force reflow then animate
    void progressBar.offsetWidth;
    progressBar.style.transition = `width ${interval}ms linear`;
    progressBar.style.width = '100%';
  }

  // ── Auto-advance ──────────────────────────
  function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
      if (!isPaused) goTo(current + 1);
    }, interval);
  }

  // ── Pause on hover ────────────────────────
  const heroSection = document.getElementById('home');
  if (heroSection) {
    heroSection.addEventListener('mouseenter', () => { isPaused = true; });
    heroSection.addEventListener('mouseleave', () => { isPaused = false; });
  }

  // ── Touch / swipe support ─────────────────
  let touchStartX = 0;
  slider.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  slider.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) goTo(dx < 0 ? current + 1 : current - 1);
  }, { passive: true });

  // ── Keyboard navigation ───────────────────
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') goTo(current + 1);
    if (e.key === 'ArrowLeft')  goTo(current - 1);
  });

  // ── Init ──────────────────────────────────
  goTo(0);
  startTimer();
})();


const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-link');
const navHamburger = document.querySelector('.nav-hamburger');
const navLinksContainer = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Smooth Scroll for Navigation Links
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
      const offsetTop = targetSection.offsetTop - 72; // Navbar height
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// Mobile Menu Toggle
navHamburger.addEventListener('click', () => {
  navLinksContainer.style.display = navLinksContainer.style.display === 'flex' ? 'none' : 'flex';
});

// Close mobile menu when link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinksContainer.style.display = 'none';
  });
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const projectType = document.getElementById('project_type').value;
    const budget = document.getElementById('budget').value;
    const message = document.getElementById('message').value;
    
    // Validate form
    if (!name || !phone || !email || !projectType || !budget) {
      alert('Please fill in all required fields');
      return;
    }
    
    // Create WhatsApp message
    const whatsappMessage = `Hello! I'm interested in your interior design services.

Name: ${name}
Phone: ${phone}
Email: ${email}
Project Type: ${projectType}
Budget: ${budget}
Details: ${message}`;
    
    // Encode message for WhatsApp URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappNumber = window._waNumber || '919297766777';
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappURL, '_blank');
    
    // Reset form
    contactForm.reset();
  });
}

// CTA Button Scroll to Contact
const ctaButtons = document.querySelectorAll('.cta-primary, .nav-cta');

ctaButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      const offsetTop = contactSection.offsetTop - 72;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// Scroll to Portfolio from Hero
const viewPortfolioBtn = document.querySelector('.cta-secondary');
if (viewPortfolioBtn) {
  viewPortfolioBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const portfolioSection = document.querySelector('#portfolio');
    if (portfolioSection) {
      const offsetTop = portfolioSection.offsetTop - 72;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
}

// Scroll Spy - Highlight Active Navigation Link
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    
    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNavLink);

// Add active link styling
const style = document.createElement('style');
style.textContent = `
  .nav-link.active {
    color: var(--gold);
    font-weight: 500;
  }
`;
document.head.appendChild(style);

// Intersection Observer for Fade-In Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe service cards and portfolio items
const serviceCards = document.querySelectorAll('.service-card');
const portfolioItems = document.querySelectorAll('.portfolio-item');
const journalCards = document.querySelectorAll('.journal-card');
const packageCards = document.querySelectorAll('.package-card');

const elementsToObserve = [...serviceCards, ...portfolioItems, ...journalCards, ...packageCards];

elementsToObserve.forEach(element => {
  element.style.opacity = '0';
  element.style.transform = 'translateY(20px)';
  element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(element);
});

// Counter Animation for Stats
function animateCounter(element, target, duration = 2000) {
  let current = 0;
  const increment = target / (duration / 16);
  
  const counter = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target + '+';
      clearInterval(counter);
    } else {
      element.textContent = Math.floor(current) + '+';
    }
  }, 16);
}

// Observe stats section for counter animation
const statsSection = document.querySelector('.about-stats');
if (statsSection) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
        entry.target.classList.add('animated');
        const statNumbers = entry.target.querySelectorAll('.stat-number');
        
        statNumbers.forEach(stat => {
          const text = stat.textContent;
          const number = parseInt(text);
          if (!isNaN(number)) {
            animateCounter(stat, number);
          }
        });
      }
    });
  }, { threshold: 0.5 });
  
  statsObserver.observe(statsSection);
}

// Smooth Scroll Behavior for All Internal Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    
    // Skip if it's just "#"
    if (href === '#') {
      e.preventDefault();
      return;
    }
    
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offsetTop = target.offsetTop - 72;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// Package Card Hover Effect
const packageCardsHover = document.querySelectorAll('.package-card');
packageCardsHover.forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-8px)';
  });
  
  card.addEventListener('mouseleave', function() {
    if (!this.classList.contains('featured')) {
      this.style.transform = 'translateY(0)';
    }
  });
});

// Service Card Image Hover
const serviceCardImages = document.querySelectorAll('.service-card-image img');
serviceCardImages.forEach(img => {
  img.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.1)';
  });
  
  img.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
  });
});

// Portfolio Item Overlay Animation
const portfolioItems2 = document.querySelectorAll('.portfolio-item');
portfolioItems2.forEach(item => {
  item.addEventListener('mouseenter', function() {
    const overlay = this.querySelector('.portfolio-overlay');
    if (overlay) {
      overlay.style.opacity = '1';
      overlay.style.transform = 'translateY(0)';
    }
  });
  
  item.addEventListener('mouseleave', function() {
    const overlay = this.querySelector('.portfolio-overlay');
    if (overlay) {
      overlay.style.opacity = '0';
      overlay.style.transform = 'translateY(20px)';
    }
  });
});

// Journal Card Hover
const journalCardImages = document.querySelectorAll('.journal-image img');
journalCardImages.forEach(img => {
  img.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.1)';
  });
  
  img.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
  });
});

// Form Input Focus Effects
const formInputs = document.querySelectorAll('.contact-form input, .contact-form select, .contact-form textarea');
formInputs.forEach(input => {
  input.addEventListener('focus', function() {
    this.style.borderBottomColor = 'var(--gold)';
  });
  
  input.addEventListener('blur', function() {
    this.style.borderBottomColor = 'var(--border-dark)';
  });
});

// Lazy Load Images
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
        }
        observer.unobserve(img);
      }
    });
  });
  
  document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
  });
}

// Mobile Responsive Menu
function handleResize() {
  if (window.innerWidth > 768) {
    navLinksContainer.style.display = 'flex';
  } else {
    navLinksContainer.style.display = 'none';
  }
}

window.addEventListener('resize', handleResize);
handleResize();

// Prevent body scroll when mobile menu is open
function toggleBodyScroll(disable) {
  if (disable) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = 'auto';
  }
}

navHamburger.addEventListener('click', () => {
  const isOpen = navLinksContainer.style.display === 'flex';
  toggleBodyScroll(isOpen);
});

// Phone Number Click Handler
const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
phoneLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    // Allow default behavior on mobile
    if (!/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
      e.preventDefault();
    }
  });
});

// WhatsApp Link Handler
const whatsappLinks = document.querySelectorAll('a[href^="https://wa.me"]');
whatsappLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    // Allow default behavior
  });
});

// Scroll to Top Button (Optional)
function createScrollToTopButton() {
  const button = document.createElement('button');
  button.innerHTML = '↑';
  button.className = 'scroll-to-top';
  button.style.cssText = `
    position: fixed;
    bottom: 40px;
    right: 40px;
    width: 50px;
    height: 50px;
    background: var(--gold);
    color: var(--bg-dark);
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 24px;
    display: none;
    z-index: 999;
    transition: all 0.3s ease;
    font-weight: bold;
  `;
  
  document.body.appendChild(button);
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      button.style.display = 'flex';
      button.style.alignItems = 'center';
      button.style.justifyContent = 'center';
    } else {
      button.style.display = 'none';
    }
  });
  
  button.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
  
  button.addEventListener('mouseenter', () => {
    button.style.background = '#E8C96A';
    button.style.transform = 'scale(1.1)';
  });
  
  button.addEventListener('mouseleave', () => {
    button.style.background = 'var(--gold)';
    button.style.transform = 'scale(1)';
  });
}

createScrollToTopButton();

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  console.log('7 Star Interior website loaded successfully');
});
