/* ============================================
   SERVICES CAROUSEL FUNCTIONALITY
   Bookedout BNB Website
   
   Features:
   - Smooth slide transitions
   - Navigation (prev/next buttons)
   - Dot indicators
   - Auto-play with pause on hover
   - Touch/swipe support for mobile
   - Keyboard navigation
   ============================================ */

(function() {
    'use strict';

    // ===== DOM Elements =====
    const carousel = document.getElementById('servicesCarousel');
    const track = document.getElementById('carouselTrack');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    const dotsContainer = document.getElementById('carouselDots');
    const dots = document.querySelectorAll('.dot');

    // ===== Carousel State =====
    let currentIndex = 0;
    const totalSlides = document.querySelectorAll('.carousel-slide').length;
    let autoPlayInterval = null;
    let isTransitioning = false;

    // Touch handling variables
    let touchStartX = 0;
    let touchEndX = 0;
    let isDragging = false;

    // Auto-play settings
    const AUTO_PLAY_DELAY = 5000; // 5 seconds


    /**
     * Go to specific slide
     * @param {number} index - Target slide index
     */
    function goToSlide(index) {
        if (isTransitioning) return;
        
        // Wrap around logic
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;

        isTransitioning = true;
        currentIndex = index;

        // Move track
        const translateX = -(currentIndex * 100);
        track.style.transform = `translateX(${translateX}%)`;

        // Update dots
        updateDots();

        // Reset transition lock
        setTimeout(() => {
            isTransitioning = false;
        }, 600);
    }


    /**
     * Go to next slide
     */
    function nextSlide() {
        goToSlide(currentIndex + 1);
    }


    /**
     * Go to previous slide
     */
    function prevSlide() {
        goToSlide(currentIndex - 1);
    }


    /**
     * Update dot indicators
     * Highlights the dot corresponding to the current slide
     */
    function updateDots() {
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }


    /**
     * Start auto-play
     * Automatically advances slides at set intervals
     */
    function startAutoPlay() {
        stopAutoPlay(); // Clear any existing interval
        autoPlayInterval = setInterval(nextSlide, AUTO_PLAY_DELAY);
    }


    /**
     * Stop auto-play
     * Pauses automatic slide advancement
     */
    function stopAutoPlay() {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
            autoPlayInterval = null;
        }
    }


    /**
     * Handle touch start event
     * Records the starting X position for swipe detection
     */
    function handleTouchStart(e) {
        touchStartX = e.changedTouches[0].screenX;
        isDragging = true;
        stopAutoPlay();
    }


    /**
     * Handle touch end event
     * Determines swipe direction and navigates accordingly
     */
    function handleTouchEnd(e) {
        if (!isDragging) return;
        
        touchEndX = e.changedTouches[0].screenX;
        const swipeDistance = touchStartX - touchEndX;
        const minSwipeDistance = 50; // Minimum pixels for a valid swipe

        if (Math.abs(swipeDistance) > minSwipeDistance) {
            if (swipeDistance > 0) {
                nextSlide(); // Swipe left -> next
            } else {
                prevSlide(); // Swipe right -> prev
            }
        }

        isDragging = false;
        startAutoPlay();
    }


    // ===== Event Listeners =====

    // Navigation buttons
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            stopAutoPlay();
            startAutoPlay(); // Reset auto-play timer
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            stopAutoPlay();
            startAutoPlay();
        });
    }

    // Dot clicks
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const index = parseInt(dot.getAttribute('data-index'));
            goToSlide(index);
            stopAutoPlay();
            startAutoPlay();
        });
    });

    // Touch events for mobile swipe
    if (carousel) {
        carousel.addEventListener('touchstart', handleTouchStart, { passive: true });
        carousel.addEventListener('touchend', handleTouchEnd, { passive: true });
    }

    // Pause auto-play on hover
    if (carousel) {
        carousel.addEventListener('mouseenter', stopAutoPlay);
        carousel.addEventListener('mouseleave', startAutoPlay);
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        // Only respond if carousel is in viewport
        if (!carousel) return;
        const rect = carousel.getBoundingClientRect();
        const isInView = rect.top < window.innerHeight && rect.bottom > 0;

        if (isInView) {
            if (e.key === 'ArrowLeft') {
                prevSlide();
                stopAutoPlay();
                startAutoPlay();
            } else if (e.key === 'ArrowRight') {
                nextSlide();
                stopAutoPlay();
                startAutoPlay();
            }
        }
    });


    // ===== Initialize =====
    startAutoPlay();

})();