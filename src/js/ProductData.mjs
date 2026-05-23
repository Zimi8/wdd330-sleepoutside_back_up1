const baseURL = "https://wdd330-backend.onrender.com/";

export default class ProductData {
  constructor(category) {
    this.category = category;
  }

  async getData() {
    const response = await fetch(`${baseURL}products/search/${this.category}`);
    if (response.ok) {
      const data = await response.json();
      return data.Result;
    } else {
      throw new Error("Bad Response");
    }
  }

  async findProductById(id) {
    const response = await fetch(`${baseURL}product/${id}`);
    if (response.ok) {
      const data = await response.json();
      return data.Result;
    } else {
      throw new Error("Product not found");
    }
  }
}