// Шаг 5: Автоматическая смена слайдов через setInterval
// Теория по этой теме подробно описана в файле README.md в этой папке.

const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let currentIndex = 0;

function nextSlide() {
  currentIndex = currentIndex + 1;
  if (currentIndex >= slides.length) {
    currentIndex = 0;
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
  console.log('Автоматически переключен слайд:', currentIndex + 1);
}

// Запускаем таймер смены слайдов каждые 3 секунды:
const timerId = setInterval(nextSlide, 3000);
