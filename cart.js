function createCart() {
  return [];
}

function addItem(cart, item, price) {
  cart.push({ item, price });
  return cart;
}

function getTotal(cart) {
  return cart.reduce((total, current) => total + current.price, 0);
}

module.exports = { createCart, addItem, getTotal };
