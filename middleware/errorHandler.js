const { sendError } = require("../utils/apiResponse");

const errorHandler = (err, req, res, next) => {
  // Log the error for debugging purposes
  console.error(err.stack);

  const statusCode = err.statusCode || 500;
  const message = err.isOperational ? err.message : "Internal Server Error";

  sendError(res, statusCode, message);
};

module.exports = errorHandler;
