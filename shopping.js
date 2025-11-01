function addItem(value) {
  const itemInput = document.getElementById("itemInput");
  const shoppingList = document.getElementById("shoppingList");
  const itemText = itemInput.value.trim(); // "shopping "
  if (itemText !== "") {
    const listItem = document.createElement("li");
    // delete btn
    const deleteItemBtn = document.createElement("button");
    deleteItemBtn.textContent = "Delete";
    deleteItemBtn.addEventListener("click", function () {
      shoppingList.removeChild(listItem);
    });
    const purcasedBtn = document.createElement("button");
    purcasedBtn.textContent = "Not purchased";
    purcasedBtn.addEventListener("click", function () {
      if (purcasedBtn.textContent === "Not purchased") {
        purcasedBtn.textContent = "Purchased";
        listItem.style.backgroundColor = "green"; // green
      } else {
        purcasedBtn.textContent = "Not purchased";
        listItem.style.backgroundColor = "red"; // red
      }
    });
    listItem.textContent = itemText;
    listItem.style.backgroundColor = "red"; // red
    listItem.appendChild(deleteItemBtn);
    listItem.appendChild(purcasedBtn);
    shoppingList.appendChild(listItem);
    itemInput.value = "";
  } else {
    alert("Please enter an item.");
  }
}
document.getElementById("shoppingBtn").addEventListener("click", addItem);











