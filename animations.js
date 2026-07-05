/* ============================================
   NEXT INSIGHT - ANIMATIONS & INTERACTIONS
   Scroll Animations, Parallax, dan Effects
   ============================================ */

class AnimationManager {
  constructor() {
    this.observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };
    
    this.init();
  }

  init() {
    this.setupScrollAnimations();
    this.setupParallax();
    this.setupCounterAnimation();
    this.setupHoverEffects();
    console.log('Animation Manager initialized');
  }

  // ============================================
  // SCROLL REVEAL ANIMATIONS
  // ============================================

  setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Add animation based on data attribute
          const animationType = entry.target.dataset.animation || 'fadeIn';
          entry.target.classList.add(`animate-${animationType}`);
          
          // Optional: unobserve after animation
          if (entry.target.dataset.animateOnce === 'true') {
            observer.unobserve(entry.target);
          }
        }
      });
    }, this.observerOptions);

    // Observe all elements with data-animation attribute
    document.querySelectorAll('[data-animation]').forEach(el => {
      observer.observe(el);
    });

    // Also observe cards and common elements
    document.querySelectorAll('.card, .article-card, .news-card, .category-card').forEach(el => {
      if (!el.dataset.animation) {
        el.dataset.animation = 'slideInUp';
      }
      observer.observe(el);
    });
  }

  // ============================================
  // PARALLAX EFFECT
  // ============================================

  setupParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    if (parallaxElements.length === 0) return;

    window.addEventListener('scroll', () => {
      parallaxElements.forEach(element => {
        const scrollPosition = window.scrollY;
        const elementOffset = element.offsetTop;
        const parallaxSpeed = element.dataset.parallax || 0.5;
        
        if (scrollPosition + window.innerHeight > elementOffset) {
          const yPos = (scrollPosition - elementOffset) * parallaxSpeed;
          element.style.transform = `translateY(${yPos}px)`;
        }
      });
    });
  }

  // ============================================
  // COUNTER ANIMATION
  // ============================================

  setupCounterAnimation() {
    const counterElements = document.querySelectorAll('[data-counter]');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
          this.animateCounter(entry.target);
          entry.target.dataset.animated = 'true';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counterElements.forEach(el => observer.observe(el));
  }

  animateCounter(element) {
    const target = parseInt(element.dataset.counter);
    const duration = parseInt(element.dataset.duration) || 2000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.floor(target * progress);
      
      element.textContent = current.toLocaleString();
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  }

  // ============================================
  // HOVER EFFECTS
  // ============================================

  setupHoverEffects() {
    // Card hover effect
    document.querySelectorAll('.card, .article-card, .news-card').forEach(card => {
      card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
      });

      card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
      });
    });

    // Button hover effect
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('mouseenter', function() {
        if (!this.classList.contains('btn-outline')) {
          this.style.transform = 'translateY(-2px)';
        }
      });

      btn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
      });
    });
  }

  // ============================================
  // SCROLL TO ELEMENT
  // ============================================

  scrollToElement(selector, offset = 100) {
    const element = document.querySelector(selector);
    if (!element) return;

    const elementPosition = element.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: elementPosition - offset,
      behavior: 'smooth'
    });
  }

  // ============================================
  // FADE IN ON SCROLL
  // ============================================

  fadeInOnScroll(selector, duration = 600) {
    const elements = document.querySelectorAll(selector);
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animation = `fadeIn ${duration}ms ease-in-out`;
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    elements.forEach(el => observer.observe(el));
  }

  // ============================================
  // STAGGER ANIMATION
  // ============================================

  staggerAnimation(selector, delay = 100) {
    const elements = document.querySelectorAll(selector);
    
    elements.forEach((el, index) => {
      el.style.animationDelay = `${index * delay}ms`;
      el.classList.add('animate-slideInUp');
    });
  }

  // ============================================
  // PULSE ANIMATION
  // ============================================

  addPulseAnimation(selector) {
    document.querySelectorAll(selector).forEach(el => {
      el.classList.add('animate-pulse');
    });
  }

  removePulseAnimation(selector) {
    document.querySelectorAll(selector).forEach(el => {
      el.classList.remove('animate-pulse');
    });
  }

  // ============================================
  // BOUNCE ANIMATION
  // ============================================

  addBounceAnimation(selector) {
    document.querySelectorAll(selector).forEach(el => {
      el.classList.add('animate-bounce');
    });
  }

  removeBounceAnimation(selector) {
    document.querySelectorAll(selector).forEach(el => {
      el.classList.remove('animate-bounce');
    });
  }

  // ============================================
  // TYPING EFFECT
  // ============================================

  typeText(element, text, speed = 50) {
    let index = 0;
    element.textContent = '';

    const type = () => {
      if (index < text.length) {
        element.textContent += text.charAt(index);
        index++;
        setTimeout(type, speed);
      }
    };

    type();
  }

  // ============================================
  // SMOOTH SCROLL
  // ============================================

  setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }

  // ============================================
  // LAZY LOAD IMAGES
  // ============================================

  setupLazyLoad() {
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.add('loaded');
            imageObserver.unobserve(img);
          }
        });
      });

      document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
      });
    }
  }

  // ============================================
  // SCROLL PROGRESS BAR
  // ============================================

  setupScrollProgressBar(selector = '.scroll-progress-bar') {
    const progressBar = document.querySelector(selector);
    if (!progressBar) return;

    window.addEventListener('scroll', () => {
      const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = (window.scrollY / windowHeight) * 100;
      progressBar.style.width = scrolled + '%';
    });
  }

  // ============================================
  // REVEAL ON SCROLL
  // ============================================

  revealOnScroll(selector) {
    const elements = document.querySelectorAll(selector);
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    elements.forEach(el => observer.observe(el));
  }
}

// Initialize on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.animationManager = new AnimationManager();
  });
} else {
  window.animationManager = new AnimationManager();
}

console.log('Animation Manager loaded');
