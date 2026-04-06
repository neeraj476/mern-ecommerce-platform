/**
 * Seeder — run with:  npm run seed
 * Clears existing products and users, then inserts sample data.
 */
import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";
import User from "./models/User.js";

dotenv.config();

const sampleProducts = [
  {
    name: "Pastel Lavender Oversized Tee",
    description:
      "Ultra-soft 100% cotton oversized tee in a dreamy lavender hue. Perfect for that effortless Gen-Z aesthetic. Drop-shoulder fit, ribbed crew neck.",
    category: "tshirts",
    subcategory: "oversized",
    price: 699,
    discountPrice: 499,
    brand: "Drip Store",
    material: "100% Cotton",
    tags: ["pastel", "oversized", "lavender", "trending"],
    isFeatured: true,
    images: [
      {
        url: "https://images.unsplash.com/photo-1527719327859-c6ce80353573?w=800",
        public_id: "sample_tee_1",
        alt: "Lavender oversized tee",
      },
    ],
    variants: [
      { color: "Lavender", colorHex: "#C8A2C8", size: "S", stock: 15 },
      { color: "Lavender", colorHex: "#C8A2C8", size: "M", stock: 20 },
      { color: "Lavender", colorHex: "#C8A2C8", size: "L", stock: 12 },
      { color: "Lavender", colorHex: "#C8A2C8", size: "XL", stock: 8 },
      { color: "Mint", colorHex: "#98D8C8", size: "S", stock: 10 },
      { color: "Mint", colorHex: "#98D8C8", size: "M", stock: 18 },
      { color: "Mint", colorHex: "#98D8C8", size: "L", stock: 10 },
    ],
  },
  {
    name: "Cloud Cargo Pants",
    slug: "cloud-cargo-pants",
    description:
      "Relaxed-fit cargo pants with soft pastel tones. Multiple pockets, adjustable waistband, tapered ankle. The off-duty look you need.",
    category: "pants",
    subcategory: "cargo",
    price: 1499,
    discountPrice: 1199,
    brand: "Drip Store",
    material: "98% Cotton, 2% Elastane",
    tags: ["cargo", "baggy", "pastel", "streetwear"],
    isFeatured: true,
    images: [
      {
        url: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800",
        public_id: "sample_pants_1",
        alt: "Cargo pants",
      },
    ],
    variants: [
      { color: "Cream", colorHex: "#FFFDD0", size: "S", stock: 8 },
      { color: "Cream", colorHex: "#FFFDD0", size: "M", stock: 14 },
      { color: "Cream", colorHex: "#FFFDD0", size: "L", stock: 10 },
      { color: "Sage", colorHex: "#B2AC88", size: "S", stock: 6 },
      { color: "Sage", colorHex: "#B2AC88", size: "M", stock: 12 },
      { color: "Sage", colorHex: "#B2AC88", size: "L", stock: 9 },
      { color: "Sage", colorHex: "#B2AC88", size: "XL", stock: 5 },
    ],
  },
  {
    name: "Y2K Mini Shoulder Bag",
    slug: "y2k-mini-shoulder-bag",
    description:
      "Tiny but mighty. This pastel shoulder bag fits your essentials and serves 100% main character energy. Adjustable chain strap.",
    category: "accessories",
    subcategory: "bags",
    price: 899,
    discountPrice: 699,
    brand: "Drip Store",
    material: "Vegan Leather",
    tags: ["y2k", "bag", "accessories", "pastel", "chain"],
    isFeatured: true,
    images: [
      {
        url: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800",
        public_id: "sample_bag_1",
        alt: "Shoulder bag",
      },
    ],
    variants: [
      { color: "Baby Pink", colorHex: "#F4C2C2", size: "Free Size", stock: 25 },
      { color: "Sky Blue", colorHex: "#87CEEB", size: "Free Size", stock: 20 },
      { color: "Lilac", colorHex: "#C8A2C8", size: "Free Size", stock: 18 },
    ],
  },
  {
    name: "Graphic Printed Crop Tee",
    slug: "graphic-printed-crop-tee",
    description:
      "Cropped fit with a retro-inspired graphic print. Ribbed hem, slightly boxy silhouette. Pairs perfectly with high-waisted bottoms.",
    category: "tshirts",
    subcategory: "crop",
    price: 599,
    discountPrice: 0,
    brand: "Drip Store",
    material: "Cotton Blend",
    tags: ["crop", "graphic", "retro", "y2k"],
    isFeatured: false,
    images: [
      {
        url: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800",
        public_id: "sample_tee_2",
        alt: "Crop tee",
      },
    ],
    variants: [
      { color: "White", colorHex: "#FFFFFF", size: "XS", stock: 12 },
      { color: "White", colorHex: "#FFFFFF", size: "S", stock: 20 },
      { color: "White", colorHex: "#FFFFFF", size: "M", stock: 15 },
      { color: "Peach", colorHex: "#FFCBA4", size: "XS", stock: 10 },
      { color: "Peach", colorHex: "#FFCBA4", size: "S", stock: 14 },
      { color: "Peach", colorHex: "#FFCBA4", size: "M", stock: 11 },
    ],
  },
  {
    name: "Pastel Bucket Hat",
    slug: "pastel-bucket-hat",
    description:
      "Structured bucket hat with a soft pastel finish. UPF 30+ sun protection. One size fits most with an internal drawstring.",
    category: "accessories",
    subcategory: "hats",
    price: 499,
    discountPrice: 399,
    brand: "Drip Store",
    material: "Cotton Canvas",
    tags: ["bucket hat", "accessories", "summer", "pastel"],
    isFeatured: false,
    images: [
      {
        url: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=800",
        public_id: "sample_hat_1",
        alt: "Bucket hat",
      },
    ],
    variants: [
      { color: "Lemon", colorHex: "#FFF44F", size: "Free Size", stock: 30 },
      {
        color: "Powder Blue",
        colorHex: "#B0E0E6",
        size: "Free Size",
        stock: 25,
      },
      { color: "Blush", colorHex: "#FF6B81", size: "Free Size", stock: 20 },
    ],
  },
];

const sampleAdmin = {
  name: "Admin",
  email: "admin@dripstore.com",
  password: "Admin@123",
  role: "admin",
};

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Clear existing data
    await Product.deleteMany();
    await User.deleteMany({ role: "admin" });
    console.log("🗑️  Cleared existing products and admin user");

    // Insert products
    await Product.insertMany(sampleProducts);
    console.log(`🌱 Seeded ${sampleProducts.length} products`);

    // Create admin user
    await User.create(sampleAdmin);
    console.log(
      `👤 Admin created: ${sampleAdmin.email} / ${sampleAdmin.password}`,
    );

    console.log("\n✨ Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed failed:", error.message);
    process.exit(1);
  }
};

seedDB();
