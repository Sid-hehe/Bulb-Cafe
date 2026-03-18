document.addEventListener('DOMContentLoaded', () => {
    /* =========================================
       SCROLL REVEAL ANIMATIONS
       ========================================= */
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    
    // Fallback if IntersectionObserver is not supported
    if (!('IntersectionObserver' in window)) {
        revealElements.forEach(el => el.classList.add('visible'));
    } else {
        const revealConfig = {
            root: null,
            rootMargin: '0px 0px -100px 0px', // Trigger slightly before the element is in view
            threshold: 0.1
        };

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Stop observing once revealed
                    observer.unobserve(entry.target);
                }
            });
        }, revealConfig);

        revealElements.forEach(el => revealObserver.observe(el));
    }

    /* =========================================
       REVIEWS CAROUSEL
       ========================================= */
    const track = document.getElementById('review-track');
    const prevBtn = document.getElementById('prev-review');
    const nextBtn = document.getElementById('next-review');
    
    if (track && prevBtn && nextBtn) {
        let currentIndex = 0;
        const cards = Array.from(track.children);
        
        // Calculate the width of one card plus its gap
        const updateCarousel = () => {
            if (cards.length === 0) return;
            // Get the card width and the gap (24px defined in CSS)
            const cardWidth = cards[0].offsetWidth;
            const gap = 24; 
            const moveAmount = currentIndex * (cardWidth + gap);
            track.style.transform = `translateX(-${moveAmount}px)`;
            
            // Manage button states (optional polish)
            prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
            prevBtn.style.cursor = currentIndex === 0 ? 'not-allowed' : 'pointer';
            
            // Calculate max index based on container visible area
            const containerWidth = track.parentElement.offsetWidth;
            const totalWidth = cards.length * (cardWidth + gap) - gap;
            const maxIndex = Math.max(0, cards.length - Math.floor(containerWidth / (cardWidth + gap)));
            
            nextBtn.style.opacity = currentIndex >= maxIndex ? '0.5' : '1';
            nextBtn.style.cursor = currentIndex >= maxIndex ? 'not-allowed' : 'pointer';
        };

        // Initialize carousel
        updateCarousel();
        window.addEventListener('resize', updateCarousel); // Recalculate on resize

        // Next Button Click
        nextBtn.addEventListener('click', () => {
            const cardWidth = cards[0].offsetWidth;
            const gap = 24;
            const containerWidth = track.parentElement.offsetWidth;
            const maxIndex = Math.max(0, cards.length - Math.floor(containerWidth / (cardWidth + gap)));
            
            if (currentIndex < maxIndex) {
                currentIndex++;
                updateCarousel();
            }
        });

        // Prev Button Click
        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
            }
        });
    }
});
