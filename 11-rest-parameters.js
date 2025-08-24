const powerOf = (base, ...items) => {
  for (let i = 0; i < items.length; i++) {
    console.log(Math.pow(base, items[i]));
  }
};

powerOf(2, 1);
powerOf(2, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
