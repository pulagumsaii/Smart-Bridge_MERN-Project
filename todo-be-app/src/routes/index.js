import express from "express";
const router = express.Router();

// Import your individual route handlers
import userRoutes from "./userRoutes.js";
import productsRoutes from "./productsRoutes.js";
import todoRoutes from "./todoRoutes.js";

// Use the routes
router.use("/users", userRoutes);
router.use("/products", productsRoutes);
router.use("/todos", todoRoutes);

export default router;
