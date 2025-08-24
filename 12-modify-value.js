const modify = (num) => {
  num = num * 2;
  console.log("Inside function:", num);
};

let num = 10;
modify(num);
console.log("Outside function:", num);
