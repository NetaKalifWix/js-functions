const modifyArr = (arr) => {
  arr[0] = arr[0] * 2;
  console.log("Inside function:", arr);
};

let numArr = [10, 11];
modifyArr(numArr);
console.log("Outside function:", numArr);

const obj = {
  name: "Neta",
  age: 25,
};

const modifyObj = (obj) => {
  obj.age = 26;
  console.log("Inside function:", obj.age);
};

modifyObj(obj);
console.log("outside function: ", obj.age);
