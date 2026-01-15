// Завдання зроблено не в окремих гілках, адже такої умови не було вказано
// Завдання 1

const arr1 = [
  1,
  'string',
  false,
  null,
  { firstName: 'Test', lastName: 'Testovych' },
];

// Перебираємо масив за допомогою цикла for і виводимо в консоль елемент масиву за його індексом
for (let i = 0; i < arr1.length; i++) {
  console.log(arr1[i]);
}

// Завдання 2

const arr2 = [1, 16, 21, 18, 44, 102, 35, 47, 2];

// for..of, аналогічно з першим завданням, але без змінної-лічильника
for (const number of arr2) {
  if (number % 2 === 0) {
    console.log(number);
  }
}

// Завдання на методи масивів:
// Завдання 3

const arr3 = [1, 2, 3];
const arr4 = [4, 5, 6];

console.log(arr3.concat(arr4)); // Використання метода .concat() для з'єднання масивів
// console.log([...arr3, ...arr4]); // Аналогічний варіант, але через spread-оператор ...

// Завдання 4

const arr5 = [6, 5, 4];

// Використання методу .sort() та стрілкової функції-колбеку в ньому
arr5.sort((a, b) => (b > a ? -1 : 0));
console.log(arr5);

// Завдання 5

const arr6 = [1, 2, 3];
// Використання метода .push() для додавання в кінець масиву, який приймає декілька параметрів
arr6.push(4, 5, 6);

console.log(arr6);

// Завдання 6

const arr7 = [7, 8, 9];
arr7.unshift(1, 2, 3); // Застосування метода .unshift() для додавання на початок масиву

console.log(arr7);

// Завдання 7

const arr8 = ['aaa', 'bbb', 'ccc'];

console.log(arr8.shift()); // Одночасне виведення в консоль та видалення з масиву першого елемента із застосуванням метода .shift()
// console.log(...arr8.splice(0, 1)); // Аналогічний варіант з застосуванням splice() та spread-оператора ... (але потрібен індекс)
console.log(arr8); // Перевірка масиву після видалення

// Завдання 8

const arr9 = ['aaa', 'bbb', 'ccc'];

console.log(arr9.pop()); // Одночасне виведення в консоль та видалення з масиву останнього елемента із застосуванням метода .pop()
// console.log(...arr9.splice(2, 1)); // Аналогічний варіант з застосуванням splice() та spread-оператора ... (але потрібен індекс)
console.log(arr9); // Перевірка масиву після видалення

// Завдання 9

const arr10 = [9, 10, 11, 12, 13];

// Застосування метода .slice() для копіювання визначеної частини масиву
const newArr10 = arr10.slice(1, 5); // Або arr10.slice(1), якщо в масиві всього 5 елементів
console.log(newArr10);

// Завдання 10

const arr11 = [1, 2, 3, 4, 5];

// Використання метода splice() для вирізання 2-го та 3-го елементів масиву
arr11.splice(1, 2);
console.log(arr11);

// Завдання 11

const arr12 = [1, 2, 3, 4, 5];
const newArr12 = arr12.slice(2, 5); // Або arr12.slice(2), якщо в масиві всього 5 елементів, а 3, 4, 5 - останні з них

console.log(newArr12);

// Завдання 12

const arr13 = [1, 2, 3, 4, 5];
const arrToImplement = ['w', 'trtr', 'vvv', 'a', 'hello'];

// Видаляємо нуль елментів на місці між 1 і 2 й заповнюємо це місце двома першими елементами масиву arrToImplement
arr13.splice(arr13.indexOf(2), 0, ...arrToImplement.splice(0, 2));
// Видаляємо один елмент на місці 5 й заповнюємо це місце трьома першими елементами вже обрізаного масиву масиву arrToImplement
arr13.splice(arr13.indexOf(5), 1, ...arrToImplement.splice(0, 3));

console.log(arr13); // Перевірка вихідного масиву
console.log(arrToImplement); // Перевірка додаткового масиву

// Завдання 13* 1)

/**
 * Function gets string value and array of vowels, where determined all need vowels to check in string and returns count of these vowels
 * @param {string} str // Incoming string value
 * @param {array} vowelsArray // Array of vowels that will determine, which symbols should be counted
 * @returns {number} // count of vowels in str string
 */
function countVowels(str, vowelsArray) {
  let count = 0; // змінна-акумулятор
  // Цикл for..of для перебирання рядка посимвольно
  for (const char of str.toLowerCase()) {
    // Використання методу .some() та стрілкової функції-колбеку для перевірки, чи є символ одним з тих, які наведені в масиві
    if (vowelsArray.some((v) => v === char)) {
      count++; // Збільшення змінної акумулятора
    }
  }
  return count;
}

const vowelsArray = ['a', 'e', 'i', 'o', 'u', 'y'];

// Перевірка на наведених у завданні прикладах:
console.log(countVowels('hello to you', vowelsArray));
console.log(countVowels('lorem ipsum dolor sit amet', vowelsArray));

