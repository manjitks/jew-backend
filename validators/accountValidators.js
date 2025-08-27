const { body } = require("express-validator");

exports.addressValidator = [
  body("street", "Street is required").not().isEmpty().trim().escape(),
  body("city", "City is required").not().isEmpty().trim().escape(),
  body("state", "State is required").not().isEmpty().trim().escape(),
  body("zip", "ZIP code is required").not().isEmpty().trim().escape(),
  body("country", "Country is required").not().isEmpty().trim().escape(),
];
