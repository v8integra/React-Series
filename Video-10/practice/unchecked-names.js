const groceryList = [
  { name: "Spaghetti", amount: 350, unit: "g", category: "Pantry", checked: false },
  { name: "Garlic", amount: 4, unit: "cloves", category: "Produce", checked: false },
  { name: "Lemon", amount: 1, unit: "whole", category: "Produce", checked: true },
  { name: "Parmesan", amount: 50, unit: "g", category: "Dairy", checked: false },
  { name: "Parsley", amount: 1, unit: "bunch", category: "Produce", checked: false },
  { name: "Olive oil", amount: 45, unit: "ml", category: "Pantry", checked: true },
];
groceryList.push({ name: "Eggs", amount: 6, unit: "whole", category: "Dairy", checked: false });

// The loop version
const uncheckedNames = [];
for (const item of groceryList) {
  if (!item.checked) {
    uncheckedNames.push(item.name);
  }
}
console.log(uncheckedNames);

// Claude's array-method version
const uncheckedNames2 = groceryList
  .filter(item => !item.checked)
  .map(item => item.name);
console.log(uncheckedNames2);
