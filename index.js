// Задание №1
// Необходимо найти (https://www.npmjs.com/package/number-precision), установить и применить библиотеку, которая позволит
// избежать проблем со сложением и умножением чисел с плавающей запятой (npm install number-precision)

// function calculateResultSum(purchases, discont) {
//     let total = purchases.reduce((acc, purchases) => acc += purchases, 0);

//     total = total * discont; //применяем скидку
//     return total;
// }
// // Должен быть результат 78.66
// const total = calculateResultSum([12.1, 32.2, 43.1], 0.9);
// console.log('Общая стоимость покупок: ' + total + ' рублей'); // по факту получаем 78.66000000000001

const np = require('number-precision'); // Импортируем библиотеку и используем встроенные методы сложения и умножения

function calculateResultSum(purchases, discont) {
    let total = purchases.reduce((acc, purchases) => np.plus(acc += purchases), 0);

    total = np.times(total, discont); //применяем скидку
    return total;
}
// Должен быть результат 78.66
const total = calculateResultSum([12.1, 32.2, 43.1], 0.9);
console.log('Общая стоимость покупок: ' + total + ' рублей'); // Получаем 78.66 рублей