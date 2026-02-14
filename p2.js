let groceryItems = [];
let editIndex = -1; // to track which item is being edited

function addItem() {
  const input = document.getElementById("itemInput");
  const itemValue = input.value.trim();

  if (itemValue === "") {
    alert("Please enter an item");
    return;
  }

  // If editing
  if (editIndex !== -1) {
    groceryItems[editIndex] = itemValue;
    console.log("Updated List:", groceryItems);
    editIndex = -1;
    document.querySelector("button").innerText = "Add";
  } else {
    // If adding new item
    groceryItems.push(itemValue);
    console.log("Added:", itemValue);
    console.log("Current List:", groceryItems);
  }

  input.value = "";
  displayItems();
}

function displayItems() {
  const list = document.getElementById("groceryList");
  list.innerHTML = "";

  groceryItems.forEach((item, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${item}</span>
      <div class="actions">
        <button onclick="editItem(${index})">Edit</button>
        <button class="delete" onclick="deleteItem(${index})">Delete</button>
      </div>
    `;

    list.appendChild(li);
  });
}

function deleteItem(index) {
  console.log("Deleted:", groceryItems[index]);
  groceryItems.splice(index, 1);
  console.log("Current List:", groceryItems);
  displayItems();
}

function editItem(index) {
  const input = document.getElementById("itemInput");

  input.value = groceryItems[index];
  editIndex = index;

  document.querySelector("button").innerText = "Update";
}
