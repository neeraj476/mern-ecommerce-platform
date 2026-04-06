import express from "express";
import {
  getProductReviews,
  createReview,
  updateReview,
  deleteReview,
  voteHelpful,
} from "../controllers/review.controller.js";

import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// ─── Product Reviews ─────────────────────────────

// GET reviews of a product
router.get("/product/:productId", getProductReviews);

// CREATE review (login required)
router.post("/product/:productId", protect, createReview);

// ─── Single Review ───────────────────────────────

// UPDATE review
router.put("/:id", protect, updateReview);

// DELETE review
router.delete("/:id", protect, deleteReview);

// MARK helpful
router.put("/:id/helpful", protect, voteHelpful);

export default router;