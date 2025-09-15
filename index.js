// Задание №3
// - Найти библиотеку (https://www.npmjs.com/package/colors), которая поможет окрасить текст в терминале
// - Применить возможности библиотеки и окрасить сообщение о стоимости
// покупок красным, если стоимость больше 50 рублей и зеленым, если
// стоимость менее 50 рублей

const {calculateResultSum} = require('./calculateResultSum'); // переиспользуем функцию
const colorTerminal = require('colors');

const total = calculateResultSum([12.1, 32.2, 43.1], 0.9);
console.log('Общая стоимость покупок: '.green + colorTerminal.red.underline(total) + colorTerminal.rainbow(' рублей'));

// выполнение через тернарный оператор т.к условие или/или
const result = total < 50 ? (`${total}`.red) : (`${total}`.green); 
console.log(result);