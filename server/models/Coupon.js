import mongoose from "mongoose";

const couponSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: [true, "Coupon code is required"],
      unique: true,
      uppercase: true,
      trim: true,
    },
    discountType: {
      type: String,
      enum: ["percentage", "flat"],
      required: true,
    },
    discountValue: {
      type: Number,
      required: true,
      min: [0, "Discount value must be positive"],
    },
    minOrderAmount: { type: Number, default: 0 },
    maxDiscountAmount: { type: Number }, // cap for percentage discounts
    expiresAt: { type: Date, required: true },
    usageLimit: { type: Number, default: null }, // null = unlimited
    usedCount: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    applicableCategories: [
      {
        type: String,
        enum: ["tshirts", "pants", "accessories"],
      },
    ], // empty = applies to all
  },
  { timestamps: true }
);

// Virtual: is the coupon still valid?
couponSchema.virtual("isValid").get(function () {
  const now = new Date();
  const notExpired = this.expiresAt > now;
  const notExhausted =
    this.usageLimit === null || this.usedCount < this.usageLimit;
  return this.isActive && notExpired && notExhausted;
});

const Coupon = mongoose.model("Coupon", couponSchema);
export default Coupon;