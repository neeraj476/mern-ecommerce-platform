  import express from "express";
  import {
    createOrder,
    getMyOrders,
    getOrderById,
    cancelOrder,
    getAllOrders,
    updateOrderStatus,
  } from "../controllers/order.controller.js";

  import { protect, isAdmin } from "../middleware/auth.middleware.js";

  const router = express.Router();

  // ─── User Routes ─────────────────────────────

  // Create order
  router.post("/", protect, createOrder);

  // Get logged-in user's orders
  router.get("/my-orders", protect, getMyOrders);

  // Get single order
  router.get("/:id", protect, getOrderById);

  // Cancel order
  router.put("/:id/cancel", protect, cancelOrder);

  // ─── Admin Routes ───────────────────────────

  // Get all orders
  router.get("/", protect, isAdmin, getAllOrders);

  // Update order status
  router.put("/:id/status", protect, isAdmin, updateOrderStatus);

  export default router;
