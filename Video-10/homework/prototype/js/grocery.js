const form = document.querySelector("#grocery-form");
const input = document.querySelector("#new-item");
const list = document.querySelector("#grocery-list");
const itemsLeft = document.querySelector("#items-left");
const clearChecked = document.querySelector("#clear-checked");

let groceryList = [
  { id: 1, name: "Spaghetti", category: "Pantry", checked: false },
  { id: 2, name: "Garlic", category: "Produce", checked: false },
  { id: 3, name: "Lemon", category: "Produce", checked: true },
  { id: 4, name: "Parmesan", category: "Dairy", checked: false },
  { id: 5, name: "Parsley", category: "Produce", checked: false },
  { id: 6, name: "Olive oil", category: "Pantry", checked: true },
];
let nextId = 7;

function render() {
  list.textContent = "";

  for (const item of groceryList) {
    const li = document.createElement("li");
    if (item.checked) {
      li.classList.add("checked");
    }

    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = item.checked;
    checkbox.addEventListener("change", () => {
      groceryList = groceryList.map((g) =>
        g.id === item.id ? { ...g, checked: !g.checked } : g
      );
      render();
    });
    label.append(checkbox, item.name);

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete ${item.name}`);
    deleteButton.addEventListener("click", () => {
      groceryList = groceryList.filter((g) => g.id !== item.id);
      render();
    });

    li.append(label, deleteButton);
    list.append(li);
  }

  const remaining = groceryList.filter((item) => !item.checked).length;
  const word = remaining === 1 ? "item" : "items";
  itemsLeft.textContent = `${remaining} ${word} left`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = input.value.trim();
  if (!name) {
    return;
  }
  groceryList = [...groceryList, { id: nextId++, name, category: "Other", checked: false }];
  input.value = "";
  render();
});

clearChecked.addEventListener("click", () => {
  groceryList = groceryList.filter((item) => !item.checked);
  render();
});

render();
