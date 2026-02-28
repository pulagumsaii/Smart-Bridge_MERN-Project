import express from "express";
import Product from "../models/productModel.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/get_products", authMiddleware, async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

export default router;
