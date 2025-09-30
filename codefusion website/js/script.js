// ===== ENHANCED FLUID RESPONSIVE JAVASCRIPT =====
// ===== DOM CONTENT LOADED =====
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initNavigation();
    initScrollAnimations();
    initEnhancedScrollFadeIn(); // Enhanced scroll fade-in animations
    initCounterAnimations();
    initParallaxEffects();
    initSmoothScrolling();
    initFormValidation();
    initMobileMenu();
    initButtonFunctionality();
    initFluidResponsiveFeatures(); // New function for fluid responsive features
    initMobileMultitaskingSupport(); // New function for mobile multitasking
    initEnhancedAnimations(); // New function for enhanced animations
    
    // Handle service page navigation from session storage
    handleServicePageNavigation();
    
    // Initialize additional features
    initServiceCardEffects();
    initWhatsAppButton();
    initLoadingAnimation();
    initScrollToTop();
    initScrollIndicator();
    initLazyLoading();
    initTypingAnimation();
    
    // Initialize portfolio filter if on portfolio page
    if (document.querySelector('.portfolio-filter')) {
        initPortfolioFilter();
    }
    
    // Check for form submission success (for contact page)
    checkFormSubmissionStatus();
});

// ===== FORM SUBMISSION STATUS CHECK =====
function checkFormSubmissionStatus() {
    // Check URL parameters for Formspree success/error
    const urlParams = new URLSearchParams(window.location.search);
    const formStatus = urlParams.get('form_status');
    
    if (formStatus === 'success') {
        showNotification('Message sent successfully! We\'ll get back to you within 24 hours.', 'success');
        
        // Reset the contact form
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.reset();
            
            // Also clear any error states
            const errorInputs = contactForm.querySelectorAll('.error');
            errorInputs.forEach(input => {
                input.classList.remove('error');
            });
            
            // Remove any error messages
            const errorMessages = contactForm.querySelectorAll('.field-error');
            errorMessages.forEach(message => {
                message.remove();
            });
        }
        
        // Clean up the URL
        window.history.replaceState({}, document.title, window.location.pathname);
    } else if (formStatus === 'error') {
        showNotification('There was an error sending your message. Please try again or contact us directly.', 'error');
        // Clean up the URL
        window.history.replaceState({}, document.title, window.location.pathname);
    }
}

// ===== GLOBAL GRID LAYOUT FUNCTION =====
function adjustGridLayout() {
    const heroStats = document.querySelector('.hero-stats');
    const servicePreview = document.querySelector('.service-preview');
    const width = window.innerWidth;
    
    if (heroStats) {
        if (width < 400) {
            heroStats.style.gridTemplateColumns = '1fr';
        } else if (width < 576) {
            heroStats.style.gridTemplateColumns = 'repeat(2, 1fr)';
        } else if (width < 768) {
            heroStats.style.gridTemplateColumns = 'repeat(3, 1fr)';
        } else {
            heroStats.style.gridTemplateColumns = 'repeat(auto-fit, minmax(120px, 1fr))';
        }
    }
    
    // Only adjust service preview if not in hero section (to avoid layout conflicts)
    if (servicePreview && !servicePreview.closest('.hero')) {
        if (width < 400) {
            servicePreview.style.gridTemplateColumns = '1fr';
        } else if (width < 576) {
            servicePreview.style.gridTemplateColumns = 'repeat(2, 1fr)';
        } else if (width < 768) {
            servicePreview.style.gridTemplateColumns = 'repeat(3, 1fr)';
        } else {
            servicePreview.style.gridTemplateColumns = 'repeat(auto-fit, minmax(140px, 1fr))';
        }
    }
}

