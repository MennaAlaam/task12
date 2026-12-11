// Function Declaration
function circleArea(radius = 1) {
    return 3.14 * radius * radius;
}
console.log(circleArea(5));

// Function Expression
const circleArea2 = function(radius = 1) {
    return 3.14 * radius * radius;
};

console.log(circleArea2(4));
//  Arrow Function
const circleArea3 = (radius = 1) => {
    return 3.14 * radius * radius;
};
console.log(circleArea3(3));

function convertCurrency(amount, rate = 50) {
    return amount * rate;
}

console.log(convertCurrency(10));

const convertCurrency2 = function(amount, rate = 50) {
    return amount * rate;
};

console.log(convertCurrency2(20));

const convertCurrency3 = (amount, rate = 50) => {
    return amount * rate;
};

console.log(convertCurrency3(5, 52));
function weeklyExpenses(expenses = []) {
    let total = 0;

    for (let i = 0; i < expenses.length; i++) {
        total = total + expenses[i];
    }

    return total;
}

console.log(weeklyExpenses([50, 30, 40, 20, 60, 25, 35]));
const weeklyExpenses2 = function(expenses = []) {
    let total = 0;

    for (let i = 0; i < expenses.length; i++) {
        total = total + expenses[i];
    }

    return total;
};

console.log(weeklyExpenses2([100, 50, 30, 40, 20, 60, 10]));
const weeklyExpenses3 = (expenses = []) => {
    let total = 0;

    for (let i = 0; i < expenses.length; i++) {
        total = total + expenses[i];
    }
    return total;
};
console.log(weeklyExpenses3([20, 30, 40, 50, 60, 70, 80]));