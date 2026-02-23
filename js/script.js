/**
 * Lotus Bay Restaurant - Main JavaScript
 * =====================================
 */

(function() {
    'use strict';

    // DOM Elements
    const preloader = document.getElementById('preloader');
    const header = document.getElementById('header');
    const hamburger = document.getElementById('hamburger');
    const navMobile = document.getElementById('nav-mobile');
    const navOverlay = document.getElementById('nav-overlay');
    const navClose = document.getElementById('nav-close');
    const navMobileLinks = document.querySelectorAll('.nav-mobile-link');
    const navDesktopLinks = document.querySelectorAll('.nav-link');
    const backToTop = document.getElementById('backToTop');
    const sections = document.querySelectorAll('section');

    // Configuration
    const config = {
        scrollOffset: 100,
        headerScrollThreshold: 50,
        animationDelay: 100
    };

    /**
     * Preloader
     */
    function hidePreloader() {
        window.addEventListener('load', function() {
            setTimeout(function() {
                preloader.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }, 500);
        });
    }

    /**
     * Mobile Navigation
     */
    function initMobileNav() {
        function openNav() {
            navMobile.classList.add('active');
            navOverlay.classList.add('active');
            hamburger.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeNav() {
            navMobile.classList.remove('active');
            navOverlay.classList.remove('active');
            hamburger.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        hamburger.addEventListener('click', function() {
            if (navMobile.classList.contains('active')) {
                closeNav();
            } else {
                openNav();
            }
        });

        navClose.addEventListener('click', closeNav);
        navOverlay.addEventListener('click', closeNav);

        navMobileLinks.forEach(function(link) {
            link.addEventListener('click', function() {
                closeNav();
            });
        });

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navMobile.classList.contains('active')) {
                closeNav();
            }
        });
    }

    /**
     * Header Scroll Effect
     */
    function initHeaderScroll() {
        function updateHeader() {
            if (window.scrollY > config.headerScrollThreshold) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }

        window.addEventListener('scroll', throttle(updateHeader, 10));
        updateHeader();
    }

    /**
     * Active Navigation Link
     */
    function initActiveNav() {
        function updateActiveLink() {
            let current = '';
            
            sections.forEach(function(section) {
                const sectionTop = section.offsetTop - config.scrollOffset;
                const sectionHeight = section.offsetHeight;
                
                if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            navDesktopLinks.forEach(function(link) {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });

            navMobileLinks.forEach(function(link) {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });
        }

        window.addEventListener('scroll', throttle(updateActiveLink, 100));
        updateActiveLink();
    }

    /**
     * Smooth Scroll for Anchor Links
     */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    e.preventDefault();
                    
                    const headerHeight = header.offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    /**
     * Back to Top Button
     */
    function initBackToTop() {
        function toggleBackToTop() {
            if (window.scrollY > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }

        window.addEventListener('scroll', throttle(toggleBackToTop, 100));

        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /**
     * Scroll Animations (Fade In)
     */
    function initScrollAnimations() {
        const animatedElements = document.querySelectorAll(
            '.about-content, .menu-card, .gallery-item, .order-card, .contact-card'
        );

        animatedElements.forEach(function(el) {
            el.classList.add('fade-in');
        });

        function checkVisibility() {
            animatedElements.forEach(function(el, index) {
                const rect = el.getBoundingClientRect();
                const windowHeight = window.innerHeight;
                
                if (rect.top < windowHeight * 0.85) {
                    setTimeout(function() {
                        el.classList.add('visible');
                    }, index * config.animationDelay % 400);
                }
            });
        }

        window.addEventListener('scroll', throttle(checkVisibility, 100));
        window.addEventListener('resize', throttle(checkVisibility, 100));
        
        setTimeout(checkVisibility, 100);
    }

    /**
     * Gallery Lightbox (Simple)
     */
    function initGalleryLightbox() {
        const galleryItems = document.querySelectorAll('.gallery-item');
        
        galleryItems.forEach(function(item) {
            item.addEventListener('click', function() {
                const img = this.querySelector('img');
                const overlay = this.querySelector('.gallery-overlay span');
                const title = overlay ? overlay.textContent : '';
                
                showLightbox(img.src, title);
            });
        });
    }

    function showLightbox(src, title) {
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <button class="lightbox-close" aria-label="Close">&times;</button>
                <img src="${src}" alt="${title}">
                ${title ? `<p class="lightbox-title">${title}</p>` : ''}
            </div>
        `;

        const style = document.createElement('style');
        style.textContent = `
            .lightbox {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 9999;
                opacity: 0;
                transition: opacity 0.3s ease;
            }
            .lightbox.active { opacity: 1; }
            .lightbox-content {
                position: relative;
                max-width: 90%;
                max-height: 90%;
                text-align: center;
            }
            .lightbox-content img {
                max-width: 100%;
                max-height: 80vh;
                border-radius: 8px;
            }
            .lightbox-close {
                position: absolute;
                top: -40px;
                right: 0;
                background: none;
                border: none;
                color: white;
                font-size: 2rem;
                cursor: pointer;
                padding: 10px;
            }
            .lightbox-title {
                color: white;
                margin-top: 1rem;
                font-size: 1.1rem;
            }
        `;

        document.head.appendChild(style);
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';

        requestAnimationFrame(function() {
            lightbox.classList.add('active');
        });

        function closeLightbox() {
            lightbox.classList.remove('active');
            setTimeout(function() {
                document.body.removeChild(lightbox);
                document.head.removeChild(style);
                document.body.style.overflow = 'auto';
            }, 300);
        }

        lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeLightbox();
            }
        }, { once: true });
    }

    /**
     * Lazy Loading Images
     */
    function initLazyLoading() {
        if ('IntersectionObserver' in window) {
            const lazyImages = document.querySelectorAll('img[loading="lazy"]');
            
            const imageObserver = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.src;
                        imageObserver.unobserve(img);
                    }
                });
            });

            lazyImages.forEach(function(img) {
                imageObserver.observe(img);
            });
        }
    }

    /**
     * Phone Number Click Tracking
     */
    function initPhoneTracking() {
        document.querySelectorAll('a[href^="tel:"]').forEach(function(link) {
            link.addEventListener('click', function() {
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'click', {
                        'event_category': 'Contact',
                        'event_label': 'Phone Call',
                        'value': this.href
                    });
                }
            });
        });
    }

    /**
     * WhatsApp Link Enhancement
     */
    function initWhatsAppLinks() {
        document.querySelectorAll('a[href*="wa.me"]').forEach(function(link) {
            link.addEventListener('click', function() {
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'click', {
                        'event_category': 'Contact',
                        'event_label': 'WhatsApp',
                        'value': this.href
                    });
                }
            });
        });
    }

    /**
     * Utility Functions
     */
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(function() {
                    inThrottle = false;
                }, limit);
            }
        };
    }

    function debounce(func, wait) {
        let timeout;
        return function() {
            const context = this;
            const args = arguments;
            clearTimeout(timeout);
            timeout = setTimeout(function() {
                func.apply(context, args);
            }, wait);
        };
    }

    /**
     * Initialize Application
     */
    function init() {
        hidePreloader();
        initMobileNav();
        initHeaderScroll();
        initActiveNav();
        initSmoothScroll();
        initBackToTop();
        initScrollAnimations();
        initGalleryLightbox();
        initLazyLoading();
        initPhoneTracking();
        initWhatsAppLinks();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
