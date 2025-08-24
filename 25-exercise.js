// Write a function that:
// Receives an array of numbers.
// Returns a function that:
// Accepts a constant number.
// Adds that number to each element in the original array.
// Returns the new array.
// Example usage:
const adder = createArrayAdder(["1", "2", "3"]);
console.log(adder(5)); // [6, 7, 8]
console.log(adder(-2)); // [-1, 0, 1]
//.
//.
//.
//.
//.
//.
//.
//.
function createArrayAdder(arr) {
  return function (num) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
      result.push(arr[i] + num);
    }
    return result;
  };
}
