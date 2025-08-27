const { body } = require("express-validator");

exports.contactValidator = [
  body("name", "Name is required").not().isEmpty().trim().escape(),
  body("email", "A valid email is required").isEmail().normalizeEmail(),
  body("message", "Message is required").not().isEmpty().trim().escape(),
];
