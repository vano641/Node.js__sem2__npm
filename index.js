// Задание №0
//      Инициализируйте проект NPM
//      Установите пакет uuid
//      Создайте файл index.js, импортируйте пакет uuid и
//      воспользуйтесь функцией uuid.v4()

const uuid = require('uuid');
const id = uuid.v4();
console.log(id);
// для запуска в консоли 2 способа:
// 1) node index.js 
// 2) написать скрипт start в файле packaje.json:

// "scripts": {
//     "start": "node ./index.js" 
//   },

// далее в консоли npm run start   