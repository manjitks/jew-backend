const express = require("express");
const router = express.Router();
const miscService = require("../services/misc.service");
const { contactValidator } = require("../validators/miscValidators");
const { handleValidationErrors } = require("../middleware/validationHandler");
const catchAsync = require("../utils/catchAsync");
const { sendSuccess } = require("../utils/apiResponse");

// Controller functions
const getThemes = catchAsync(async (req, res) => {
  const themes = miscService.getThemes();
  sendSuccess(res, 200, themes);
});

const handleContactForm = catchAsync(async (req, res) => {
  const { name, email, message } = req.body;
  const result = miscService.handleContactSubmission({ name, email, message });
  sendSuccess(res, 200, null, result.message);
});

// Define routes
router.get("/themes", getThemes);
router.post(
  "/contact",
  contactValidator,
  handleValidationErrors,
  handleContactForm
);

module.exports = router;
