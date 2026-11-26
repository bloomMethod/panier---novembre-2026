import { products } from    "./data.js";

import {
    cart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    total,
    clearCart
} from "./cart.js";

import { saveCart } from "./storage.js";

// DOM ELEMENTS

const productsList = document.querySelector(".products-list");
const cartList = document.querySelector(".cart__list");
const clearCartButton = document.querySelector(".cart__clear");

// RENDER PRODUCTS

export function renderProducts() {
  productsList.innerHTML = "";

  for (let i = 0; i < products.length; i++) {
    let product = products[i];

    const productCard = document.createElement("div");
    productCard.classList.add("product");
    const name = document.createElement("span");
    const price = document.createElement("span");
    const icon = document.createElement("span");
    const addButton = document.createElement("button");

    name.innerText = product.name;
    price.innerText = product.price + " €";
    icon.innerText = product.icon;
    addButton.innerText = "Ajouter au panier";

    productCard.appendChild(icon);
    productCard.appendChild(name);
    productCard.appendChild(price);
    productCard.appendChild(addButton);
    productsList.appendChild(productCard);

    addButton.addEventListener("click", function () {
      addToCart(product.id);
      renderCart();
      saveCart();
    });

    name.classList.add("product__name");
    icon.classList.add("product__icon");
    price.classList.add("product__price");
    addButton.classList.add("product__button");
  }
}

// RENDER CART

export function renderCart() {
  cartList.innerHTML = "";

  if (cart.length === 0) {
    const p = document.createElement("p");
    p.innerText = "Ton panier est vide. ¡Ajoute un produit pour commencer!";
    cartList.appendChild(p);
  }

  for (let i = 0; i < cart.length; i++) {
    let product = cart[i];

    const cartItem = document.createElement("div");
    cartItem.classList.add("cart-item");
    const name = document.createElement("span");
    name.classList.add("cart-item__name");
    const price = document.createElement("span");
    price.classList.add("cart-item__price");
    const quantity = document.createElement("span");
    quantity.classList.add("cart-item__quantity");
    const subtotal = document.createElement("span");
    subtotal.classList.add("cart-item__subtotal");

    const increaseButton = document.createElement("button");
    increaseButton.classList.add("cart-item__increase");
    const decreaseButton = document.createElement("button");
    decreaseButton.classList.add("cart-item__decrease");
    const removeButton = document.createElement("button");
    removeButton.classList.add("cart-item__remove");

    name.innerText = product.name;
    price.innerText = product.price + " €" + " / unité";
    quantity.innerText = product.quantity;
    increaseButton.innerText = "+";
    decreaseButton.innerText = "-";
    subtotal.innerText = "Subtotal: " + product.price * product.quantity + " €";
    removeButton.innerText = "Enlever";

    cartItem.appendChild(name);
    cartItem.appendChild(price);
    cartItem.appendChild(decreaseButton);
    cartItem.appendChild(quantity);
    cartItem.appendChild(increaseButton);
    cartItem.appendChild(subtotal);
    cartItem.appendChild(removeButton);
    cartList.appendChild(cartItem);

    decreaseButton.addEventListener("click", function () {
      decreaseQuantity(product.id);
      renderCart();
      saveCart();
    });
    increaseButton.addEventListener("click", function () {
      increaseQuantity(product.id);
      renderCart();
      saveCart();
    });

    removeButton.addEventListener("click", function () {
      removeFromCart(product.id);
      renderCart();
      saveCart();
    });
  }
  document.getElementById("total").innerText = "Total: " + total() + " €";
}

clearCartButton.addEventListener("click", function () {
  clearCart();
  renderCart();
  saveCart();
});

