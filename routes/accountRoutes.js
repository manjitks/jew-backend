const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const accountService = require("../services/account.service");
const { addressValidator } = require("../validators/accountValidators");
const { handleValidationErrors } = require("../middleware/validationHandler");
const catchAsync = require("../utils/catchAsync");
const { sendSuccess } = require("../utils/apiResponse");

// All routes in this file are protected and require authentication
router.use(authMiddleware);

// Controller functions
const getAddresses = catchAsync(async (req, res) => {
  const addresses = accountService.getAddressesByUserId(req.user.id);
  sendSuccess(res, 200, addresses);
});

const createAddress = catchAsync(async (req, res) => {
  const newAddress = accountService.addAddress(req.user.id, req.body);
  sendSuccess(res, 201, newAddress, "Address created successfully.");
});

const updateAddressById = catchAsync(async (req, res) => {
  const addressId = parseInt(req.params.addressId, 10);
  const updatedAddress = accountService.updateAddress(
    req.user.id,
    addressId,
    req.body
  );
  sendSuccess(res, 200, updatedAddress, "Address updated successfully.");
});

const deleteAddressById = catchAsync(async (req, res) => {
  const addressId = parseInt(req.params.addressId, 10);
  accountService.deleteAddress(req.user.id, addressId);
  sendSuccess(res, 200, null, "Address deleted successfully.");
});

// Define routes
router
  .route("/addresses")
  .get(getAddresses)
  .post(addressValidator, handleValidationErrors, createAddress);

router
  .route("/addresses/:addressId")
  .put(addressValidator, handleValidationErrors, updateAddressById)
  .delete(deleteAddressById);

module.exports = router;
