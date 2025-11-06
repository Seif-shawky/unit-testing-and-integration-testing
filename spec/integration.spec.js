const cart = require("../cart");

describe("Integration Test", () => {
  it("calculates total price correctly", () => {
    const myCart = cart.createCart();
    cart.addItem(myCart, "Apple", 1.5);
    cart.addItem(myCart, "Banana", 2.0);

    const total = cart.getTotal(myCart);
    expect(total).toBe(3.5);
  });
});
