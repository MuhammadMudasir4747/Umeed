const app = require("express")();
const lock = require("semaphore")(1);

function processOrder(cart) {
  console.log("Order placed");
}

app.post("/order", async (req, res) => {
  await lock.acquire();
  // critical section
  processOrder(req.body);
  lock.release();
  res.send("Order confirmed");
});
const OrderService = require('../SC_Concepts/services/OrderService');
const orderService = new OrderService();

app.post("/order", (req, res) => {
  try {
    const result = orderService.placeOrder(req.body.cart);
    res.send(result);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});
var cart = [
  { id: 1, name: "Product 1", price: 10, sellerId: 1 },
  { id: 2, name: "Product 2", price: 20, sellerId: 2 },
  { id: 3, name: "Product 3", price: 30, sellerId: 3 },
];  
var addToCart = require('../SC_Concepts/cart/addToCart');   
console.assert(cart.length > 0, "Cart should not be empty");
console.log("Order data:", cart);
app.post("/order", (req, res) => {
  const cart = req.body.cart;
  if (cart.length === 0) {
    return res.status(400).send({ error: "Cart cannot be empty" });
  }
  console.log("Order data:", cart);
  res.send({ status: "Order Placed" });
});
test("Cart should add item", () => {
  const cart = [];
  const updatedCart = addToCart(cart, { id: 1 });
  expect(updatedCart.length).toBe(1);
});


module.exports = app;
