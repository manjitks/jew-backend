const { body } = require("express-validator");

exports.orderValidator = [
  body("cartItems", "Cart items are required and must be an array").isArray({
    min: 1,
  }),
  body("cartItems.*.id", "Each cart item must have an ID").isInt(),
  body("cartItems.*.quantity", "Each cart item must have a quantity").isInt({
    gt: 0,
  }),
  body("shippingAddress", "A shipping address object is required").isObject(),
  body("shippingAddress.street", "Shipping address must include a street")
    .not()
    .isEmpty(),
];
