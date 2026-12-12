import { listMenu } from "../data/menuData.js"
import { shoppingCart } from "./cart.js"

export async function listedMenu (menu = listMenu, askQuestion) {
  console.clear()
      console.log("===== CATEGORY MENU =====")

  for ( let x = 0; x < menu.length; x++) {
    console.log((x+1) + ". " + menu[x].category)
  }
  const choiceCategory = Number(await askQuestion("Choose Category Menu : "))

  if (!Number.isInteger(choiceCategory) || choiceCategory < 1 || choiceCategory > menu.length) {
    console.log("Please Input a valid number!!!!!")
    return
  }

  const selectedCategory = menu[choiceCategory - 1]
  const product = selectedCategory.products

  for (let x = 0; x < product.length; x++) {
    console.log(
      (x+1) + ". " + "Name : "+ product[x].name + " || " +
      "Price : Rp." + product[x].price.toLocaleString("id-ID")
    )
  }

  const menuOps = Number(await askQuestion("Choose your menu : "))

  if (!Number.isInteger(menuOps) || menuOps < 1 || menuOps > product.length) {
        console.log("Please Input a valid number!!!!!")
    return
  }
  const selectedMenu = product[menuOps - 1]
  const quantity = Number(await askQuestion("How many do you want to order : "))

  if (!Number.isInteger(quantity) || quantity < 1) {
    console.log("Please Input a valid quantity!!!!!")
    return
  }
  if (shoppingCart.find(item => item.name === selectedMenu.name)) {
    const idx = shoppingCart.findIndex(item => item.name === selectedMenu.name)
    shoppingCart[idx].quantity += quantity
  } else { 
    shoppingCart.push({
    ...selectedMenu, 
    quantity
  })}

  console.log(shoppingCart)
  console.log(" ====== Your menu already added to cart ====== ")
  const conti = await askQuestion("Need other menu? (y/n) ")
  if ( conti.toLowerCase() == "y") {
    await listedMenu(menu, askQuestion)
  } else {  
    return }
}