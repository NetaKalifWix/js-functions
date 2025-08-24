function createCounter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const counter = createCounter();

console.log(counter());
console.log(counter());

function createAdder(x) {
  return function (y) {
    return x + y;
  };
}

function createAdder1() {
  let x = 10;
  return function (y) {
    return x + y;
  };
}

const add10 = createAdder(10);
console.log(add10(5));
console.log(add10(20));
