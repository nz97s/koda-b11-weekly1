const listMenu = [
    {
      category : "Americano Series",
      products : [
        {name : "Hot Americano", price: 23000},
        {name : "Iced Americano", price: 23000},
        {name : "Hot Manuka Americano", price: 29000},
        {name : "Iced Manuka Americano",price: 29000},
        {name : "Iced Berry Manuka Americano",price: 31000},
        {name : "Iced Triple Peach Americano", price: 29000}
      ]
    },
    {
             category : "Coffee",
             products : [
                 {name: "Iced Dirty Matchapresso", price: 31000},
                 {name: "Iced Malty Latte", price: 27000},
                 {name: "Iced Bumi Latte", price: 25000},
                 {name: "Iced Cappuccino", price: 29000},
                 {name: "Hot Cappuccino", price: 29000},
                 {name: "Double Iced Shaken Latte", price: 33000},
                 {name: "Iced Cafe Latte", price: 29000},
                 {name: "Hot Cafe Latte", price: 29000},
                 {name: "Iced Nutty Oat Latte", price: 39000},
                 {name: "Iced Buttercream Tiramisu Latte", price: 34000},
                 {name: "Hot Espresso", price: 21000},
                 {name: "Iced Caramel Praline Macchiato", price: 34000},
                 {name: "Hot Caramel Praline Macchiato", price: 34000}
             ]
     },
    {
        category: "Coffee of The Day",
        products: [
            {name: "Iced Aceh Gayo", price: 24000},
            {name: "Hot Aceh Gayo", price: 24000},
            {name: "Iced Toraja Sapan", price: 24000},
            {name: "Hot Toraja Sapan", price: 24000},
            {name: "Iced Bali Kintamani", price: 24000},
            {name: "Hot Bali Kintamani", price: 24000}
        ]
    },
    {
        category: "Favorite Choice",
        products: [
            {name: "Iced Salted Spanish Latte", price: 27000},
            {name: "Hot Salted Spanish Latte", price: 27000},
            {name: "Iced Butter Fudge Latte", price: 27000},
            {name: "Iced Sunrise Mont-Black", price: 29000},
            {name: "Iced Starrycano", "price": 29000}
      ]
    },
    {
        category: "Fore Signature",
        products: [
            {name: "Iced Kopi Dari Tani", price: 25000},
            {name: "Iced Butterscotch Sea Salt Latte", price: 33000},
            {name: "Iced Buttercream Latte", price: 33000},
            {name: "Iced Aren Latte", price: 29000},
            {name: "Hot Aren Latte", price: 29000},
            {name: "Iced Pandan Latte", price: 29000},
            {name: "Hot Pandan Latte", price: 29000}
        ]
    },
    {
        category: "Non Coffee",
        products: [
            {name: "Iced Matcha Butter Salt Cream", price: 31000},
            {name: "Iced Dark Chocolate", price: 34000},
            {name: "Hot Dark Chocolate", price: 34000},
            {name: "Iced Almond Choco", price: 39000},
            {name: "Hot Almond Choco", price: 39000},
            {name: "Iced Matcha Green Tea", price: 34000},
            {name: "Hot Matcha Green Tea", price: 34000},
            {name: "Iced Classic Milo", price: 25000},
            {name: "Hot Classic Milo", price: 25000}
        ]
    },
    { // index 6
        category: "Refresher",
        products: [
            {name: "Iced Coco Peach Fusion", price: 29000},
            {name: "Hibiscus Lychee Peach Yakult",price: 29000},
            {name: "Iced Sunny Citrus Jasmine", price: 31000}
      ]
    },
    {
        category: "Fore Deli",
        products: [
            {name: "Beef & Omelette Toast", price: 36000},
            {name: "Mushroom Truffle Sandwich", price: 42000},
            {name: "Roll Cake Cheese Pandan", price: 27000},
            {name: "Roll Cake Peanut Butter & Jam", price: 27000},
            {name: "Roll Cake Mocha", price: 27000},
            {name: "Beef Mentai Sandwich", price: 39000},
            {name: "Cheesy Tuna Sandwich", price: 39000},
            {name: "Chicken Teriyaki Sandwich", price: 39000},
            {name: "Smoked Beef & Cheese Sandwich", price: 39000},
            {name: "Blueberry Cheese Muffin", price: 36000},
            {name: "Choco Melt Muffin", price: 36000},
            {name: "Triple Cheese Danish", price: 36000},
            {name: "Almond Croissant", price: 36000},
            {name: "Banana Chocolate Cake", price: 27000},
            {name: "Butter Croissant", price: 24000},
            {name: "Pain au Chocolat", price: 29000},
            {name: "Kouign-Amann", price: 29000}
        ]
    }
  ]

