// ==========================================================================
// СмартОфис — Модуль интерактивного слайдера (slider.js)
// Простой и понятный код для школьников
// ==========================================================================

function initSlider() {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.querySelector('.slider-prev');
  const nextBtn = document.querySelector('.slider-next');

  if (slides.length === 0) {
    return;
  }

  let currentSlide = 0;
  let timerId = null;

  function showSlide(index) {
    if (index >= slides.length) {
      currentSlide = 0;
    } else if (index < 0) {
      currentSlide = slides.length - 1;
    } else {
      currentSlide = index;
    }

    // Переключаем активный класс у слайдов
    for (let i = 0; i < slides.length; i++) {
      if (i === currentSlide) {
        slides[i].classList.add('active');
      } else {
        slides[i].classList.remove('active');
      }
    }

    // Переключаем активный класс у точек
    for (let i = 0; i < dots.length; i++) {
      if (i === currentSlide) {
        dots[i].classList.add('active');
      } else {
        dots[i].classList.remove('active');
      }
    }
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  function startAutoPlay() {
    stopAutoPlay();
    timerId = setInterval(nextSlide, 3000);
  }

  function stopAutoPlay() {
    if (timerId) {
      clearInterval(timerId);
    }
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      nextSlide();
      startAutoPlay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      prevSlide();
      startAutoPlay();
    });
  }

  for (let i = 0; i < dots.length; i++) {
    dots[i].addEventListener('click', function () {
      showSlide(i);
      startAutoPlay();
    });
  }

  startAutoPlay();
}
