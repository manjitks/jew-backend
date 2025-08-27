require("dotenv").config(); // Load environment variables
const express = require("express");
const cors = require("cors");
const path = require("path");

// Routers
const { productRouter, searchRouter } = require("./routes/productRoutes");
const authRouter = require("./routes/authRoutes");
const accountRouter = require("./routes/accountRoutes");
const orderRouter = require("./routes/orderRoutes");
const miscRouter = require("./routes/miscRoutes");

// Error Handling
const AppError = require("./utils/AppError");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // To parse JSON bodies

// Serve static files (e.g., images) from the 'public' directory
app.use(express.static(path.join(__dirname, "public")));

// API Routes
app.use("/api/products", productRouter);
app.use("/api/search", searchRouter);
app.use("/api/auth", authRouter);
app.use("/api/account", accountRouter);
app.use("/api/orders", orderRouter);
app.use("/api", miscRouter); // Mounts /api/themes and /api/contact

// Handle 404 - Not Found for any unhandled routes
app.all("*", (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// Global Error Handling Middleware
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
