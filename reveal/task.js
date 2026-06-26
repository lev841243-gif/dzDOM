// получаем все элементы
const reveals = Array.from(document.querySelectorAll('.reveal'));

// проверяем находится ли элемент в области видимости
function checkReveal() {
  reveals.forEach((reveal) => {
    // координаты элемента 
    const { top, bottom } = reveal.getBoundingClientRect();

    // высота видимой области окна
    const windowHeight = window.innerHeight;

    // если элемент хотя бы частично находится в области видимости
    if (top < windowHeight && bottom > 0) {
      reveal.classList.add('reveal_active');
    } else {
      // убираем класс когда элемент выходит из области видимости
      reveal.classList.remove('reveal_active');
    }
  });
}

// проверяем элементы при каждой прокрутке страницы
window.addEventListener('scroll', checkReveal);

// проверяем сразу после загрузки страницы
checkReveal();