// ===== FLUID RESPONSIVE FEATURES =====
function initFluidResponsiveFeatures() {
    // Dynamic viewport adjustment for mobile multitasking
    const setViewportHeight = () => {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    };
    
    setViewportHeight();
    window.addEventListener('resize', setViewportHeight);
    window.addEventListener('orientationchange', setViewportHeight);
    
    // Fluid typography adjustment
    const adjustFluidTypography = () => {
        const root = document.documentElement;
        const width = window.innerWidth;
        const height = window.innerHeight;
        
        // Adjust hero height based on viewport
        if (width < 768) {
            root.style.setProperty('--hero-height', '100vh');
        } else {
            root.style.setProperty('--hero-height', 'clamp(60vh, 80vh, 100vh)');
        }
        
        // Adjust spacing based on screen size
        if (width < 480) {
            root.style.setProperty('--space-xl', 'clamp(1.5rem, 4vw, 2rem)');
            root.style.setProperty('--space-xxl', 'clamp(2rem, 6vw, 3rem)');
        } else {
            root.style.setProperty('--space-xl', 'clamp(2rem, 4vw, 4rem)');
            root.style.setProperty('--space-xxl', 'clamp(3rem, 6vw, 6rem)');
        }
    };
    
    adjustFluidTypography();
    window.addEventListener('resize', adjustFluidTypography);
    
    // Initialize grid layout
    adjustGridLayout();
    window.addEventListener('resize', adjustGridLayout);
}

// ===== MOBILE MULTITASKING SUPPORT =====
function initMobileMultitaskingSupport() {
    // Handle split-screen and multitasking scenarios
    const handleMultitasking = () => {
        const width = window.innerWidth;
        const height = window.innerHeight;
        const aspectRatio = width / height;
        
        // Adjust for narrow split-screen views
        if (width < 400) {
            document.body.classList.add('narrow-view');
            document.body.classList.remove('wide-view');
        } else if (width > 1200) {
            document.body.classList.add('wide-view');
            document.body.classList.remove('narrow-view');
        } else {
            document.body.classList.remove('narrow-view', 'wide-view');
        }
        
        // Adjust for landscape mobile
        if (height < 500 && aspectRatio > 1.5) {
            document.body.classList.add('landscape-mobile');
        } else {
            document.body.classList.remove('landscape-mobile');
        }
        
        // Adjust for ultra-wide screens
        if (width > 1920) {
            document.body.classList.add('ultra-wide');
        } else {
            document.body.classList.remove('ultra-wide');
        }
    };
    
    handleMultitasking();
    window.addEventListener('resize', handleMultitasking);
    window.addEventListener('orientationchange', handleMultitasking);
    
    // Optimize touch targets for mobile
    const optimizeTouchTargets = () => {
        const touchElements = document.querySelectorAll('.cta-primary, .cta-secondary, .nav-link, .btn');
        const isMobile = window.innerWidth < 768;
        
        touchElements.forEach(element => {
            if (isMobile) {
                element.style.minHeight = '44px';
                element.style.minWidth = '44px';
                element.style.padding = '12px 16px';
            } else {
                element.style.minHeight = '';
                element.style.minWidth = '';
                element.style.padding = '';
            }
        });
    };
    
    optimizeTouchTargets();
    window.addEventListener('resize', optimizeTouchTargets);
}

