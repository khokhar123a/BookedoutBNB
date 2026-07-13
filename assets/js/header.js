/* ============================================
   HEADER / NAVIGATION FUNCTIONALITY
   Bookedout BNB Website
   
   Features:
   - Scroll-based header styling
   - Mobile menu toggle
   - Active nav link tracking
   - Smooth scroll navigation
   ============================================ */

(function() {
    'use strict';

    // ===== DOM Elements =====
    const header = document.getElementById('siteHeader');
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');
    const allNavLinks = document.querySelectorAll('.nav-link');

    // ===== Mobile Menu Overlay (Created Dynamically) =====
    const overlay = document.createElement('div');
    overlay.classList.add('nav-overlay');
    document.body.appendChild(overlay);


    /**
     * Toggle Header Scrolled State
     * Adds/removes 'scrolled' class based on scroll position
     */
    function handleHeaderScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }


    /**
     * Toggle Mobile Menu
     * Opens/closes the mobile navigation drawer
     */
    function toggleMobileMenu() {
        mobileToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        overlay.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    }


    /**
     * Close Mobile Menu
     * Closes the mobile menu and resets states
     */
    function closeMobileMenu() {
        mobileToggle.classList.remove('active');
        navLinks.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }


    /**
     * Update Active Navigation Link
     * Highlights the nav link corresponding to the current section in view
     */
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                allNavLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }


    /**
     * Smooth Scroll to Section
     * Handles click events on nav links for smooth scrolling
     */
    function handleNavClick(e) {
        const href = this.getAttribute('href');
        
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const targetSection = document.querySelector(href);
            
            if (targetSection) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }

            // Close mobile menu after clicking a link
            closeMobileMenu();
        }
    }


    // ===== Event Listeners =====
    
    // Scroll events
    window.addEventListener('scroll', () => {
        handleHeaderScroll();
        updateActiveNavLink();
    }, { passive: true });

    // Mobile toggle
    if (mobileToggle) {
        mobileToggle.addEventListener('click', toggleMobileMenu);
    }

    // Overlay click closes menu
    overlay.addEventListener('click', closeMobileMenu);

    // Nav link clicks
    allNavLinks.forEach(link => {
        link.addEventListener('click', handleNavClick);
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMobileMenu();
        }
    });

    // Initialize header state on page load
    handleHeaderScroll();

})();