class OrderService {
  placeOrder(cart) {
    if (cart.length === 0) {
      throw new Error("Cart cannot be empty");
    }
    return { status: "Order Placed" };
  }
}
module.exports = OrderService;