const inventory = [
    {id: 1, name: "Chips", price: 50.00, stock: 5},
    {id: 2, name: "Cola", price: 30.00, stock: 8},
    {id: 3, name: "Cake", price: 20.00, stock: 4},
    {id: 4, name: "Water", price: 10.00, stock: 3},
    {id: 5, name: "Chocolate", price: 35.00, stock: 7}

];

let userWallet = 10.00;


function displayInventory() {
  console.log(" INVENTORY ");
  inventory.forEach(item => {
    console.log("ID: " + item.id , " | Name: " + item.name , " | Price: ₺" + item.price.toFixed(2) , " | Stock: " + item.stock);
  });
}
displayInventory();

function vend(itemId, moneyInserted){
  const selectedItem = inventory.find(item => item.id == itemId);
  if (!selectedItem) {
    console.log("Invalid selection. Please choose a valid ID.");
    return;
  }

  if (selectedItem.stock == 0) {
    console.log("Sorry, this item is out of stock.");
    return;
  }

if (moneyInserted < selectedItem.price) {
    console.log(`Insufficient funds. You inserted ₺${moneyInserted}, but the item costs ₺${selectedItem.price}.`);
    return;
  }
  
  let change = moneyInserted - selectedItem.price;
  selectedItem.stock--;
  moneyInserted -= selectedItem.price;
  userWallet = userWallet - moneyInserted + change;
  console.log("Vending... You got a " + selectedItem.name + "!");
  console.log("Remainder of money: " + moneyInserted + "₺");
  console.log("Here is your change: ₺" + change.toFixed(2));
}
  vend(1, 20.00); 
  vend(62, 55.00); 
  vend(8, 16.00);

  displayInventory(); 
  console.log("Final userWallet: ₺" + userWallet.toFixed(2));

  function vend(itemId, moneyInserted, callback) {
    setTimeout(() => {
      const selectedItem = inventory.find(item => item.id == itemId);
      if (!selectedItem) {
        if (callback) callback(new Error("Invalid selection. Please choose a valid ID."), null);
        return;
      }

      if (selectedItem.stock == 0) {
        if (callback) callback(new Error("Sorry, this item is out of stock."), null);
        return;
      }

      if (moneyInserted < selectedItem.price) {
        if (callback) callback(new Error(`Insufficient funds. You inserted ₺${moneyInserted}, but the item costs ₺${selectedItem.price}.`), null);
        return;
      }

      let change = moneyInserted - selectedItem.price;
      selectedItem.stock--;
      moneyInserted -= selectedItem.price;
      userWallet = userWallet - moneyInserted + change;
      if (callback) callback(null, { item: selectedItem, change: change });
    }, 1000);
  }

function handleVendResult(error, result) {
  if (error) {
    console.error("VENDING ERROR:", error.message);
  } 
  else {
    console.log("Vending... You got a " + result.item.name + "!");
    console.log("Here is your change: ₺" + result.change.toFixed(2));
  }
}

  console.log("--- Starting a new transaction ---");
  vend(1, 50.00, handleVendResult); 
  console.log("--- Waiting for the machine ---");  




function restockItem(itemId, quantity, callback) {
  setTimeout(() => {
    const item = inventory.find(item => item.id == itemId);

    if (!item) {
      if (callback) callback(new Error("Invalid item ID"), null);
      return;
    }

    if (quantity <= 0) {
      if (callback) callback(new Error("Quantity must be greater than 0"), null);
      return;
    }

    item.stock += quantity;
    if (callback) callback(null, item); 
  }, 1000);
}


  function buyMultiple(itemsArray) {
  const items = itemsArray.map(id => inventory.find(item => item.id == id));

  if (items.includes(undefined)) {
    console.log("One or more item IDs are invalid.");
    return;
  }

  const totalCost = items.reduce((sum, item) => sum + item.price, 0);
  console.log(`Total cost of items [${itemsArray.join(", ")}]: ₺${totalCost.toFixed(2)}`);


  if (userWallet < totalCost) {
    console.log(`Insufficient funds. You have ₺${userWallet.toFixed(2)}, but need ₺${totalCost.toFixed(2)}.`);
    return;
  }


  for (const item of items) {
    if (item.stock <= 0) {
      console.log(`${item.name} is out of stock! Transaction cancelled.`);
      return; 
    }
  }


  items.forEach(item => item.stock--);
  userWallet -= totalCost;

  console.log("Purchase successful!");
  console.log(`Remainder of money: ₺${userWallet.toFixed(2)}`);
}


function applyDiscount(discountPercentage) {
  const discountedInventory = inventory.map(item => {
    return {
      ...item,
      price: item.price * (1 - discountPercentage / 100)
    };
  });
  return discountedInventory;
}