const readline = require('readline');
  

let shoppingCart = []
let historyCart = []
let bills = 0

async function listedMenu () {
  console.clear()
      console.log("===== CATEGORY MENU =====")

  for ( let x = 0; x < listMenu.length; x++) {
    console.log((x+1) + ". " + listMenu[x].category)
  }
  const choiceCategory = Number(await askQuestion("Choose Category Menu : "))

  if (typeof choiceCategory !== "number" || choiceCategory > listMenu.length) {
    console.log("Please Input a valid number!!!!!")
    return
  }

  const selectedCategory = listMenu[choiceCategory - 1]
  const product = selectedCategory.products

  for (let x = 0; x < product.length; x++) {
    console.log(
      (x+1) + ". " + "Name : "+ product[x].name + " || " +
      "Price : Rp." + product[x].price.toLocaleString("id-ID")
    )
  }

  const menuOps = Number(await askQuestion("Choose your menu : "))

  if ( typeof menuOps !== "number"|| menuOps > product.length) {
        console.log("Please Input a valid number!!!!!")
    return
  }
  const selectedMenu = product[menuOps - 1]
  const quantity = Number(await askQuestion("How many do you want to order : "))

  shoppingCart = [{
    ...selectedMenu, 
    quantity : quantity
  }]

  console.log(shoppingCart)
  console.log(" ====== Your menu already added to cart ====== ")
  const conti = await askQuestion("Need other menu? (y/n) ")
  if ( conti.toLowerCase() == "y") {
    await listedMenu()
  } else {  
    return }
}

async function cart() {
 try {
   console.log(" ========= Your Shopping Cart  ========= ")
  if (shoppingCart.length == 0) {
    console.log("\n\n.........You dont have any bills at the moment.........")
  } else {
    for ( let x = 0; x < shoppingCart.length; x++ ) {
      console.log(
        shoppingCart[x].name + "......................" +
        "Rp." + shoppingCart[x].price.toLocaleString("id-ID") + "x" + shoppingCart[x].quantity
      )
      bills += shoppingCart[x].price * shoppingCart[x].quantity
    }
    console.log("Your bills ===============================" +
      "Rp." + bills.toLocaleString("id-ID")
    )
    const payment = await askQuestion("Do you want to pay your bills? (y/n) : ")
    if (payment == "y") {
        historyCart.push({
        item : [...shoppingCart],
        bill : bills, 
        date : Date().toLocaleString("id-ID")})
      shoppingCart.length = 0
      console.log(" ============= Your bills successfully paid  ============= ")
      return
    } else {
      return
    }
  }
 }
 catch {
   console.log("Failed too add menu to your cart")
 }
}


// Create interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Menu options
const menu = {
  1: '☕🍩  List Menu  ☕🍩',
  2: '🛒  Your Shopping Cart  🛒',
  3: '💲💲 Transaction History  💲💲',
  4: '❌ Exit'
};

// Function to display menu
function displayMenu() {
    console.log("======= Welcome to Fore Coffee 🍵 ======= \n")
    console.log('===== MAIN MENU =====');
    for (const [key, value] of Object.entries(menu)) {
        console.log(`${key}: ${value}`);
    }
    console.log('====================\n');
    }

// Function to handle menu selection
async function handleMenu() {
  let running = true;

  while (running) {
    displayMenu();

    const answer = await askQuestion('Select an option: ');

    switch (answer) {
      case '1':
        await listedMenu()
        break;

      case '2':
        await cart()
        break;

      case '3':
        if (historyCart.length == 0) {
          console.log(" .............. You dont have any transaction before  .............. " )
        } else { 
                  for (let x = 0; x < historyCart.length; x++ ){
          console.log(" ============== " + historyCart[x].date + " ============== ")
          for (let y = 0; y < historyCart[x].item.length; y++){
            console.log(
              historyCart[x].item[y].name + " ...................." +
              historyCart[x].item[y].quantity + "x" +  "Rp." + historyCart[x].item[y].price.toLocaleString("id-ID")
            )
          }
          console.log("Your total bills .............................." +  "Rp." + historyCart[x].bill.toLocaleString("id-ID") +
            "\n========================================================================="
          )
        }
      }
        break;

      case '4':
        console.log('Thank You Using Our Fore Apps. Goodbye!👋')
        running = false;
        break;

      default:
        console.log('Invalid option. Please try again.')
      }

      if (running) {
        await askQuestion('\nPress Enter to continue...')
        console.clear(); // Clear console for better UX
      }
  }
}

// Promise-based question function
function askQuestion(query) {
  return new Promise(resolve => {
    rl.question(query, resolve);
  });
}

// Start the interactive menu
handleMenu()
  .finally(() => {
    rl.close();
  });