// Задание №2
// 1. Необходимо вынести функцию .calculateResultSum() в отдельный
//    файл(calculateResultSum), импортировать её в основной файл и использовать.
// 2. Также необходимо вынести запуск скрипта в скрипты запуска NPM,
//    для того, чтобы можно было запускать скрипт с помощью команды
//    npm run start.
// В файле package.json 
// "scripts": {
//     "start": "node ./index.js" или node index.js
//   },

const {calculateResultSum} = require('./calculateResultSum'); // переиспользуем функцию


const total = calculateResultSum([12.1, 32.2, 43.1], 0.9);
console.log('Общая стоимость покупок: ' + total + ' рублей'); // Получаем 78.66 рублей