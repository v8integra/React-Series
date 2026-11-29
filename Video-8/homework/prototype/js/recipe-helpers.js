function assertPositiveNumber(value, name) {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    throw new Error(
      `scaleAmount: "${name}" must be a positive number, got ${String(value)} (${typeof value})`
    );
  }
}

function scaleAmount(amount, fromServings, toServings) {
  assertPositiveNumber(amount, "amount");
  assertPositiveNumber(fromServings, "fromServings");
  assertPositiveNumber(toServings, "toServings");
  return amount * toServings / fromServings;
}

function formatAmount(amount, unit = "g") {
  const rounded = Math.round(amount * 10) / 10;
  const label = unit === "cup" && rounded !== 1 ? "cups" : unit;
  return `${rounded} ${label}`;
}

const cupsToGrams = (cups, ingredient) => {
  switch (ingredient) {
    case "flour":
      return cups * 120;
    case "sugar":
      return cups * 200;
    case "butter":
      return cups * 227;
    case "water":
      return cups * 240;
    default:
      return null;
  }
};

function makeScaler(fromServings, toServings) {
  return (amount) => scaleAmount(amount, fromServings, toServings);
}

console.log(scaleAmount(350, 4, 6));
console.log(scaleAmount(4, 4, 6));
console.log(formatAmount(525));
console.log(formatAmount(2, "cup"));
console.log(formatAmount(350 / 3));
console.log(formatAmount(scaleAmount(350, 4, 6)));
console.log(cupsToGrams(2, "flour"));

const scaleForSix = makeScaler(4, 6);
console.log(scaleForSix(350));
console.log(scaleForSix(4));

const scaleForTwo = makeScaler(4, 2);
console.log(scaleForTwo(350));

function printScaledRecipe(amounts, fromServings, toServings) {
  for (const amount of amounts) {
    console.log(formatAmount(scaleAmount(amount, fromServings, toServings)));
  }
}

printScaledRecipe([350, 50, 45], 4, 6);
