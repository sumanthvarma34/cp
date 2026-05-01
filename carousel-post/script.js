/* ============================================
   BUDDING MARINERS – CAROUSEL CONTROLLER
   ============================================ */

let currentSlide = 0;
const totalSlideCount = 6;

const track = document.getElementById('carouselTrack');
const dots = document.querySelectorAll('.dot');
const thumbnails = document.querySelectorAll('.thumbnail');
const currentSlideNum = document.getElementById('currentSlideNum');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// Slide size from CSS variable
function getSlideSize() {
    return parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--slide-size'));
}

function updateSlide() {
    const slideSize = getSlideSize();
    track.style.transform = `translateX(-${currentSlide * slideSize}px)`;

    // Update dots
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });

    // Update thumbnails
    thumbnails.forEach((thumb, i) => {
        thumb.classList.toggle('active', i === currentSlide);
    });

    // Update counter
    currentSlideNum.textContent = currentSlide + 1;

    // Update nav button visibility
    prevBtn.style.opacity = currentSlide === 0 ? '0.3' : '1';
    prevBtn.style.pointerEvents = currentSlide === 0 ? 'none' : 'auto';
    nextBtn.style.opacity = currentSlide === totalSlideCount - 1 ? '0.3' : '1';
    nextBtn.style.pointerEvents = currentSlide === totalSlideCount - 1 ? 'none' : 'auto';
}

function goToSlide(index) {
    if (index < 0 || index >= totalSlideCount) return;
    currentSlide = index;
    updateSlide();
}

function nextSlide() {
    if (currentSlide < totalSlideCount - 1) {
        currentSlide++;
        updateSlide();
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        updateSlide();
    }
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        nextSlide();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        prevSlide();
    }
});

// Touch/swipe support
let touchStartX = 0;
let touchEndX = 0;

const carouselFrame = document.getElementById('carouselFrame');

carouselFrame.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

carouselFrame.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    const diff = touchStartX - touchEndX;
    const threshold = 50;

    if (Math.abs(diff) > threshold) {
        if (diff > 0) {
            nextSlide();
        } else {
            prevSlide();
        }
    }
}

// Handle window resize
window.addEventListener('resize', () => {
    updateSlide();
});

// Initial state
updateSlide();
