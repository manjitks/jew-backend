const { body } = require("express-validator");

exports.registerValidator = [
  body("name", "Name is required").not().isEmpty().trim().escape(),
  body("email", "Please include a valid email").isEmail().normalizeEmail(),
  body(
    "password",
    "Please enter a password with 6 or more characters"
  ).isLength({ min: 6 }),
];

exports.loginValidator = [
  body("email", "Please include a valid email").isEmail().normalizeEmail(),
  body("password", "Password is required").exists(),
];
