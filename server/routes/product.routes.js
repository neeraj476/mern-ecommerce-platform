import express from "express";
import {
  getAllProducts,
  getFeaturedProducts,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";

// middleware (you should already have these)
import { protect, isAdmin } from "../middleware/auth.middleware.js";

// multer (for image upload)
import upload from "../middleware/upload.middleware.js";

const router = express.Router();

// ─── Public Routes ───────────────────────────────

// GET all products (filters, search, pagination)
router.get("/", getAllProducts);

// GET featured products
router.get("/featured", getFeaturedProducts);

// GET single product by slug
router.get("/:slug", getProductBySlug);

// ─── Admin Routes ───────────────────────────────

// CREATE product (with images)
router.post(
  "/",
  protect,
  isAdmin,
  upload.array("images", 5), // max 5 images
  createProduct,
);

// UPDATE product
router.put("/:id", protect, isAdmin, upload.array("images", 5), updateProduct);

// DELETE product
router.delete("/:id", protect, isAdmin, deleteProduct);

export default router;
