import mongoose from "mongoose";

// Each variant = one combination of color + size with its own stock
const variantSchema = new mongoose.Schema({
  color: { type: String, required: true, trim: true },
  colorHex: { type: String, default: "#000000" }, // for color swatch UI
  size: {
    type: String,
    enum: ["XS", "S", "M", "L", "XL", "XXL", "Free Size"],
    required: true,
  },
  stock: { type: Number, required: true, min: 0, default: 0 },
  sku: { type: String, unique: true, sparse: true }, // optional unique code
});

const imageSchema = new mongoose.Schema({
  url: { type: String, required: true },
  public_id: { type: String, required: true }, // Cloudinary public ID
  alt: { type: String, default: "" },
});

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      maxlength: [120, "Product name too long"],
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      maxlength: [2000, "Description too long"],
    },
    category: {
      type: String,
      required: true,
      enum: ["tshirts", "pants", "accessories"],
      lowercase: true,
    },
    subcategory: {
      type: String,
      trim: true,
      // e.g. "polo", "cargo", "caps", "bags", "watches"
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },
    discountPrice: {
      type: Number,
      default: 0,
      min: 0,
    },
    images: {
      type: [imageSchema],
      validate: {
        validator: (arr) => arr.length >= 1,
        message: "At least one image is required",
      },
    },
    variants: [variantSchema],
    tags: [{ type: String, lowercase: true, trim: true }],
    brand: { type: String, trim: true, default: "Drip Store" },
    material: { type: String, trim: true },
    careInstructions: { type: String },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    averageRating: { type: Number, default: 0, min: 0, max: 5 },
    numReviews: { type: Number, default: 0 },
    totalSold: { type: Number, default: 0 },
  },
  { timestamps: true },
);

// ─── Auto-generate slug from name ────────────────────────────────────────────
productSchema.pre("save", function () {
  if (this.isModified("name")) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim();
  }
 
});

// ─── Virtual: is on sale ──────────────────────────────────────────────────────
productSchema.virtual("isOnSale").get(function () {
  return this.discountPrice > 0 && this.discountPrice < this.price;
});

// ─── Virtual: effective price ─────────────────────────────────────────────────
productSchema.virtual("effectivePrice").get(function () {
  return this.isOnSale ? this.discountPrice : this.price;
});

// ─── Indexes for search and filter ───────────────────────────────────────────
productSchema.index({ name: "text", description: "text", tags: "text" });
productSchema.index({ category: 1, isActive: 1 });
productSchema.index({ price: 1 });
productSchema.index({ averageRating: -1 });
productSchema.index({ createdAt: -1 });

const Product = mongoose.model("Product", productSchema);
export default Product;
