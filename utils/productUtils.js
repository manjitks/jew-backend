const API_BASE_URL = "http://localhost:5001";

/**
 * Formats a price number into a currency string (INR).
 * @param {number} price - The price to format.
 * @returns {string} - The formatted currency string.
 */
const formatCurrency = (price) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
};

/**
 * Transforms a raw product object into a frontend-ready format.
 * @param {object} product - The raw product object.
 * @returns {object} - The formatted product object.
 */
const formatProduct = (product) => {
  if (!product) return null;
  const isAbsoluteUrl = product.image && product.image.startsWith("http");
  return {
    ...product,
    imgSrc: isAbsoluteUrl ? product.image : `${API_BASE_URL}${product.image}`,
    formattedPrice: formatCurrency(product.price),
  };
};

module.exports = { formatProduct, formatCurrency };
