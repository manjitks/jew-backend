const { readData, writeData } = require("../utils/dataUtils");
const { formatCurrency } = require("../utils/productUtils");
const AppError = require("../utils/AppError");

const getNextOrderId = (allOrders) => {
  let maxId = 0;
  Object.values(allOrders).forEach((userOrders) => {
    userOrders.forEach((order) => {
      if (order.id > maxId) maxId = order.id;
    });
  });
  return maxId + 1;
};

const getOrdersByUserId = (userId) => {
  const allOrders = readData("orders.json", {});
  return allOrders[userId] || [];
};

const createOrder = (userId, { cartItems, shippingAddress }) => {
  const allProducts = readData("products.json", []);
  let totalAmount = 0;
  const orderItems = [];

  // Server-side price calculation to prevent tampering
  for (const item of cartItems) {
    const product = allProducts.find((p) => p.id === item.id);
    if (!product) {
      throw new AppError(`Product with ID ${item.id} not found.`, 404);
    }
    totalAmount += product.price * item.quantity;
    orderItems.push({
      productId: product.id,
      name: product.name,
      quantity: item.quantity,
      price: product.price,
      formattedPrice: formatCurrency(product.price),
    });
  }

  const allOrders = readData("orders.json", {});
  const newOrder = {
    id: getNextOrderId(allOrders),
    userId,
    items: orderItems,
    totalAmount,
    shippingAddress,
    orderDate: new Date().toISOString(),
    status: "Pending",
  };

  if (!allOrders[userId]) allOrders[userId] = [];
  allOrders[userId].push(newOrder);
  writeData("orders.json", allOrders);

  return newOrder;
};

module.exports = { getOrdersByUserId, createOrder };
