function repeat(initial, callback) {
  return function (num1, num2) {
    let result = initial;
    for (let i = 0; i < num2; i++) {
      result = callback(result, num1);
    }
    return result;
  };
}

function add(num1, num2) {
  return num1 + num2;
}

const multiply = repeat(0, add);
// const multiply = repeat(0, (num1, num2) => num1 + num2);

const powerOf = repeat(1, multiply);

console.log(powerOf(2, 5));
