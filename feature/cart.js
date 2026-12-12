export const shoppingCart = []
export const historyCart = []

export async function cart(askQuestion) {
  console.log("===== YOUR SHOPPING CART =====")

  if (shoppingCart.length === 0) {
    console.log("You dont have any bills at the moment")
    return
  }

  let total = 0

  for (const item of shoppingCart) {
    const itemTotal = item.price * item.quantity
    total += itemTotal
    console.log(
      item.name + " .................... " +
      item.quantity + "x Rp." + item.price.toLocaleString("id-ID") +
      " = Rp." + itemTotal.toLocaleString("id-ID")
    )
  }

  console.log("Your total bills .............................. Rp." + total.toLocaleString("id-ID"))

  const answer = await askQuestion("Do you want to pay your bills? (y/n) ")

  if (answer.trim().toLowerCase() !== "y") {
    return
  }

  historyCart.push({
    date: new Date().toLocaleString("id-ID"),
    item: shoppingCart.map(item => ({ ...item })),
    bill: total
  })

  shoppingCart.length = 0
  console.log("Your bills successfully paid")
}