const guests = 6;

if (guests > 8) {
  console.log("Double the recipe.");
} else if (guests > 4) {
  console.log("Scale it up a little.");
} else {
  console.log("The recipe as written is fine.");
}

const word = guests === 1 ? "serving" : "servings";
console.log(`${guests} ${word}`);

const ingredient = "flour";
const cups = 2;
let gramsPerCup;

switch (ingredient) {
  case "flour":
    gramsPerCup = 120;
    break;
  case "sugar":
    gramsPerCup = 200;
    break;
  case "butter":
    gramsPerCup = 227;
    break;
  case "water":
    gramsPerCup = 240;
    break;
  case "rice":
    gramsPerCup = 185;
    break;
  case "milk":
    gramsPerCup = 245;
    break;
  default:
    console.log(`Sorry, I don't know how much a cup of ${ingredient} weighs.`);
    gramsPerCup = null;
}

if (gramsPerCup !== null) {
  const cupWord = cups === 1 ? "cup" : "cups";
  console.log(`${cups} ${cupWord} of ${ingredient} = ${cups * gramsPerCup} g`);

  for (let amount = 0.25; amount <= 2; amount += 0.25) {
    const amountWord = amount === 1 ? "cup" : "cups";
    console.log(`${amount} ${amountWord} of ${ingredient} = ${amount * gramsPerCup} g`);
  }
}

const ingredients = ["flour", "sugar", "butter"];
for (const name of ingredients) {
  console.log(name);
}
