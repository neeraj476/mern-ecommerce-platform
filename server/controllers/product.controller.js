import Product from "../models/Product.js";
import cloudinary from "../config/cloudinary.js";

// ─── GET /api/products ────────────────────────────────────────────────────────
// Supports: ?category=tshirts&size=M&minPrice=200&maxPrice=1000
//           &sort=price_asc&search=polo&page=1&limit=12&featured=true
export const getAllProducts = async (req, res, next) => {
  try {
    const {
      category,
      subcategory,
      size,
      color,
      minPrice,
      maxPrice,
      sort,
      search,
      page = 1,
      limit = 12,
      isFeatured,
    } = req.query;

    const filter = { isActive: true };

    if (category) filter.category = category;
    if (subcategory) filter.subcategory = subcategory;
    if (isFeatured) filter.isFeatured = isFeatured === "true";

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (size) {
      filter["variants.size"] = size;
    }

    if (color) {
      filter["variants.color"] = { $regex: color, $options: "i" };
    }

    if (search) {
      filter.$text = { $search: search };
    }

    // Sort options
    const sortOptions = {
      price_asc: { price: 1 },
      price_desc: { price: -1 },
      newest: { createdAt: -1 },
      rating: { averageRating: -1 },
      popular: { totalSold: -1 },
    };
    const sortBy = sortOptions[sort] || { createdAt: -1 };

    const skip = (Number(page) - 1) * Number(limit);
    const total = await Product.countDocuments(filter);

    const products = await Product.find(filter)
      .sort(sortBy)
      .skip(skip)
      .limit(Number(limit))
      .select("-__v");

    res.json({
      success: true,
      products,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
        limit: Number(limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/products/featured ───────────────────────────────────────────────
export const getFeaturedProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ isFeatured: true, isActive: true })
      .limit(8)
      .select("name slug images price discountPrice averageRating category");
    res.json({ success: true, products });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/products/:slug ──────────────────────────────────────────────────
export const getProductBySlug = async (req, res, next) => {
  try {
    const product = await Product.findOne({
      slug: req.params.slug,
      isActive: true,
    });
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, product });
  } catch (error) {
    next(error);
  }
};

// ─── POST /api/products  (admin) ──────────────────────────────────────────────
export const createProduct = async (req, res, next) => {
  try {
    console.log("📥 Body:", req.body);
    console.log("📸 Files:", req.files);

    let {
      name,
      description,
      category,
      subcategory,
      price,
      discountPrice,
      variants,
      tags,
      brand,
      material,
      careInstructions,
      isFeatured,
    } = req.body;

    // ✅ VALIDATION
    if (!name || !price || !category) {
      return res.status(400).json({
        success: false,
        message: "Name, price and category are required",
      });
    }

    // ✅ SAFE PARSE
    try {
      variants =
        typeof variants === "string" ? JSON.parse(variants) : variants;
    } catch {
      return res.status(400).json({
        success: false,
        message: "Invalid variants format",
      });
    }

    try {
      tags = typeof tags === "string" ? JSON.parse(tags) : tags;
    } catch {
      tags = [];
    }

    if (!Array.isArray(variants)) variants = [];
    if (!Array.isArray(tags)) tags = [];

    // 🔥 FIXED IMAGE HANDLING (IMPORTANT)
    const images =
      req.files?.map((file) => ({
        url: file.path, // ✅ Cloudinary URL
        public_id: file.filename, // ✅ Cloudinary ID
        alt: name,
      })) || [];

    console.log("🖼️ Images:", images);

    // ✅ BOOLEAN FIX
    const featured =
      isFeatured === "true" || isFeatured === true || isFeatured === "on";

    // ✅ CREATE PRODUCT
    const product = new Product({
      name,
      description,
      category,
      subcategory,
      price: Number(price),
      discountPrice: Number(discountPrice) || 0,
      variants,
      tags,
      brand,
      material,
      careInstructions,
      isFeatured: featured,
      images,
    });
    await product.save();

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    console.error("🔥 ERROR:", error);
    next(error);
  }
};

// ─── PUT /api/products/:id  (admin) ──────────────────────────────────────────
export const updateProduct = async (req, res, next) => {
  try {
    const updateData = { ...req.body };

    if (req.files?.length > 0) {
      updateData.images = req.files.map((file) => ({
        url: file.path,
        public_id: file.filename,
      }));
    }

    if (updateData.variants && typeof updateData.variants === "string") {
      updateData.variants = JSON.parse(updateData.variants);
    }

    const product = await Product.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    res.json({ success: true, message: "Product updated!", product });
  } catch (error) {
    next(error);
  }
};

// ─── DELETE /api/products/:id  (admin) ───────────────────────────────────────
export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    // Delete images from Cloudinary
    for (const img of product.images) {
      if (img.public_id) {
        await cloudinary.uploader.destroy(img.public_id);
      }
    }

    await product.deleteOne();
    res.json({ success: true, message: "Product deleted" });
  } catch (error) {
    next(error);
  }
};