// ===== ENHANCED ANIMATIONS =====
function initEnhancedAnimations() {
    // Enhanced particle system
    const initEnhancedParticles = () => {
        const particles = document.querySelectorAll('.particle');
        const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        if (isReducedMotion) {
            particles.forEach(particle => {
                particle.style.animation = 'none';
            });
            return;
        }
        
        particles.forEach((particle, index) => {
            // Add more dynamic particle behavior
            const randomDelay = Math.random() * 10;
            const randomDuration = 15 + Math.random() * 10;
            
            particle.style.animationDelay = `${randomDelay}s`;
            particle.style.animationDuration = `${randomDuration}s`;
            
            // Add hover effect
            particle.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.5)';
                this.style.opacity = '1';
            });
            
            particle.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
                this.style.opacity = '0.6';
            });
        });
    };
    
    initEnhancedParticles();
    
    // Enhanced floating elements
    const initEnhancedFloatingElements = () => {
        const floatingElements = document.querySelectorAll('.floating-element');
        const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        if (isReducedMotion) {
            floatingElements.forEach(element => {
                element.style.animation = 'none';
            });
            return;
        }
        
        floatingElements.forEach((element, index) => {
            // Add parallax effect based on scroll
            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                const rate = scrolled * -0.5;
                element.style.transform = `translateY(${rate}px)`;
            });
            
            // Add interactive hover effects
            element.addEventListener('mouseenter', function() {
                this.style.color = 'rgba(102, 126, 234, 0.8)';
                this.style.transform = 'scale(1.2) rotate(10deg)';
            });
            
            element.addEventListener('mouseleave', function() {
                this.style.color = 'rgba(102, 126, 234, 0.3)';
                this.style.transform = 'scale(1) rotate(0deg)';
            });
        });
    };
    
    initEnhancedFloatingElements();
    
    // Enhanced scroll animations with intersection observer
    const initEnhancedScrollAnimations = () => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    
                    // Add staggered animation for child elements
                    const children = entry.target.querySelectorAll('.animate-child');
                    children.forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add('animate-in');
                        }, index * 100);
                    });
                }
            });
        }, observerOptions);
        
        // Observe elements for enhanced animations
        const animateElements = document.querySelectorAll('.hero-badge, .hero-title, .hero-description, .hero-cta, .hero-stats, .service-card, .stat-item');
        animateElements.forEach(el => {
            el.classList.add('scroll-animate');
            observer.observe(el);
        });
    };
    
    initEnhancedScrollAnimations();
}

// ===== NAVIGATION =====
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Enhanced navbar scroll effect with fluid transitions
    window.addEventListener('scroll', function() {
        const scrollY = window.scrollY;
        const opacity = Math.min(0.98, 0.95 + (scrollY / 1000));
        const blur = Math.min(20, 10 + (scrollY / 50));
        
        if (navbar) {
            navbar.style.background = `rgba(26, 26, 26, ${opacity})`;
            navbar.style.backdropFilter = `blur(${blur}px)`;
            
            if (scrollY > 100) {
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
            } else {
                navbar.style.boxShadow = 'none';
            }
        }
    });
    
    // Active link highlighting with smooth transitions
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
        
        // Add hover effects
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// ===== MOBILE MENU =====
function initMobileMenu() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
        
        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // Add entrance animation based on element type
                const elementType = entry.target.dataset.animationType || 'fadeInUp';
                entry.target.style.animation = `${elementType} 0.8s ease-out forwards`;
            }
        });
    }, observerOptions);
    
    // Observe all elements with scroll-reveal class
    const scrollElements = document.querySelectorAll('.scroll-reveal');
    scrollElements.forEach(el => observer.observe(el));
    
    // Add scroll-reveal class to elements that should animate
    const animateElements = document.querySelectorAll('.service-card, .portfolio-item, .about-content > div');
    animateElements.forEach(el => {
        el.classList.add('scroll-reveal');
        observer.observe(el);
    });
}

