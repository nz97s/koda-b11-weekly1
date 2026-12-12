import readline from 'readline'
import { listedMenu } from "./feature/listedmenu.js"
import { cart, historyCart } from "./feature/cart.js";
import { listMenu } from './data/menuData.js';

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
        await listedMenu(listMenu, askQuestion)
        break;

      case '2':
        await cart(askQuestion)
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

export function askQuestion(query) {
  return new Promise(resolve => {
    rl.question(query, resolve);
  });
}

// Start the interactive menu
handleMenu()
  .finally(() => {
    rl.close();
  });