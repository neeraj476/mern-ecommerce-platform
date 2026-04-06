import Review from "../models/Review.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

// ─── GET /api/reviews/product/:productId ─────────────────────────────────────
export const getProductReviews = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, sort = "newest" } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const sortOptions = {
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      highest: { rating: -1 },
      lowest: { rating: 1 },
      helpful: { "helpfulVotes.length": -1 },
    };

    const reviews = await Review.find({ product: req.params.productId })
      .populate("user", "name avatar")
      .sort(sortOptions[sort] || { createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Review.countDocuments({ product: req.params.productId });

    // Rating breakdown (1-5 star counts)
    const ratingBreakdown = await Review.aggregate([
      { $match: { product: reviews[0]?.product } },
      { $group: { _id: "$rating", count: { $sum: 1 } } },
    ]);

    res.json({
      success: true,
      reviews,
      ratingBreakdown,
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

// ─── POST /api/reviews/product/:productId ────────────────────────────────────
export const createReview = async (req, res, next) => {
  try {
    const { rating, title, comment } = req.body;
    const productId = req.params.productId;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    // Check if already reviewed
    const alreadyReviewed = await Review.findOne({
      product: productId,
      user: req.user._id,
    });
    if (alreadyReviewed) {
      return res
        .status(400)
        .json({ success: false, message: "You have already reviewed this product" });
    }

    // Check if user bought this product (verified purchase)
    const hasPurchased = await Order.findOne({
      user: req.user._id,
      "orderItems.product": productId,
      orderStatus: "delivered",
    });

    const review = await Review.create({
      product: productId,
      user: req.user._id,
      rating: Number(rating),
      title,
      comment,
      isVerifiedPurchase: !!hasPurchased,
    });

    await review.populate("user", "name avatar");
    res.status(201).json({ success: true, message: "Review added!", review });
  } catch (error) {
    next(error);
  }
};

// ─── PUT /api/reviews/:id ─────────────────────────────────────────────────────
export const updateReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ success: false, message: "Review not found" });
    }
    if (review.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    const { rating, title, comment } = req.body;
    review.rating = rating ?? review.rating;
    review.title = title ?? review.title;
    review.comment = comment ?? review.comment;
    await review.save();

    res.json({ success: true, message: "Review updated", review });
  } catch (error) {
    next(error);
  }
};

// ─── DELETE /api/reviews/:id ──────────────────────────────────────────────────
export const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ success: false, message: "Review not found" });
    }
    const isOwner = review.user.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    await review.deleteOne();
    res.json({ success: true, message: "Review deleted" });
  } catch (error) {
    next(error);
  }
};

// ─── PUT /api/reviews/:id/helpful ────────────────────────────────────────────
export const voteHelpful = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ success: false, message: "Review not found" });
    }

    const userId = req.user._id;
    const alreadyVoted = review.helpfulVotes.includes(userId);

    if (alreadyVoted) {
      review.helpfulVotes = review.helpfulVotes.filter(
        (id) => id.toString() !== userId.toString()
      );
    } else {
      review.helpfulVotes.push(userId);
    }

    await review.save();
    res.json({
      success: true,
      helpfulCount: review.helpfulVotes.length,
      voted: !alreadyVoted,
    });
  } catch (error) {
    next(error);
  }
};