const express = require("express");
const router = express.Router();
const authService = require("../services/auth.service");
const {
  registerValidator,
  loginValidator,
} = require("../validators/authValidators");
const { handleValidationErrors } = require("../middleware/validationHandler");
const catchAsync = require("../utils/catchAsync");
const { sendSuccess } = require("../utils/apiResponse");

// Controller functions
const registerUser = catchAsync(async (req, res) => {
  const { email, password, name } = req.body;
  await authService.register({ email, password, name });
  sendSuccess(res, 201, null, "User registered successfully.");
});

const loginUser = catchAsync(async (req, res) => {
  const { email, password } = req.body;
  const data = await authService.login({ email, password });
  sendSuccess(res, 200, data, "Login successful.");
});

const logoutUser = (req, res) => {
  // This remains conceptual as it's a client-side action to delete the token.
  // The endpoint exists to formally support the logout flow.
  sendSuccess(res, 200, null, "Logged out successfully.");
};

// Define routes
router.post(
  "/register",
  registerValidator,
  handleValidationErrors,
  registerUser
);
router.post("/login", loginValidator, handleValidationErrors, loginUser);
router.post("/logout", logoutUser);

module.exports = router;
