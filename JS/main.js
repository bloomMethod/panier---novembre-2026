import { renderProducts, renderCart } from "./ui.js";
import { loadCart } from "./storage.js";

loadCart();
renderProducts();
renderCart();