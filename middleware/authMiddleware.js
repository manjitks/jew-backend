const jwt = require("jsonwebtoken");
const AppError = require("../utils/AppError");

const authMiddleware = (req, res, next) => {
  // Get token from header
  const authHeader = req.header("Authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(
      new AppError(
        "No token provided or token format is invalid, authorization denied",
        401
      )
    );
  }

  try {
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.user; // Add user from payload to the request object
    next();
  } catch (err) {
    return next(new AppError("Token is not valid or has expired.", 401));
  }
};

module.exports = authMiddleware;