// Перевірка на власному прикладі:
console.log(
  countVowels('The quick brown fox jumps over the lazy dog', vowelsArray)
);
// Очікуваний результат: 12

// Завдання 13* 2)

/**
 * Function gets string value and array of vowels, where determined all need vowels to check in string and returns count of these vowels
 * @param {string} str Incoming string value
 * @param {array} vowelsArray Array of vowels that will determine, which symbols should be counted
 * @returns {number} count of vowels in str string
 */
function countVowels2(str, vowelsArray) {
  let count = 0; // змінна-акумулятор
  // Цикл for..of для перебирання рядка посимвольно
  for (const char of str.toLowerCase()) {
    // Використання методу .includes() та стрілкової функції-колбеку для перевірки, чи є в масиві голосних символ, і якщо є, включити його в кількість
    if (vowelsArray.includes(char)) {
      count++; // Збільшення змінної акумулятора
    }
  }
  return count;
}

const vowelsArray2 = ['a', 'e', 'i', 'o', 'u', 'y'];

// Перевірка на наведених у завданні прикладах:
console.log(countVowels2('hello to you', vowelsArray2));
console.log(countVowels2('lorem ipsum dolor sit amet', vowelsArray2));

// Перевірка на власному прикладі:
console.log(
  countVowels2('The quick brown fox jumps over the lazy dog', vowelsArray2)
);
// Очікуваний результат: 12

// Завдання 13* 3)

/**
 * Function gets string value and array of vowels, where determined all need vowels to check in string and returns count of these vowels
 * @param {string} str Incoming string value
 * @param {array} vowelsArray Array of vowels that will determine, which symbols should be counted
 * @returns {number} count of vowels in str string
 */
function countVowels3(str, vowelsArray) {
  let count = 0; // змінна-акумулятор
  // Цикл for..of для перебирання рядка посимвольно
  for (const char of str.toLowerCase()) {
    // Використання методу .forEach() та стрілкової функції-колбеку для перевірки, чи є в масиві голосних символ, і якщо є, включити його в кількість
    vowelsArray.forEach((v) => {
      if (v === char) {
        count++; // Збільшення змінної акумулятора
      }
    });
  }
  return count;
}

const vowelsArray3 = ['a', 'e', 'i', 'o', 'u', 'y'];

// Перевірка на наведених у завданні прикладах:
console.log(countVowels3('hello to you', vowelsArray3));
console.log(countVowels3('lorem ipsum dolor sit amet', vowelsArray3));

// Перевірка на власному прикладі:
console.log(
  countVowels3('The quick brown fox jumps over the lazy dog', vowelsArray3)
);
// Очікуваний результат: 12

// Завдання 13* 4)

/**
 * Function gets string value and array of vowels, where determined all need vowels to check in string and returns count of these vowels
 * @param {string} str Incoming string value
 * @param {array} vowelsArray Array of vowels that will determine, which symbols should be counted
 * @returns {number} count of vowels in str string
 */
function countVowels4(str, vowelsArray) {
  let count = 0; // змінна-акумулятор
  // Цикл for..of для перебирання рядка посимвольно
  for (const char of str.toLowerCase()) {
    // Використання методу .filter() та стрілкової функції-колбеку для посимвольного відбору з масиву потрібних літер, і якщо така є, включити її в кількість
    if (vowelsArray.filter((v) => v === char).length > 0) {
      count++;
    }
  }
  return count;
}

const vowelsArray4 = ['a', 'e', 'i', 'o', 'u', 'y'];

// Перевірка на наведених у завданні прикладах:
console.log(countVowels4('hello to you', vowelsArray4));
console.log(countVowels4('lorem ipsum dolor sit amet', vowelsArray4));

// Перевірка на власному прикладі:
console.log(
  countVowels4('The quick brown fox jumps over the lazy dog', vowelsArray4)
);
// Очікуваний результат: 12

// Завдання 13* 5)

/**
 * Function gets string value and array of vowels, where determined all need vowels to check in string and returns count of these vowels
 * @param {string} str Incoming string value
 * @param {array} vowelsArray Array of vowels that will determine, which symbols should be counted
 * @returns {number} count of vowels in str string
 */
function countVowels5(str, vowelsArray) {
  // Використання методу .reduce() та стрілкової функції-колбеку для розібраного на символи і запакованого в масив рядка str
  return [...str.toLowerCase()].reduce((accum, v) => {
    // Рахуемо кількість співпадінь з масивом голосних, використовуючи для нього метод .includes()
    return vowelsArray.includes(v) ? accum + 1 : accum;
    // Початок відліку з нуля
  }, 0);
}

const vowelsArray5 = ['a', 'e', 'i', 'o', 'u', 'y'];

// Перевірка на наведених у завданні прикладах:
console.log(countVowels5('hello to you', vowelsArray5));
console.log(countVowels5('lorem ipsum dolor sit amet', vowelsArray5));

// Перевірка на власному прикладі:
console.log(
  countVowels5('The quick brown fox jumps over the lazy dog', vowelsArray5)
);
// Очікуваний результат: 12
