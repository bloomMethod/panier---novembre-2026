import { products } from "./data.js";
export let cart = [];

// ADD PRODUCT TO CART

export function addToCart(id) {
  let product = products.find(function (product) {
    return product.id === id;
  });

  // EXISTING PRODUCT

  let existingProduct = cart.find(function (product) {
    return product.id === id;
  });

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1,
    });
  }
}

// INCREASE PRODUCT QUANTITY

export function increaseQuantity(id) {
  let product = cart.find(function (product) {
    return product.id === id;
  });

  product.quantity++;
}

// DECREASE PRODUCT QUANTITY

export function decreaseQuantity(id) {
  let product = cart.find(function (product) {
    return product.id === id;
  });

  product.quantity--;

  if (product.quantity === 0) {
    removeFromCart(product.id);
    return;
  }
}

// REMOVE PRODUCT FROM CART

export function removeFromCart(id) {
  cart = cart.filter(function (product) {
    return product.id !== id;
  });
}

// CALCULATE CART TOTAL

export function total() {
  let totalCart = cart.reduce(function (acc, product) {
    return acc + product.price * product.quantity;
  }, 0);
  return totalCart;
}

// CLEAR CART

export function clearCart() {
  cart = [];
}

// RESTORE CART

export function setCart(items){
    cart = items;
};