const np = require('number-precision'); // Импортируем библиотеку и используем встроенные методы сложения и умножения

function calculateResultSum(purchases, discont) {
    let total = purchases.reduce((acc, purchases) => np.plus(acc += purchases), 0);

    total = np.times(total, discont);
    return total;
}

module.exports = {calculateResultSum}; // экспортируем функцию для переиспользования