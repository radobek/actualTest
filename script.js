// Задание 1. Переменные + типы данных
// Время: ~10 минут
// Дан массив значений:
const values = [10, "20", null, undefined, true, "JS", 0, false];

// Нужно:
// Посчитать количество значений каждого типа данных
//
//
// Результат вывести в виде объекта
//
//
// Формат результата:
// {
//   number: 2,
//   string: 2,
//   boolean: 2,
//   undefined: 1,
//   object: 1
// }

// ❗ Использовать typeof
//  ❗ Использовать цикл

// ! TASK 1
let result = {
  numbers: 0,
  strings: 0,
  nulls: 0,
  booleans: 0,
  undefineds: 0,
  objects: 0,
};
for (let i = 0; i < values.length; i++) {
  if (typeof values[i] == "number") {
    result.numbers++;
  } else if (typeof values[i] === "string") {
    result.strings++;
  } else if (typeof values[i] === "object" && values[i] == null) {
    result.nulls++;
  } else if (typeof values[i] === "boolean") {
    result.booleans++;
  } else if (typeof values[i] === "object") {
    result.objects++;
  } else {
    result.undefineds++;
  }
}

console.log(result);

// Задание 2. Методы массивов (map, filter, find)
// Время: ~15 минут
// Дан массив пользователей:
const users = [
  { id: 1, name: "Aibek", age: 17 },
  { id: 2, name: "Dana", age: 22 },
  { id: 3, name: "Timur", age: 19 },
  { id: 4, name: "Alina", age: 16 },
];

// Нужно:
// Получить массив пользователей старше 18 лет

// Создать массив имён этих пользователей

// Найти первого пользователя, чей возраст больше 20

// Результаты вывести в консоль.

// ! TASK 2

const olderThen18Arr = users.filter((eachUser) => eachUser.age > 18);
const filstOlderThen20 = olderThen18Arr.find((eachUser) => eachUser.age > 20);
const namesArr = olderThen18Arr.map((eachUser) => eachUser.name);

console.log(olderThen18Arr, filstOlderThen20, namesArr);

// Задание 5. HTTP-запросы (FakeStore API)

// Время: ~15 минут
// Используя FakeStore API:
//  https://fakestoreapi.com/products
// Нужно написать код, который:
// Отправляет GET-запрос к API с помощью fetch

// Получает список товаров

// Оставляет только товары:

// с ценой больше 100

// Создаёт массив объектов формата:

// {
//   title: "Product title",
//   price: 120
// }

// Выводит результат в консоль

// ! TASK 3

const URL = "https://fakestoreapi.com/products";

const fetchData = async () => {
  const responce = await fetch(URL);
  const data = await responce.json();

  const filtredAndMappedArr = data
    .filter((eachProduct) => eachProduct.price > 100)
    .map((eachProduct) => {
      return {
        title: eachProduct.title,
        price: eachProduct.price,
      };
    });
  console.log(filtredAndMappedArr);
};

fetchData();
