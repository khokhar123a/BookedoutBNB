/* ============================================
   MAIN JAVASCRIPT FILE
   Bookedout BNB Website
   
   This is the main entry point that initializes
   all functionality and handles miscellaneous
   features not covered by other modules.
   
   Modules loaded before this file:
   - header.js (Navigation)
   - carousel.js (Services Carousel)
   - animations.js (Scroll Animations)
   - whatsapp-integration.js (WhatsApp API)
   - form-handler.js (Lead Form)
   ============================================ */

(function() {
    'use strict';

    /**
     * Set current year in footer
     * Updates the copyright year dynamically
     */
    function setCurrentYear() {
        const yearEl = document.getElementById('currentYear');
        if (yearEl) {
            yearEl.textContent = new Date().getFullYear();
        }
    }


    /**
     * Smooth scroll for all anchor links
     * Handles any remaining anchor links not covered by header.js
     */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                if (href === '#') return;

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const header = document.getElementById('siteHeader');
                    const headerHeight = header ? header.offsetHeight : 0;
                    const targetPosition = target.offsetTop - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }


    /**
     * Add hover effects to interactive elements
     * Enhances the premium feel of the website
     */
    function initHoverEffects() {
        // Add magnetic hover effect to CTA buttons
        const ctaButtons = document.querySelectorAll('.btn-primary');

        ctaButtons.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                btn.style.transform = `translateY(-2px) translate(${x * 0.1}px, ${y * 0.1}px)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });
    }


    /**
     * Initialize page load animation
     * Adds a class to body when page is fully loaded
     */
    function initPageLoad() {
        document.body.classList.add('page-transition');

        // Remove loading state if any
        window.addEventListener('load', () => {
            document.body.classList.add('loaded');
        });
    }


    /**
     * Preload critical resources
     * Improves perceived performance
     */
    function preloadResources() {
        // Preload logo image
        const logo = new Image();
        logo.src = 'assets/images/logo.png';
    }


    /**
     * Handle window resize events
     * Debounced for performance
     */
    function initResizeHandler() {
        let resizeTimer;

        window.addEventListener('resize', () => {
            // Add class to disable transitions during resize
            document.body.classList.add('resize-animation-stopper');

            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                document.body.classList.remove('resize-animation-stopper');
            }, 400);
        });
    }


    /**
     * Console branding message
     * Shows a styled message in the browser console
     */
    function consoleBranding() {
        console.log(
            '%c🏠 Bookedout BNB %c More Visibility. More Bookings. Booked Out.',
            'background: #E63946; color: white; padding: 10px 15px; font-size: 16px; font-weight: bold; border-radius: 4px 0 0 4px;',
            'background: #111; color: #E63946; padding: 10px 15px; font-size: 14px; border-radius: 0 4px 4px 0;'
        );
    }


    // ===== Initialize Everything on DOM Ready =====
    document.addEventListener('DOMContentLoaded', () => {
        setCurrentYear();
        initSmoothScroll();
        initHoverEffects();
        initPageLoad();
        preloadResources();
        initResizeHandler();
        consoleBranding();
    });

})();