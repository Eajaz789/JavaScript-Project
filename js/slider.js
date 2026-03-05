document.addEventListener('DOMContentLoaded', function() {
  const slider = document.querySelector('.slider-container');
  const slides = document.querySelectorAll('.slide');
  const dotsContainer = document.querySelector('.slider-dots');
  const prevBtn = document.querySelector('.slider-arrow-left');
  const nextBtn = document.querySelector('.slider-arrow-right');
  let currentSlide = 0;
  let slideInterval;
  const slideIntervalTime = 3000; 
  let touchStartX = 0;
  let touchEndX = 0;
 
  function createDots() {
    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.classList.add('slider-dot');
      dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
      if (index === 0) dot.classList.add('active');
      dot.addEventListener('click', () => {
        goToSlide(index);
        resetInterval();
      });
      dotsContainer.appendChild(dot);
    });
  }

  function goToSlide(slideIndex) {
    slides.forEach((slide, index) => {
      slide.classList.toggle('active', index === slideIndex);
    });
   
    const dots = document.querySelectorAll('.slider-dot');
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === slideIndex);
    });
    currentSlide = slideIndex;
  }
  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    goToSlide(currentSlide);
  }
  function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    goToSlide(currentSlide);
  }
  function startInterval() {
    slideInterval = setInterval(nextSlide, slideIntervalTime);
  }
  function resetInterval() {
    clearInterval(slideInterval);
    startInterval();
  }
  function handleTouchStart(e) {
    touchStartX = e.changedTouches[0].screenX;
  }
  function handleTouchEnd(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }
  function handleSwipe() {
    const swipeThreshold = 50; 
    const swipeDistance = touchStartX - touchEndX;
    if (Math.abs(swipeDistance) > swipeThreshold) {
      if (swipeDistance > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
      resetInterval();
    }
  }
  
  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetInterval();
    });
    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetInterval();
    });
  }
  
  slider.addEventListener('touchstart', handleTouchStart, { passive: true });
  slider.addEventListener('touchend', handleTouchEnd, { passive: true });
  
  slider.addEventListener('mouseenter', () => clearInterval(slideInterval));
  slider.addEventListener('mouseleave', startInterval);
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      prevSlide();
      resetInterval();
    } else if (e.key === 'ArrowRight') {
      nextSlide();
      resetInterval();
    }
  });
  createDots();
  startInterval();
});
