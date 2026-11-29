const spaghetti = {
  name: "Spaghetti",
  amount: 350,
  unit: "g",
  category: "Pantry",
  checked: false,
};
console.log(spaghetti.name);
console.log(spaghetti["name"]);
console.log(spaghetti.checked);

const groceryList = [
  { name: "Spaghetti", amount: 350, unit: "g", category: "Pantry", checked: false },
  { name: "Garlic", amount: 4, unit: "cloves", category: "Produce", checked: false },
  { name: "Lemon", amount: 1, unit: "whole", category: "Produce", checked: true },
  { name: "Parmesan", amount: 50, unit: "g", category: "Dairy", checked: false },
  { name: "Parsley", amount: 1, unit: "bunch", category: "Produce", checked: false },
  { name: "Olive oil", amount: 45, unit: "ml", category: "Pantry", checked: true },
];
console.log(groceryList[0].name);
console.log(groceryList.length);
console.log(groceryList[groceryList.length - 1].name);

groceryList.push({ name: "Eggs", amount: 6, unit: "whole", category: "Dairy", checked: false });
console.log(groceryList.length);

const labels = groceryList.map((item) => `${item.amount} ${item.unit} ${item.name}`);
console.log(labels);

const remaining = groceryList.filter((item) => !item.checked);
console.log(`${remaining.length} items left`);

const garlic = groceryList.find((item) => item.name === "Garlic");
console.log(garlic);

const byCategory = groceryList.reduce((groups, item) => {
  if (!groups[item.category]) {
    groups[item.category] = [];
  }
  groups[item.category].push(item.name);
  return groups;
}, {});
console.log(byCategory);

const { name, amount, unit } = spaghetti;
console.log(name, amount, unit);

function toggleItem(list, itemName) {
  return list.map((item) =>
    item.name === itemName ? { ...item, checked: !item.checked } : item
  );
}

const updated = toggleItem(groceryList, "Garlic");
console.log(groceryList[1].checked);
console.log(updated[1].checked);

function addItem(list, newItem) {
  return [...list, newItem];
}

function removeItem(list, itemName) {
  return list.filter((item) => item.name !== itemName);
}

const withBasil = addItem(groceryList, { name: "Basil", amount: 1, unit: "bunch", category: "Produce", checked: false });
console.log(withBasil.length);
console.log(removeItem(withBasil, "Lemon").length);
console.log(groceryList.length);
