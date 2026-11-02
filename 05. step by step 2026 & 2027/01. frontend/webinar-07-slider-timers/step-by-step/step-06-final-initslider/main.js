// Шаг 6: Финальная сборка модуля слайдера initSlider
// Теория по этой теме подробно описана в файле README.md в этой папке.

initSlider();

function initSlider() {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.querySelector('.slider-prev');
  const nextBtn = document.querySelector('.slider-next');

  if (slides.length === 0) {
    return;
  }

  let currentIndex = 0;
  let timerId = null;

  function showSlide(index) {
    if (index >= slides.length) {
      currentIndex = 0;
    } else if (index < 0) {
      currentIndex = slides.length - 1;
    } else {
      currentIndex = index;
    }

    for (let i = 0; i < slides.length; i++) {
      slides[i].classList.remove('active');
    }
    for (let i = 0; i < dots.length; i++) {
      dots[i].classList.remove('active');
    }

    slides[currentIndex].classList.add('active');
    if (dots[currentIndex]) {
      dots[currentIndex].classList.add('active');
    }
  }

  function nextSlide() {
    showSlide(currentIndex + 1);
  }

  function prevSlide() {
    showSlide(currentIndex - 1);
  }

  function startAutoplay() {
    stopAutoplay();
    timerId = setInterval(nextSlide, 3000);
  }

  function stopAutoplay() {
    if (timerId) {
      clearInterval(timerId);
    }
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      nextSlide();
      startAutoplay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      prevSlide();
      startAutoplay();
    });
  }

  for (let i = 0; i < dots.length; i++) {
    dots[i].addEventListener('click', function () {
      showSlide(i);
      startAutoplay();
    });
  }

  startAutoplay();
  console.log('Слайдер СмартОфис успешно запущен.');
}
