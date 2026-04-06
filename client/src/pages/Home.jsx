import React, { useState, useEffect } from "react";
// import { products } from "../data/Products"; // ✅ import demo data
import ProductCard from "../components/product/ProductCard"; // ✅ import card
import API from "../services/api"; // ✅ import API service
const Home = () => {
  const [products, setProducts] = React.useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await API.get("/products");

        console.log("API Data:", res.data.products);

        setProducts(res.data.products); // ✅ FIX HERE
      } catch (error) {
        console.error("Error fetching products: ", error);
      }
    };

    fetchProducts();
  }, []);

  console.log("products ", products); // ✅ check if data is loaded
  return (
    <div className="bg-gray-100 min-h-screen">
      {/* 🔶 HERO SECTION */}
      <div className="w-full h-[300px] bg-gradient-to-r from-orange-400 to-yellow-300 flex items-center justify-center">
        <h1 className="text-4xl font-bold text-white">
          Welcome to Drip Store 🛒
        </h1>
      </div>

      {/* 🔷 CATEGORIES */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-semibold mb-6">Shop by Category</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {["Tshirt", "Pant", "Accessories"].map((item, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg cursor-pointer transition"
            >
              <h3 className="text-lg font-medium text-center">{item}</h3>
            </div>
          ))}
        </div>
      </div>

      {/* 🟩 PRODUCT SECTION */}
      <div className="max-w-7xl mx-auto px-4 pb-10">
        <h2 className="text-2xl font-semibold mb-6">Trending Products</h2>

        {/* ✅ REAL PRODUCTS HERE */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product} // ✅ pass product data to card
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
