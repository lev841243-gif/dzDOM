// получаем все кнопки изменения размера шрифта
const fontSizes = document.querySelectorAll('.font-size');

// получаем элемент книги, которому будем менять класс
const book = document.getElementById('book');

// обрабатываем клик по каждой кнопке
fontSizes.forEach((fontSize) => {
  fontSize.addEventListener('click', (event) => {
    // отменяем переход по ссылке
    event.preventDefault();

    // убираем активный класс всех кнопок
    fontSizes.forEach((item) => {
      item.classList.remove('font-size_active');
    });

    // активируем нажатую кнопку
    fontSize.classList.add('font-size_active');

    // сбрасываем ранее установленный размер
    book.classList.remove('book_fs-small', 'book_fs-big');

    // получаем выбранный размер из data-атрибута
    const size = fontSize.dataset.size;

    // добавляем соответствующий класс книге
    if (size === 'small') {
      book.classList.add('book_fs-small');
    } else if (size === 'big') {
      book.classList.add('book_fs-big');
    }
    // если data-size отсутствует, остается стандартный размер
  });
});