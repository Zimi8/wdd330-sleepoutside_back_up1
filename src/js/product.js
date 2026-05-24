import { setLocalStorage, getParam } from "./utils.mjs";
import ProductData from "./ProductData.mjs";

const dataSource = new ProductData();

function addProductToCart(product) {
  setLocalStorage("so-cart", product);
}

async function addToCartHandler(e) {
  const productId = getParam("product") || e.target.dataset.id;
  const product = await dataSource.findProductById(productId);
  addProductToCart(product);
}

document
  .getElementById("addToCart")
  .addEventListener("click", addToCartHandler);

async function renderDiscount() {
  const button = document.getElementById("addToCart");
  if (!button) return;

  const productId = getParam("product") || button.dataset.id;
  if (!productId) return;

  try {
    const product = await dataSource.findProductById(productId);
    
    if (product.SuggestedRetailPrice > product.FinalPrice) {
      const discountAmount = (product.SuggestedRetailPrice - product.FinalPrice).toFixed(2);
      const discountPercentage = Math.round(((product.SuggestedRetailPrice - product.FinalPrice) / product.SuggestedRetailPrice) * 100);
      
      const priceElement = document.querySelector(".product-card__price");
      
      if (priceElement && !document.querySelector(".discount-indicator")) {
        const indicator = document.createElement("p");
        indicator.className = "discount-indicator";
        indicator.innerHTML = `Save $${discountAmount} (${discountPercentage}% OFF)`;
        priceElement.insertAdjacentElement("afterend", indicator);
      }
    }
  } catch (err) {
    console.error(err);
  }
}

renderDiscount();