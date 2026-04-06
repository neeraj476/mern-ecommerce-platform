import express from "express";
import connectDB from "./config/db.js";
import cookieParser from "cookie-parser";
import cors from "cors";
const app = express();
app.use(express.json());
app.use(cookieParser());
// const allowedOrigins = [
//   "http://localhost:5173",
//   "https://drip-store.vercel.app",
// ];
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
// connect database
connectDB();

// ─── Routes ───────────────────────────────────────

import couponRoutes from "./routes/coupon.routes.js";
import productRoutes from "./routes/product.routes.js";
import authRoutes from "./routes/auth.routes.js";
import cartRoutes from "./routes/cart.routes.js";
import reviewRoutes from "./routes/review.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import orderRoutes from "./routes/order.routes.js";
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/coupons", couponRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/orders", orderRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to Drip Store API");
});

// Add at the BOTTOM of index.js, before app.listen
app.use((err, req, res, next) => {
  console.error("🔥 GLOBAL ERROR:", err.message);
  console.error(err.stack);
  res.status(500).json({ message: err.message });
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
