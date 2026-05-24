const baseURL = import.meta.env.VITE_SERVER_URL;

export default class ProductData {
  constructor() {}

  async getData(category) {
    const response = await fetch(`${baseURL}products/search/${category}`);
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