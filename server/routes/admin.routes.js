import express from "express";
import {
  getDashboardStats,
  getAllUsers,
  updateUserRole,
  deleteUser,
  manageCoupons,
  createCoupon,
  deleteCoupon,
} from "../controllers/admin.controller.js";

import { protect, isAdmin } from "../middleware/auth.middleware.js";

const router = express.Router();

// ─── Dashboard ─────────────────────────────
router.get("/stats", protect, isAdmin, getDashboardStats);

// ─── Users ────────────────────────────────
router.get("/users", protect, isAdmin, getAllUsers);
router.put("/users/:id/role", protect, isAdmin, updateUserRole);
router.delete("/users/:id", protect, isAdmin, deleteUser);

// ─── Coupons ──────────────────────────────
router.get("/coupons", protect, isAdmin, manageCoupons);
router.post("/coupons", protect, isAdmin, createCoupon);
router.delete("/coupons/:id", protect, isAdmin, deleteCoupon);

export default router;