// ===== ENHANCED SCROLL FADE-IN ANIMATIONS =====
function initEnhancedScrollFadeIn() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add staggered animation for child elements
                const children = entry.target.querySelectorAll('.fade-in-on-scroll');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('visible');
                    }, index * 150);
                });
            }
        });
    }, observerOptions);
    
    // Add fade-in-on-scroll class to all major sections
    const sections = document.querySelectorAll('section, .content-section, .hero, .about-section, .services-section, .portfolio-section, .contact-section, .cta-section');
    sections.forEach(section => {
        section.classList.add('fade-in-on-scroll');
        observer.observe(section);
    });
    
    // Add fade-in-on-scroll to specific elements within sections
    const fadeElements = document.querySelectorAll('.hero-content, .hero-title, .hero-description, .hero-cta, .section-title, .content-grid, .features-grid, .process-steps, .project-overview, .technology-stack, .key-features, .development-process, .project-gallery, .results-impact, .cta-content');
    fadeElements.forEach(element => {
        element.classList.add('fade-in-on-scroll');
        observer.observe(element);
    });
    
    // Special handling for the "Ready to Start Your Project?" section
    const ctaSections = document.querySelectorAll('.cta-section, [class*="cta"]');
    ctaSections.forEach(section => {
        section.classList.add('fade-in-on-scroll');
        observer.observe(section);
    });
    
    // Add different animation types based on element position
    const leftElements = document.querySelectorAll('.hero-left, .about-left, .service-left');
    leftElements.forEach(element => {
        element.classList.add('fade-in-left');
        observer.observe(element);
    });
    
    const rightElements = document.querySelectorAll('.hero-right, .about-right, .service-right');
    rightElements.forEach(element => {
        element.classList.add('fade-in-right');
        observer.observe(element);
    });
    
    // Add scale animation for cards and important elements
    const scaleElements = document.querySelectorAll('.service-card, .portfolio-item, .feature-card, .process-step, .tech-item');
    scaleElements.forEach(element => {
        element.classList.add('fade-in-scale');
        observer.observe(element);
    });
    
    // CRITICAL FIX: Ensure policy content is always visible on mobile devices
    initMobilePolicyContentVisibility();
    
    // Additional fix: Ensure policy content is visible immediately on page load
    setTimeout(() => {
        const policyContent = document.querySelector('.policy-content');
        const policyCards = document.querySelectorAll('.policy-card');
        
        if (policyContent) {
            policyContent.style.opacity = '1';
            policyContent.style.transform = 'translateY(0)';
            policyContent.classList.add('visible');
        }
        
        policyCards.forEach(card => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            card.classList.add('visible');
        });
    }, 100);
}

// ===== MOBILE POLICY CONTENT VISIBILITY FIX =====
function initMobilePolicyContentVisibility() {
    // Check if we're on a mobile device
    const isMobile = window.innerWidth <= 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
        // Force policy content to be visible on mobile
        const policyContent = document.querySelector('.policy-content');
        const policyCards = document.querySelectorAll('.policy-card');
        
        if (policyContent) {
            policyContent.style.opacity = '1';
            policyContent.style.transform = 'translateY(0)';
            policyContent.classList.add('visible');
        }
        
        policyCards.forEach(card => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            card.classList.add('visible');
        });
        
        // Add a CSS class to the body for additional mobile-specific styling
        document.body.classList.add('mobile-policy-fix');
    }
    
    // Also handle resize events
    window.addEventListener('resize', function() {
        const currentIsMobile = window.innerWidth <= 768;
        if (currentIsMobile) {
            const policyContent = document.querySelector('.policy-content');
            const policyCards = document.querySelectorAll('.policy-card');
            
            if (policyContent) {
                policyContent.style.opacity = '1';
                policyContent.style.transform = 'translateY(0)';
                policyContent.classList.add('visible');
            }
            
            policyCards.forEach(card => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
                card.classList.add('visible');
            });
        }
    });
}

// ===== COUNTER ANIMATIONS =====
function initCounterAnimations() {
    const counters = document.querySelectorAll('.stat-number, .achievement-number');
    
    const animateCounter = (counter) => {
        // Get the target value from the parent element's data-target attribute
        const parentElement = counter.closest('[data-target]');
        const target = parentElement ? parseInt(parentElement.getAttribute('data-target')) : 0;
        
        if (isNaN(target) || target === 0) {
            console.warn('Invalid target value for counter:', counter);
            return;
        }
        
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60fps
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current);
        }, 16);
    };
    
    // Use Intersection Observer for better performance
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    });
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// ===== PARALLAX EFFECTS =====
function initParallaxEffects() {
    const parallaxElements = document.querySelectorAll('[data-speed]');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(element => {
            const speed = parseFloat(element.getAttribute('data-speed')) || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// ===== SMOOTH SCROLLING =====
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== FORM VALIDATION =====
function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            // Special handling for contact form (Formspree)
            if (form.id === 'contactForm') {
                // Basic validation for contact form
                const inputs = form.querySelectorAll('input[required], textarea[required]');
                let isValid = true;
                
                inputs.forEach(input => {
                    if (!input.value.trim()) {
                        isValid = false;
                        input.classList.add('error');
                    } else {
                        input.classList.remove('error');
                    }
                });
                
                if (!isValid) {
                    e.preventDefault();
                    showNotification('Please fill in all required fields.', 'error');
                    return;
                }
                
                // If valid, let the form submit to Formspree naturally
                // Show loading state
                const submitBtn = form.querySelector('button[type="submit"]');
                if (submitBtn) {
                    const originalText = submitBtn.innerHTML;
                    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                    submitBtn.disabled = true;
                    
                    // Reset button after a delay (in case of redirect)
                    setTimeout(() => {
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                    }, 3000);
                }
                
                return; // Don't prevent default, let Formspree handle it
            }
            
            // For all other forms, use the original behavior
            e.preventDefault();
            
            // Basic validation
            const inputs = form.querySelectorAll('input[required], textarea[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('error');
                } else {
                    input.classList.remove('error');
                }
            });
            
            if (isValid) {
                // Show success message
                showNotification('Form submitted successfully!', 'success');
                form.reset();
            } else {
                showNotification('Please fill in all required fields.', 'error');
            }
        });
    });
}

