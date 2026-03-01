export function MobileSlider() {
  document.addEventListener("DOMContentLoaded", function () {
    const allSliders = document.querySelectorAll('.products-slider');

    allSliders.forEach((sliderSection) => {
      const sliderTrack = sliderSection.querySelector('.slider-track');
      const productCards = sliderSection.querySelectorAll('.product-card');
      const dotsContainer = sliderSection.querySelector('.slider-dots');
      
      if (!sliderTrack || !dotsContainer) return; 

      let cardsPerSlide = window.innerWidth <= 600 ? 1 : window.innerWidth <= 991 ? 2 : 4;
      let totalSlides = Math.ceil(productCards.length / cardsPerSlide);
      let currentSlide = 0;

      function setupDots() {
        dotsContainer.innerHTML = '';
        let dotsCount = window.innerWidth <= 600 ? productCards.length : totalSlides;
        for (let i = 0; i < dotsCount; i++) {
          let dot = document.createElement('span');
          dot.className = 'dot' + (i === 0 ? ' active' : '');
          dot.addEventListener('click', () => goToSlide(i));
          dotsContainer.appendChild(dot);
        }
      }

      function updateDots(activeIndex) {
        const dots = dotsContainer.querySelectorAll('.dot');
        dots.forEach((dot, idx) => {
          dot.classList.toggle('active', idx === activeIndex);
        });
      }

      function goToSlide(slideIndex) {
        let maxIndex = window.innerWidth <= 600 ? productCards.length - 1 : totalSlides - 1;
        if (slideIndex < 0) slideIndex = 0;
        if (slideIndex > maxIndex) slideIndex = maxIndex;
        
        let slideWidth = sliderSection.querySelector('.slider-container').offsetWidth / cardsPerSlide;
        sliderTrack.style.transform = `translateX(-${slideIndex * slideWidth}px)`;
        
        updateDots(slideIndex);
        currentSlide = slideIndex;
      }

      let startX = 0;
      let isDragging = false;
      sliderTrack.addEventListener('touchstart', function (e) {
        startX = e.touches[0].clientX;
        isDragging = true;
      });

      sliderTrack.addEventListener('touchend', function (e) {
        if (!isDragging) return;
        let endX = e.changedTouches[0].clientX;
        let diff = endX - startX;
        if (Math.abs(diff) > 50) {
          if (diff < 0) {
            goToSlide(currentSlide + 1);
          } else {
            goToSlide(currentSlide - 1);
          }
        }
        isDragging = false;
      });

      window.addEventListener('resize', function () {
        cardsPerSlide = window.innerWidth <= 600 ? 1 : window.innerWidth <= 991 ? 2 : 4;
        totalSlides = Math.ceil(productCards.length / cardsPerSlide);
        setupDots();
        goToSlide(0);
      });

      setupDots();
      goToSlide(0);
    });
  });
}