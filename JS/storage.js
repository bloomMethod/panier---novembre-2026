import {cart , setCart} from "./cart.js";

// SAVE CART

export function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// LOAD CART

export function loadCart() {
  const data = localStorage.getItem("cart");

  if (data) {
    setCart(JSON.parse(data));
  }
}