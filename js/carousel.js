// carousel.js – Auto‑sliding testimonial carousel

document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.querySelector('.carousel');
  if (!carousel) return;

  const slides = carousel.querySelectorAll('.carousel > div');
  let currentIndex = 0;
  let intervalId = null;
  let isHovered = false;

  // Create navigation dots
  const dotsContainer = document.createElement('div');
  dotsContainer.className = 'flex justify-center gap-2 mt-6';
  slides.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.className = 'w-3 h-3 rounded-full bg-gray-300 transition hover:bg-gold focus:outline-none';
    dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
    dot.addEventListener('click', () => goToSlide(idx));
    dotsContainer.appendChild(dot);
  });
  carousel.parentNode.insertBefore(dotsContainer, carousel.nextSibling);

  const dots = dotsContainer.querySelectorAll('button');

  const updateDots = () => {
    dots.forEach((dot, idx) => {
      if (idx === currentIndex) {
        dot.classList.add('bg-gold');
        dot.classList.remove('bg-gray-300');
      } else {
        dot.classList.remove('bg-gold');
        dot.classList.add('bg-gray-300');
      }
    });
  };

  const goToSlide = (index) => {
    currentIndex = index;
    const slideWidth = slides[0].offsetWidth + 24; // 24 is gap (gap-6)
    carousel.scrollTo({
      left: slideWidth * currentIndex,
      behavior: 'smooth'
    });
    updateDots();
  };

  const nextSlide = () => {
    if (isHovered) return;
    currentIndex = (currentIndex + 1) % slides.length;
    goToSlide(currentIndex);
  };

  const startAutoPlay = () => {
    intervalId = setInterval(nextSlide, 4000);
  };

  const stopAutoPlay = () => {
    clearInterval(intervalId);
  };

  // Pause on hover
  carousel.addEventListener('mouseenter', () => {
    isHovered = true;
    stopAutoPlay();
  });
  carousel.addEventListener('mouseleave', () => {
    isHovered = false;
    startAutoPlay();
  });

  // Initialise
  goToSlide(0);
  startAutoPlay();

  // Keyboard navigation
  carousel.setAttribute('tabindex', '0');
  carousel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      stopAutoPlay();
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      goToSlide(currentIndex);
      startAutoPlay();
    } else if (e.key === 'ArrowRight') {
      stopAutoPlay();
      nextSlide();
      startAutoPlay();
    }
  });
});