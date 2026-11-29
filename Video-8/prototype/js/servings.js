const baseServings = 4;
const desiredServings = 6;
const pastaGrams = 350;
const scale = desiredServings / baseServings;
const scaledPasta = pastaGrams * scale;
console.log(`Lemon Garlic Pasta for ${desiredServings}: use ${scaledPasta} g of spaghetti`);

const lemons = 1;
const scaledLemons = Math.ceil(lemons * scale);
console.log(`Buy ${scaledLemons} lemons`);
