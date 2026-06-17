/**
 * NexCore AI — Landing Page Logic
 * GSAP Animations, Interactions, Carousel, FAQ, Counters
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Register GSAP plugins
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ==========================================
  // Navbar Glassmorphism on Scroll
  // ==========================================
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  const handleScroll = () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  };

  window.addEventListener('scroll', handleScroll, { passive: true });

  // ==========================================
  // Mobile Menu Toggle
  // ==========================================
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('menu-icon');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      if (isHidden) {
        mobileMenu.classList.remove('hidden');
        mobileMenu.style.opacity = '0';
        mobileMenu.style.transform = 'translateY(-10px)';
        requestAnimationFrame(() => {
          mobileMenu.style.transition = 'all 0.3s ease';
          mobileMenu.style.opacity = '1';
          mobileMenu.style.transform = 'translateY(0)';
        });
        if (menuIcon) menuIcon.setAttribute('data-lucide', 'x');
      } else {
        mobileMenu.style.opacity = '0';
        mobileMenu.style.transform = 'translateY(-10px)';
        setTimeout(() => {
          mobileMenu.classList.add('hidden');
        }, 300);
        if (menuIcon) menuIcon.setAttribute('data-lucide', 'menu');
      }
      if (typeof lucide !== 'undefined') lucide.createIcons();
    });
  }

  // ==========================================
  // Smooth Scroll for Anchor Links
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
        // Close mobile menu if open
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
          mobileMenu.classList.add('hidden');
          mobileMenu.style.opacity = '';
          mobileMenu.style.transform = '';
          if (menuIcon) menuIcon.setAttribute('data-lucide', 'menu');
          if (typeof lucide !== 'undefined') lucide.createIcons();
        }
      }
    });
  });

  // ==========================================
  // GSAP Animations
  // ==========================================
  if (typeof gsap !== 'undefined' && !prefersReducedMotion) {
    // Hero Entrance Timeline
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Set initial states for hero elements
    gsap.set('.hero-headline', { y: 60, opacity: 0 });
    gsap.set('.hero-sub', { y: 40, opacity: 0 });
    gsap.set('.hero-cta', { y: 30, opacity: 0 });
    gsap.set('.hero-dashboard', { scale: 0.92, opacity: 0 });
    gsap.set('.float-card', { y: 20, opacity: 0 });

    heroTl
      .to('.hero-headline', { y: 0, opacity: 1, duration: 1, stagger: 0.12 })
      .to('.hero-sub', { y: 0, opacity: 1, duration: 0.9 }, '-=0.6')
      .to('.hero-cta', { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 }, '-=0.5')
      .to('.hero-dashboard', { scale: 1, opacity: 1, duration: 1.3, ease: 'power2.out' }, '-=0.7')
      .to('.float-card', { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'back.out(1.4)' }, '-=0.8');

    // Hero Mouse Parallax
    const heroSection = document.getElementById('home');
    const floatCards = document.querySelectorAll('.float-card');

    if (heroSection && floatCards.length) {
      heroSection.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 25;
        const y = (e.clientY / window.innerHeight - 0.5) * 25;

        floatCards.forEach((card, i) => {
          const depth = (i + 1) * 0.5;
          gsap.to(card, {
            x: x * depth,
            y: y * depth,
            duration: 1.2,
            ease: 'power2.out',
            overwrite: 'auto'
          });
        });
      });
    }

    // Section Reveals (fade up)
    const revealSections = document.querySelectorAll('.reveal-section');
    revealSections.forEach(section => {
      const children = section.children;
      if (children.length === 0) return;

      gsap.fromTo(
        children,
        { y: 45, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    // Stats Counter Animation
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
      const targetRaw = stat.getAttribute('data-target');
      const isDecimal = stat.getAttribute('data-decimal') === 'true';
      const suffix = stat.getAttribute('data-suffix') || '';
      const target = parseFloat(targetRaw);

      const counterObj = { val: 0 };

      gsap.to(counterObj, {
        val: target,
        duration: 2.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: stat,
          start: 'top 85%',
          once: true
        },
        onUpdate: () => {
          if (isDecimal) {
            stat.textContent = counterObj.val.toFixed(1) + suffix;
          } else {
            stat.textContent = Math.round(counterObj.val).toLocaleString() + suffix;
          }
        }
      });
    });

    // Inline counters in Why Choose Us
    const inlineCounters = document.querySelectorAll('.inline-counter');
    inlineCounters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      const innerObj = { val: 0 };

      gsap.to(innerObj, {
        val: target,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: counter,
          start: 'top 90%',
          once: true
        },
        onUpdate: () => {
          counter.textContent = Math.round(innerObj.val);
        }
      });
    });

    // ==========================================
    // Trusted Logos Animation
    // ==========================================
    const trustedLogos = document.querySelectorAll('.trusted-logo');
    gsap.fromTo(trustedLogos,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 0.45,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.trusted-logo',
          start: 'top 90%'
        }
      }
    );

    // ==========================================
    // Feature Cards Stagger Animation
    // ==========================================
    const featureCards = document.querySelectorAll('.feature-card');
    gsap.fromTo(featureCards,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#features',
          start: 'top 80%'
        }
      }
    );

    // ==========================================
    // Product Showcase Grid Animation
    // ==========================================
    const showcaseGrid = document.getElementById('showcase-grid');
    if (showcaseGrid) {
      const showcaseCards = showcaseGrid.children;
      gsap.fromTo(showcaseCards,
        { y: 40, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: showcaseGrid,
            start: 'top 85%'
          }
        }
      );
    }

    // ==========================================
    // Testimonial Carousel
    // ==========================================
    const testimonialTrack = document.getElementById('testimonial-track');
    const testimonialDots = document.querySelectorAll('.testimonial-dot');
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    let currentSlide = 0;
    let autoSlideInterval;

    const goToSlide = (index) => {
      currentSlide = index;
      gsap.to(testimonialTrack, {
        x: -currentSlide * 100 + '%',
        duration: 0.6,
        ease: 'power2.inOut'
      });

      testimonialDots.forEach((dot, i) => {
        if (i === currentSlide) {
          dot.classList.remove('bg-white/20');
          dot.classList.add('bg-primary');
          gsap.to(dot, { scale: 1.2, duration: 0.3 });
        } else {
          dot.classList.remove('bg-primary');
          dot.classList.add('bg-white/20');
          gsap.to(dot, { scale: 1, duration: 0.3 });
        }
      });
    };

    testimonialDots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        goToSlide(index);
        resetAutoSlide();
      });
    });

    const startAutoSlide = () => {
      autoSlideInterval = setInterval(() => {
        currentSlide = (currentSlide + 1) % testimonialSlides.length;
        goToSlide(currentSlide);
      }, 5000);
    };

    const resetAutoSlide = () => {
      clearInterval(autoSlideInterval);
      startAutoSlide();
    };

    if (testimonialSlides.length > 0) {
      startAutoSlide();
    }

    // Testimonial slide entrance animation
    testimonialSlides.forEach((slide, i) => {
      gsap.fromTo(slide,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: slide,
            start: 'top 90%'
          }
        }
      );
    });

    // ==========================================
    // Pricing Cards Animation
    // ==========================================
    const pricingCards = document.querySelectorAll('#pricing .glass');
    gsap.fromTo(pricingCards,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#pricing',
          start: 'top 80%'
        }
      }
    );

    // Popular pricing card highlight animation
    const popularCard = document.querySelector('.pricing-popular');
    if (popularCard) {
      gsap.fromTo(popularCard,
        { scale: 1.05 },
        {
          scale: 1,
          duration: 0.6,
          ease: 'elastic.out(1, 0.5)',
          scrollTrigger: {
            trigger: '#pricing',
            start: 'top 80%'
          }
        }
      );
    }

    // ==========================================
    // FAQ Accordion
    // ==========================================
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach((item, index) => {
      const btn = item.querySelector('.faq-btn');
      
      gsap.fromTo(item,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '#faq-container',
            start: 'top 85%'
          }
        }
      );

      btn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all other items
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
          }
        });

        // Toggle current item
        item.classList.toggle('active', !isActive);
      });
    });

    // ==========================================
    // CTA Section Animation
    // ==========================================
    const ctaSection = document.querySelector('.bg-animated-gradient');
    if (ctaSection) {
      gsap.fromTo(ctaSection,
        { scale: 0.95, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ctaSection,
            start: 'top 85%'
          }
        }
      );

      // Animate CTA content
      gsap.fromTo(ctaSection.querySelectorAll('h2, p, a'),
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: ctaSection,
            start: 'top 80%'
          }
        }
      );
    }

    // ==========================================
    // Footer Animation
    // ==========================================
    const footer = document.getElementById('contact');
    if (footer) {
      gsap.fromTo(footer.children,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footer,
            start: 'top 90%'
          }
        }
      );
    }

    // ==========================================
    // Scroll Progress Indicator
    // ==========================================
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      height: 3px;
      background: linear-gradient(90deg, var(--primary), var(--secondary));
      z-index: 9999;
      transform-origin: left;
      transform: scaleX(0);
    `;
    document.body.appendChild(progressBar);

    gsap.to(progressBar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3
      }
    });

    // ==========================================
    // Magnetic Button Effect
    // ==========================================
    const magneticButtons = document.querySelectorAll('.btn-primary');
    magneticButtons.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(btn, {
          x: x * 0.3,
          y: y * 0.3,
          duration: 0.3,
          ease: 'power2.out'
        });
      });

      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: 'elastic.out(1, 0.3)'
        });
      });
    });

    // ==========================================
    // Text Reveal Animation for Headings
    // ==========================================
    const headings = document.querySelectorAll('h2, h3');
    headings.forEach(heading => {
      const text = heading.textContent;
      heading.innerHTML = '';
      
      text.split('').forEach((char, i) => {
        const span = document.createElement('span');
        span.textContent = char === ' ' ? '\u00A0' : char;
        span.style.display = 'inline-block';
        span.style.opacity = '0';
        span.style.transform = 'translateY(20px)';
        heading.appendChild(span);
      });

      gsap.to(heading.querySelectorAll('span'), {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.02,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: heading,
          start: 'top 90%'
        }
      });
    });

    // ==========================================
    // Parallax Background Glows
    // ==========================================
    const glows = document.querySelectorAll('.bg-primary\\/20, .bg-secondary\\/20, .bg-accent\\/10');
    glows.forEach(glow => {
      gsap.to(glow, {
        x: 'random(-50, 50)',
        y: 'random(-50, 50)',
        duration: 'random(8, 12)',
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    });

    // ==========================================
    // Image Reveal Animation
    // ==========================================
    const images = document.querySelectorAll('img');
    images.forEach(img => {
      gsap.fromTo(img,
        { scale: 1.1, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: img,
            start: 'top 95%'
          }
        }
      );
    });

    // ==========================================
    // Stats Bar Animation
    // ==========================================
    const progressBars = document.querySelectorAll('.h-1.bg-white\\/10, .h-2.bg-white\\/5');
    progressBars.forEach(bar => {
      const fill = bar.querySelector('[class*="bg-primary"], [class*="bg-secondary"], [class*="bg-accent"]');
      if (fill) {
        gsap.fromTo(fill,
          { width: 0 },
          {
            width: fill.style.width || fill.classList.contains('w-3/4') ? '75%' : '50%',
            duration: 1.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: bar,
              start: 'top 90%'
            }
          }
        );
      }
    });

    // ==========================================
    // Cursor Glow Effect
    // ==========================================
    const cursorGlow = document.createElement('div');
    cursorGlow.className = 'cursor-glow';
    cursorGlow.style.cssText = `
      position: fixed;
      width: 300px;
      height: 300px;
      background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%);
      border-radius: 50%;
      pointer-events: none;
      z-index: 9998;
      transform: translate(-50%, -50%);
      opacity: 0;
      transition: opacity 0.3s;
    `;
    document.body.appendChild(cursorGlow);

    document.addEventListener('mousemove', (e) => {
      gsap.to(cursorGlow, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: 'power2.out'
      });
      cursorGlow.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
      cursorGlow.style.opacity = '0';
    });

    // ==========================================
    // Card Tilt Effect on Hover
    // ==========================================
    const tiltCards = document.querySelectorAll('.glass');
    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        gsap.to(card, {
          rotateX: rotateX,
          rotateY: rotateY,
          duration: 0.3,
          ease: 'power2.out',
          transformPerspective: 1000
        });
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.5,
          ease: 'power2.out'
        });
      });
    });

    // ==========================================
    // Ripple Effect on Buttons
    // ==========================================
    document.querySelectorAll('button, a.btn-primary').forEach(btn => {
      btn.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.style.cssText = `
          position: absolute;
          background: rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          transform: scale(0);
          animation: ripple 0.6s linear;
          pointer-events: none;
        `;
        ripple.style.left = e.clientX - rect.left + 'px';
        ripple.style.top = e.clientY - rect.top + 'px';
        ripple.style.width = ripple.style.height = Math.max(rect.width, rect.height) + 'px';
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
      });
    });

    // Add ripple animation to CSS
    const style = document.createElement('style');
    style.textContent = `
      @keyframes ripple {
        to {
          transform: scale(4);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);

    // ==========================================
    // Number Counter Animation for Dashboard
    // ==========================================
    const dashboardNumbers = document.querySelectorAll('.hero-dashboard .font-bold');
    dashboardNumbers.forEach(num => {
      const originalText = num.textContent;
      const hasPrefix = originalText.startsWith('$');
      const hasSuffix = originalText.includes('%') || originalText.includes('+');
      const value = parseFloat(originalText.replace(/[^0-9.]/g, ''));
      
      if (!isNaN(value)) {
        const counterObj = { val: 0 };
        gsap.to(counterObj, {
          val: value,
          duration: 2,
          ease: 'power2.out',
          delay: 1.5,
          onUpdate: () => {
            let displayVal = counterObj.val;
            if (originalText.includes('k') || originalText.includes('K')) {
              displayVal = (counterObj.val / 1000).toFixed(1) + 'k';
            } else if (originalText.includes(',')) {
              displayVal = Math.round(counterObj.val).toLocaleString();
            } else {
              displayVal = Math.round(counterObj.val);
            }
            num.textContent = (hasPrefix ? '$' : '') + displayVal + (hasSuffix ? '%' : '');
          }
        });
      }
    });

    // ==========================================
    // Stagger Animation for List Items
    // ==========================================
    const lists = document.querySelectorAll('ul');
    lists.forEach(list => {
      const items = list.querySelectorAll('li');
      gsap.fromTo(items,
        { x: -20, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: list,
            start: 'top 90%'
          }
        }
      );
    });

    // ==========================================
    // Icon Pulse Animation
    // ==========================================
    const icons = document.querySelectorAll('[data-lucide]');
    icons.forEach(icon => {
      icon.parentElement.addEventListener('mouseenter', () => {
        gsap.to(icon, {
          scale: 1.2,
          rotation: 5,
          duration: 0.3,
          ease: 'back.out(1.7)'
        });
      });

      icon.parentElement.addEventListener('mouseleave', () => {
        gsap.to(icon, {
          scale: 1,
          rotation: 0,
          duration: 0.3,
          ease: 'power2.out'
        });
      });
    });

    // ==========================================
    // Section Border Glow Animation
    // ==========================================
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
      gsap.fromTo(section,
        { borderColor: 'rgba(255, 255, 255, 0.05)' },
        {
          borderColor: 'rgba(255, 255, 255, 0.1)',
          duration: 0.5,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play reverse play reverse'
          }
        }
      );
    });

    // ==========================================
    // Watch Demo Button Modal
    // ==========================================
    const watchDemoBtn = document.getElementById('watch-demo');
    if (watchDemoBtn) {
      watchDemoBtn.addEventListener('click', () => {
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'demo-modal';
        modal.style.cssText = `
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.9);
          backdrop-filter: blur(10px);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
        `;
        
        const modalContent = document.createElement('div');
        modalContent.className = 'glass-strong rounded-2xl p-8 max-w-2xl w-full mx-4 border border-white/10';
        modalContent.style.cssText = 'transform: scale(0.9);';
        
        modalContent.innerHTML = `
          <div class="flex justify-between items-center mb-6">
            <h3 class="text-2xl font-bold">Product Demo</h3>
            <button class="close-modal p-2 hover:bg-white/10 rounded-lg transition-colors">
              <i data-lucide="x" class="w-6 h-6"></i>
            </button>
          </div>
          <div class="aspect-video bg-dark/50 rounded-xl flex items-center justify-center">
            <div class="text-center">
              <i data-lucide="play-circle" class="w-20 h-20 mx-auto mb-4 text-primary/50"></i>
              <p class="text-light/50">Demo video would play here</p>
            </div>
          </div>
        `;
        
        modal.appendChild(modalContent);
        document.body.appendChild(modal);
        
        if (typeof lucide !== 'undefined') lucide.createIcons();
        
        // Animate in
        gsap.to(modal, { opacity: 1, duration: 0.3 });
        gsap.to(modalContent, { scale: 1, duration: 0.3, ease: 'back.out(1.2)' });
        
        // Close modal
        const closeModal = () => {
          gsap.to(modal, { opacity: 0, duration: 0.3 });
          gsap.to(modalContent, { scale: 0.9, duration: 0.3 });
          setTimeout(() => modal.remove(), 300);
        };
        
        modal.querySelector('.close-modal').addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
          if (e.target === modal) closeModal();
        });
      });
    }

    // ==========================================
    // Smooth Scroll to Top Button
    // ==========================================
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.innerHTML = '<i data-lucide="arrow-up" class="w-5 h-5"></i>';
    scrollTopBtn.style.cssText = `
      position: fixed;
      bottom: 30px;
      right: 30px;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      border: none;
      cursor: pointer;
      opacity: 0;
      transform: translateY(20px);
      transition: all 0.3s ease;
      z-index: 9999;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      box-shadow: 0 4px 20px rgba(99, 102, 241, 0.4);
    `;
    document.body.appendChild(scrollTopBtn);
    
    if (typeof lucide !== 'undefined') lucide.createIcons();

    ScrollTrigger.create({
      start: 'top -100',
      end: 99999,
      toggleClass: { className: 'visible', targets: scrollTopBtn }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Add visible class styles
    const scrollTopStyle = document.createElement('style');
    scrollTopStyle.textContent = `
      .scroll-top-btn.visible {
        opacity: 1;
        transform: translateY(0);
      }
      .scroll-top-btn:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 30px rgba(99, 102, 241, 0.5);
      }
    `;
    document.head.appendChild(scrollTopStyle);
  }

  // ==========================================
  // Performance: Debounce Resize Handler
  // ==========================================
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
      }
    }, 250);
  });

  // ==========================================
  // Page Load Complete
  // ==========================================
  window.addEventListener('load', () => {
    document.body.classList.add('loaded');
  });
});