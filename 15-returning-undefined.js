function getGameByAge(age) {
  if (age >= 60) {
    return "Tetris (1984)";
  }
  if (age >= 40) {
    return "Super Mario Bros (1985)";
  }
  if (age >= 25) {
    return "The Sims (2000)";
  }
  if (age >= 15) {
    return "Fortnite (2017)";
  }
}

const userAge = 9;
const game = getGameByAge(userAge);
console.log(`You probably grew up playing: ${game}`);
