# Лабораторна робота №6

Дисципліна: Основи Frontend технологій

Тема: JavaScript. JSON, API, fetch і promise

Виконав: Макаренко Павло Олександрович, група ІМ-43

Варіант 11

## Завдання

По натисканню кнопки взяти випадкового користувача з https://randomuser.me/api і показати фото, місто, країну, ім'я та поштовий індекс.

## Хід роботи

Запит роблю через fetch, а відповідь обробляю ланцюжком then. Спочатку перевіряю response.ok, бо fetch не вважає помилкою статуси на кшталт 500. Потім розбираю JSON і беру перший елемент з results.

Дані виводжу через textContent. Поки йде запит, кнопка вимкнена і видно напис про завантаження. Якщо щось пішло не так, catch покаже помилку, а finally в будь-якому випадку увімкне кнопку назад.

Можна було писати через async і await, але в завданні просять саме promise. Бібліотеки типу axios не брав, бо для одного GET запиту вони не потрібні.

## Результат

![Картка користувача](screenshot.png)

## Посилання

Код: https://github.com/Pasha-Makarenko/frontend/tree/main/lab6

Сторінка: https://pasha-makarenko.github.io/frontend/lab6/

Документація:

https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise

https://randomuser.me/documentation

## Як запустити

Відкрити файл lab6/index.html у браузері. Потрібен інтернет.

## Висновки

Навчився отримувати дані з чужого API і не забувати про випадок, коли запит не вдався.
