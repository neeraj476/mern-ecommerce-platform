import express from "express";
import {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  clearCart,
} from "../controllers/cart.controller.js";

import { protect } from "../middleware/auth.middleware.js"; // for req.user

const router = express.Router();

// GET cart
router.get("/", protect, getCart);

// ADD to cart
router.post("/", protect, addToCart);

// UPDATE item quantity
router.put("/:itemId", protect, updateCartItem);

// REMOVE single item
router.delete("/:itemId", protect, removeCartItem);

// CLEAR cart
router.delete("/", protect, clearCart);

export default router;
