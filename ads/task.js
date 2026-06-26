// находим все ротаторы на странице
const rotators = document.querySelectorAll('.rotator');

// запускаем работу каждого ротатора отдельно
rotators.forEach(rotator => {
  rotate(rotator);
});


 // ф-ция переключает сообщения в одном ротаторе 
 // и запускает себя повторно через нужное время
 
function rotate(rotator) {

  // получаем все сообщения текущего ротатора
  const cases = rotator.querySelectorAll('.rotator__case');

  // находим активное сообщение
  const activeCase = rotator.querySelector('.rotator__case_active');

  // определение индекса активного элемента
  let currentIndex = Array.from(cases).indexOf(activeCase);

  // убираем класс активности
  activeCase.classList.remove('rotator__case_active');

  // вычисляем следующий индекс, после последнего снова первый
  currentIndex++;

  if (currentIndex === cases.length) {
    currentIndex = 0;
  }

  // получаем следующий элемент
  const nextCase = cases[currentIndex];

  // делаем его активным
  nextCase.classList.add('rotator__case_active');

  // меняем цвет текста из data-атрибута
  nextCase.style.color = nextCase.dataset.color;

  // берем скорость показа следующего сообщения
  const speed = Number(nextCase.dataset.speed);

  // Через указанное время запускаем переключение снова
  setTimeout(() => rotate(rotator), speed);
}