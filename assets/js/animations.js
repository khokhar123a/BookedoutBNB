/* ============================================
   ANIMATION CONTROLLER
   Bookedout BNB Website
   
   Features:
   - Intersection Observer for scroll animations
   - Counter animation for statistics
   - Staggered reveal animations
   - Performance-optimized with requestAnimationFrame
   ============================================ */

(function() {
    'use strict';

    /**
     * Initialize Scroll Animations
     * Uses Intersection Observer to trigger CSS animations
     * when elements scroll into view
     */
    function initScrollAnimations() {
        const animateElements = document.querySelectorAll('.animate-on-scroll');

        if ('IntersectionObserver' in window) {
            const observerOptions = {
                root: null,              // Use viewport
                rootMargin: '0px 0px -80px 0px', // Trigger slightly before element is fully visible
                threshold: 0.1           // Trigger when 10% is visible
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animated');
                        // Optionally unobserve after animation (performance)
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            animateElements.forEach(el => observer.observe(el));
        } else {
            // Fallback: Show all elements immediately
            animateElements.forEach(el => el.classList.add('animated'));
        }
    }


    /**
     * Animate Counter Numbers
     * Smoothly counts up numbers in stat elements
     * @param {HTMLElement} element - The number element to animate
     * @param {number} target - Target number to count to
     * @param {number} duration - Animation duration in milliseconds
     */
    function animateCounter(element, target, duration = 2000) {
        let startTime = null;
        const startValue = 0;

        function update(currentTime) {
            if (!startTime) startTime = currentTime;
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Ease-out cubic for smooth deceleration
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.floor(startValue + (target - startValue) * easeOut);
            
            element.textContent = currentValue.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = target.toLocaleString();
            }
        }

        requestAnimationFrame(update);
    }


    /**
     * Initialize Counter Animations
     * Observes stat number elements and triggers counting when visible
     */
    function initCounterAnimations() {
        const statNumbers = document.querySelectorAll('.stat-number[data-count]');

        if ('IntersectionObserver' in window) {
            const counterObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const target = parseInt(entry.target.getAttribute('data-count'));
                        animateCounter(entry.target, target);
                        counterObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });

            statNumbers.forEach(el => counterObserver.observe(el));
        } else {
            // Fallback: Set final values immediately
            statNumbers.forEach(el => {
                el.textContent = el.getAttribute('data-count');
            });
        }
    }


    /**
     * Initialize FAQ Accordion
     * Handles opening/closing FAQ items
     */
    function initFaqAccordion() {
        const faqItems = document.querySelectorAll('.faq-item');

        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');

            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');

                // Close all other items (accordion behavior)
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                });

                // Toggle clicked item
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });
    }


    /**
     * Initialize Parallax-like Scroll Effects
     * Adds subtle movement to background elements on scroll
     */
    function initParallaxEffects() {
        const heroCircles = document.querySelectorAll('.hero-circle');

        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;

            heroCircles.forEach((circle, index) => {
                const speed = (index + 1) * 0.05;
                circle.style.transform = `translateY(${scrollY * speed}px)`;
            });
        }, { passive: true });
    }


    /**
     * Initialize Back to Top Button
     * Shows/hides and handles click for scroll-to-top
     */
    function initBackToTop() {
        const backToTopBtn = document.getElementById('backToTop');

        if (!backToTopBtn) return;

        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }, { passive: true });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }


    // ===== Initialize All Animations on DOM Ready =====
    document.addEventListener('DOMContentLoaded', () => {
        initScrollAnimations();
        initCounterAnimations();
        initFaqAccordion();
        initParallaxEffects();
        initBackToTop();
    });

})();