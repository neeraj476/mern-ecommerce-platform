import express from "express";
import {
  getCoupons,
  createCoupon,
  deleteCoupon,
  applyCoupon,
} from "../controllers/coupon.controller.js";

import { protect, isAdmin } from "../middleware/auth.middleware.js";

const router = express.Router();

// ─── Admin Routes ─────────────────────────
router.get("/", protect, isAdmin, getCoupons);
router.post("/", protect, isAdmin, createCoupon);
router.delete("/:id", protect, isAdmin, deleteCoupon);

// ─── User Route ───────────────────────────
router.post("/apply", protect, applyCoupon);

export default router;