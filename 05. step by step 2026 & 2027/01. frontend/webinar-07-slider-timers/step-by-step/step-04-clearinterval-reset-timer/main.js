// Шаг 4: Ручное переключение кнопками назад и вперед
// Теория по этой теме подробно описана в файле README.md в этой папке.

const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.slider-prev');
const nextBtn = document.querySelector('.slider-next');
let currentIndex = 0;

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

if (nextBtn) {
  nextBtn.addEventListener('click', function () {
    showSlide(currentIndex + 1);
  });
}

if (prevBtn) {
  prevBtn.addEventListener('click', function () {
    showSlide(currentIndex - 1);
  });
}

for (let i = 0; i < dots.length; i++) {
  dots[i].addEventListener('click', function () {
    showSlide(i);
  });
}
