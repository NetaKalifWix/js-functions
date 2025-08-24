function add(num1, num2) {
  return num1 + num2;
}

function multiply(num1, num2) {
  let result = 0;
  for (let i = 0; i < num2; i++) {
    result = add(result, num1);
  }
  return result;
}

function powerOf(num1, num2) {
  let result = 1;
  for (let i = 0; i < num2; i++) {
    result = multiply(result, num1);
  }
  return result;
}

console.log(powerOf(2, 5));
