const cart = require("../cart");

describe("Unit Tests for Shopping Cart", () => {
  it("creates an empty cart", () => {
    const myCart = cart.createCart();
    expect(myCart.length).toBe(0);
  });

  it("adds item to cart", () => {
    const myCart = cart.createCart();
    cart.addItem(myCart, "Apple", 1.5);
    expect(myCart.length).toBe(1);
  });
});
