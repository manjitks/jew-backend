const express = require("express");
const router = express.Router();
const searchRouter = express.Router();
const productService = require("../services/product.service");
const catchAsync = require("../utils/catchAsync");
const { sendSuccess } = require("../utils/apiResponse");
const AppError = require("../utils/AppError");

// Controller functions
const getAllProducts = catchAsync(async (req, res) => {
  const { category } = req.query;
  const products = productService.getProducts(category);
  sendSuccess(res, 200, products);
});

const getSingleProduct = catchAsync(async (req, res) => {
  const productId = parseInt(req.params.productId, 10);
  const product = productService.getProductById(productId);
  sendSuccess(res, 200, product);
});

const getRelated = catchAsync(async (req, res) => {
  const productId = parseInt(req.params.productId, 10);
  const relatedProducts = productService.getRelatedProducts(productId);
  sendSuccess(res, 200, relatedProducts);
});

const search = catchAsync(async (req, res) => {
  const { q } = req.query;
  if (!q) {
    throw new AppError('Search query "q" is required.', 400);
  }
  const results = productService.searchProducts(q);
  sendSuccess(res, 200, results);
});

// Define routes
router.get("/", getAllProducts);
router.get("/:productId", getSingleProduct);
router.get("/:productId/related", getRelated);
searchRouter.get("/", search);

module.exports = { productRouter: router, searchRouter };
