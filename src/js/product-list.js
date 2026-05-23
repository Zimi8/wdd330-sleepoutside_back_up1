import ProductData from "./ProductData.mjs";
import ProductList from "./ProductList.mjs";
import { loadHeaderFooter } from "./utils.mjs"; 



const params = new URLSearchParams(window.location.search);
const category = params.get("category");

const titleElement = document.getElementById("category-title");
if (category) {
  titleElement.textContent = `Top Products: ${category.charAt(0).toUpperCase() + category.slice(1)}`;
}

const dataSource = new ProductData(category);
const listElement = document.querySelector(".product-list");
const productList = new ProductList(category, dataSource, listElement);

loadHeaderFooter();