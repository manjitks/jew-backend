const { readData } = require("../utils/dataUtils");
const { formatProduct } = require("../utils/productUtils");
const AppError = require("../utils/AppError");

const getProducts = (category) => {
  const products = readData("products.json", []);
  let results = [...products];

  if (category) {
    results = results.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }
  return results.map((p) => formatProduct(p));
};

const getProductById = (productId) => {
  const products = readData("products.json", []);
  const product = products.find((p) => p.id === productId);

  if (!product) {
    throw new AppError("Product not found", 404);
  }
  return formatProduct(product);
};

const getRelatedProducts = (productId) => {
  const products = readData("products.json", []);
  const product = products.find((p) => p.id === productId);

  if (!product) {
    throw new AppError("Product not found", 404);
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return relatedProducts.map((p) => formatProduct(p));
};

const searchProducts = (query) => {
  const products = readData("products.json", []);
  const results = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase())
  );
  return results.map((p) => formatProduct(p));
};

module.exports = {
  getProducts,
  getProductById,
  getRelatedProducts,
  searchProducts,
};
