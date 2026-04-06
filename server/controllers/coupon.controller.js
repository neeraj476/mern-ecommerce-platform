import Coupon from "../models/Coupon.js";

// ─── GET ALL COUPONS (Admin) ─────────────────────────
export const getCoupons = async (req, res, next) => {
  try {
    const coupons = await Coupon.find().sort({ createdAt: -1 });
    res.json({ success: true, coupons });
  } catch (error) {
    next(error);
  }
};

// ─── CREATE COUPON (Admin) ───────────────────────────
export const createCoupon = async (req, res, next) => {
  try {
    const coupon = await Coupon.create(req.body);
    res.status(201).json({
      success: true,
      message: "Coupon created",
      coupon,
    });
  } catch (error) {
    next(error);
  }
};

// ─── DELETE COUPON (Admin) ───────────────────────────
export const deleteCoupon = async (req, res, next) => {
  try {
    const coupon = await Coupon.findByIdAndDelete(req.params.id);

    if (!coupon) {
      return res
        .status(404)
        .json({ success: false, message: "Coupon not found" });
    }

    res.json({ success: true, message: "Coupon deleted" });
  } catch (error) {
    next(error);
  }
};

// ─── APPLY COUPON (User) ─────────────────────────────
export const applyCoupon = async (req, res, next) => {
  try {
    const { code, cartTotal } = req.body;

    const coupon = await Coupon.findOne({ code: code.toUpperCase() });

    if (!coupon) {
      return res
        .status(404)
        .json({ success: false, message: "Invalid coupon" });
    }

    // Check validity
    if (!coupon.isValid) {
      return res
        .status(400)
        .json({ success: false, message: "Coupon expired or inactive" });
    }

    if (cartTotal < coupon.minOrderAmount) {
      return res.status(400).json({
        success: false,
        message: `Minimum order amount is ${coupon.minOrderAmount}`,
      });
    }

    let discount = 0;

    if (coupon.discountType === "percentage") {
      discount = (cartTotal * coupon.discountValue) / 100;

      if (coupon.maxDiscountAmount) {
        discount = Math.min(discount, coupon.maxDiscountAmount);
      }
    } else {
      discount = coupon.discountValue;
    }

    const finalAmount = cartTotal - discount;

    res.json({
      success: true,
      discount,
      finalAmount,
      coupon,
    });
  } catch (error) {
    next(error);
  }
};
