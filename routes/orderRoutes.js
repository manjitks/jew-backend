const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const orderService = require("../services/order.service");
const { orderValidator } = require("../validators/orderValidators");
const { handleValidationErrors } = require("../middleware/validationHandler");
const catchAsync = require("../utils/catchAsync");
const { sendSuccess } = require("../utils/apiResponse");

// Protect all routes in this file
router.use(authMiddleware);

// Controller functions
const getOrderHistory = catchAsync(async (req, res) => {
  const orders = orderService.getOrdersByUserId(req.user.id);
  sendSuccess(res, 200, orders);
});

const createNewOrder = catchAsync(async (req, res) => {
  const newOrder = orderService.createOrder(req.user.id, req.body);
  sendSuccess(res, 201, newOrder, "Order created successfully.");
});

// Define routes
router
  .route("/")
  .get(getOrderHistory)
  .post(orderValidator, handleValidationErrors, createNewOrder);

module.exports = router;
