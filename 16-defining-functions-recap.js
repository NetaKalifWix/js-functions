// function declaration - named
function printName1(firstName, lastName) {
  console.log(`${firstName} ${lastName}`);
}

// function expression - anonymous
const printName2 = function (firstName, lastName) {
  console.log(`${firstName} ${lastName}`);
};

// function expression - anonymous - arrow
const printName3 = (firstName, lastName) => {
  console.log(`${firstName} ${lastName}`);
};

// function expression - anonymous - arrow - single statement
const printName4 = (firstName, lastName) =>
  console.log(`${firstName} ${lastName}`);

const foo = (firstName, lastName) => `${firstName} ${lastName}`;

const add = (num1, num2) => num1 + num2;

const foo = (firstName, lastName) => {
  return `${firstName} ${lastName}`;
};