// ===== BUTTON FUNCTIONALITY =====
function initButtonFunctionality() {
    // CTA button effects
    const ctaButtons = document.querySelectorAll('.cta-primary, .cta-secondary');
    
    ctaButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        button.addEventListener('click', function() {
            // Add click ripple effect
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// ===== SCROLL INDICATOR =====
function initScrollIndicator() {
    const scrollArrow = document.querySelector('.scroll-arrow');
    
    if (scrollArrow) {
        scrollArrow.addEventListener('click', function() {
            const nextSection = document.querySelector('.hero').nextElementSibling;
            if (nextSection) {
                nextSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
}

// ===== TYPING ANIMATION =====
function initTypingAnimation() {
    const typingElements = document.querySelectorAll('.typing-text');
    
    typingElements.forEach(element => {
        const text = element.textContent;
        element.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        // Start typing animation when element is visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    typeWriter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(element);
    });
}

// ===== UTILITY FUNCTIONS =====
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.classList.add('notification', type);
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ===== SERVICE PAGE NAVIGATION =====
function handleServicePageNavigation() {
    const targetSection = sessionStorage.getItem('scrollToSection');
    if (targetSection) {
        sessionStorage.removeItem('scrollToSection');
        
        setTimeout(() => {
            const element = document.querySelector(targetSection);
            if (element) {
                element.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }, 500);
    }
}

// ===== LAZY LOADING =====
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ===== LOADING ANIMATION =====
function initLoadingAnimation() {
    const loader = document.querySelector('.loader');
    if (loader) {
        window.addEventListener('load', () => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 300);
        });
    }
}

// ===== SCROLL TO TOP =====
function initScrollToTop() {
    const scrollToTopBtn = document.querySelector('.scroll-to-top');
    
    if (scrollToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.classList.add('show');
            } else {
                scrollToTopBtn.classList.remove('show');
            }
        });
        
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ===== WHATSAPP BUTTON =====
function initWhatsAppButton() {
    const whatsappBtn = document.querySelector('.whatsapp-btn');
    
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function() {
            const message = encodeURIComponent('Hello! I would like to discuss a project with you.');
            const phone = '1234567890'; // Replace with actual phone number
            window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
        });
    }
}

// ===== SERVICE CARD EFFECTS =====
function initServiceCardEffects() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ===== PORTFOLIO FILTER =====
function initPortfolioFilter() {
    const filterButtons = document.querySelectorAll('.portfolio-filter button');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter items
            portfolioItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                    item.classList.add('animate-in');
                } else {
                    item.style.display = 'none';
                    item.classList.remove('animate-in');
                }
            });
        });
    });
}

// ===== RESPONSIVE UTILITIES =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Debounced resize handler
const debouncedResize = debounce(() => {
    initFluidResponsiveFeatures();
    initMobileMultitaskingSupport();
    adjustGridLayout();
}, 250);

window.addEventListener('resize', debouncedResize);
