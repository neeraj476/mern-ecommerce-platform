import Stripe from "stripe";
import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import Coupon from "../models/Coupon.js";
import dotenv from "dotenv";
dotenv.config();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// ─── POST /api/orders ─────────────────────────────────────────────────────────
export const createOrder = async (req, res, next) => {
  try {
    const { shippingAddress, paymentMethod = "stripe", couponCode } = req.body;

    // Fetch cart with populated products
    const cart = await Cart.findOne({ user: req.user._id }).populate(
      "items.product",
    );
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ success: false, message: "Cart is empty" });
    }

    // Build order items and validate stock
    let itemsPrice = 0;
    const orderItems = [];

    for (const item of cart.items) {
      const product = item.product;
      if (!product || !product.isActive) {
        return res.status(400).json({
          success: false,
          message: `Product "${product?.name}" is no longer available`,
        });
      }

      const variant = product.variants.find(
        (v) =>
          v.size === item.size &&
          v.color.toLowerCase() === item.color.toLowerCase(),
      );

      if (!variant || variant.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for "${product.name}" (${item.size}, ${item.color})`,
        });
      }

      const price =
        product.discountPrice > 0 ? product.discountPrice : product.price;
      itemsPrice += price * item.quantity;

      orderItems.push({
        product: product._id,
        name: product.name,
        image: product.images[0]?.url || "",
        price,
        quantity: item.quantity,
        size: item.size,
        color: item.color,
      });
    }

    // Shipping: free above ₹999
    const shippingPrice = itemsPrice >= 999 ? 0 : 99;

    // Apply coupon if provided
    let discountAmount = 0;
    let appliedCoupon = null;
    if (couponCode) {
      const coupon = await Coupon.findOne({ code: couponCode.toUpperCase() });
      if (!coupon || !coupon.isValid) {
        return res
          .status(400)
          .json({ success: false, message: "Invalid or expired coupon" });
      }
      if (itemsPrice < coupon.minOrderAmount) {
        return res.status(400).json({
          success: false,
          message: `Minimum order amount for this coupon is ₹${coupon.minOrderAmount}`,
        });
      }
      if (coupon.discountType === "percentage") {
        discountAmount = (itemsPrice * coupon.discountValue) / 100;
        if (coupon.maxDiscountAmount) {
          discountAmount = Math.min(discountAmount, coupon.maxDiscountAmount);
        }
      } else {
        discountAmount = coupon.discountValue;
      }
      appliedCoupon = coupon;
    }

    const totalPrice = Math.max(0, itemsPrice + shippingPrice - discountAmount);

    // Create the order
    const order = await Order.create({
      user: req.user._id,
      orderItems,
      shippingAddress,
      itemsPrice,
      shippingPrice,
      discountAmount,
      totalPrice,
      couponCode: appliedCoupon?.code,
      paymentMethod,
    });
    console.log(order);
    // If paying with Stripe, create a PaymentIntent
    let clientSecret = null;
    if (paymentMethod === "stripe") {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(totalPrice * 100), // paise
        currency: "inr",
        metadata: {
          orderId: order._id.toString(),
          userId: req.user._id.toString(),
        },
      });
      order.stripePaymentIntentId = paymentIntent.id;
      await order.save();
      clientSecret = paymentIntent.client_secret;
    }
    console.log("clientSecret", clientSecret);

    // Deduct stock from product variants
    for (const item of cart.items) {
      await Product.findOneAndUpdate(
        {
          _id: item.product._id,
          "variants.size": item.size,
          "variants.color": { $regex: new RegExp(`^${item.color}$`, "i") },
        },
        {
          $inc: {
            "variants.$.stock": -item.quantity,
            totalSold: item.quantity,
          },
        },
      );
    }

    // Increment coupon usage
    if (appliedCoupon) {
      appliedCoupon.usedCount += 1;
      await appliedCoupon.save();
    }

    // Clear cart after order placed
    await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });

    res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      order,
      clientSecret, // Stripe uses this on the frontend
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/orders/my-orders ────────────────────────────────────────────────
export const getMyOrders = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const [orders, total] = await Promise.all([
      Order.find({ user: req.user._id })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .select("-__v"),
      Order.countDocuments({ user: req.user._id }),
    ]);

    res.json({
      success: true,
      orders,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/orders/:id ──────────────────────────────────────────────────────
export const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate(
      "user",
      "name email",
    );
    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }
    // Only the owner or an admin can view
    if (
      order.user._id.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }
    res.json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

// ─── PUT /api/orders/:id/cancel ───────────────────────────────────────────────
export const cancelOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }
    if (!["placed", "confirmed"].includes(order.orderStatus)) {
      return res.status(400).json({
        success: false,
        message: "Order cannot be cancelled at this stage",
      });
    }

    order.orderStatus = "cancelled";
    order.cancelledAt = new Date();
    order.cancelReason = req.body.reason || "Cancelled by user";
    await order.save();

    // Restore stock
    for (const item of order.orderItems) {
      await Product.findOneAndUpdate(
        {
          _id: item.product,
          "variants.size": item.size,
          "variants.color": { $regex: new RegExp(`^${item.color}$`, "i") },
        },
        {
          $inc: {
            "variants.$.stock": item.quantity,
            totalSold: -item.quantity,
          },
        },
      );
    }

    res.json({ success: true, message: "Order cancelled", order });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/orders (admin) ──────────────────────────────────────────────────
export const getAllOrders = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = status ? { orderStatus: status } : {};
    const skip = (Number(page) - 1) * Number(limit);

    const [orders, total] = await Promise.all([
      Order.find(filter)
        .populate("user", "name email")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      Order.countDocuments(filter),
    ]);

    res.json({
      success: true,
      orders,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

// ─── PUT /api/orders/:id/status (admin) ──────────────────────────────────────
export const updateOrderStatus = async (req, res, next) => {
  try {
    const { status, trackingNumber, note } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    order.orderStatus = status;
    if (trackingNumber) order.trackingNumber = trackingNumber;
    if (status === "delivered") {
      order.deliveredAt = new Date();
      order.paymentStatus = "paid";
    }
    if (note) {
      order.statusHistory.push({ status, note, updatedAt: new Date() });
    }

    await order.save();
    res.json({ success: true, message: "Order status updated", order });
  } catch (error) {
    next(error);
  }
};
