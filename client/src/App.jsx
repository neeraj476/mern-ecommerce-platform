// // import React from "react";
// // import { BrowserRouter, Routes, Route } from "react-router-dom";

// // import Home from "../pages/Home";
// // import Order from "../pages/Order";
// // import ProductDetail from "../pages/ProductDetail";
// // import Shop from "../pages/Shop";
// // import Wishlist from "../pages/Wishlist";
// // import Cart from "../pages/Cart";
// // import Checkout from "../pages/Checkout";

// // import Login from "../pages/Auth/Login";
// // import Register from "../pages/Auth/Register";

// // import Dashboard from "../pages/admin/Dashboard";
// // import AdminProduct from "../pages/admin/Product";
// // import AdminOrder from "../pages/admin/Order";
// // import Users from "../pages/admin/Users";

// // export const App = () => {
// //   return (
// //     <BrowserRouter>
// //       <Routes>
// //         {/* User Routes */}
// //         <Route path="/" element={<Home />} />
// //         <Route path="/order" element={<Order />} />
// //         <Route path="/product/:id" element={<ProductDetail />} />
// //         <Route path="/shop" element={<Shop />} />
// //         <Route path="/wishlist" element={<Wishlist />} />
// //         <Route path="/cart" element={<Cart />} />
// //         <Route path="/checkout" element={<Checkout />} />

// //         {/* Auth Routes */}
// //         <Route path="/login" element={<Login />} />
// //         <Route path="/register" element={<Register />} />

// //         {/* Admin Routes */}
// //         <Route path="/admin/dashboard" element={<Dashboard />} />
// //         <Route path="/admin/products" element={<AdminProduct />} />
// //         <Route path="/admin/orders" element={<AdminOrder />} />
// //         <Route path="/admin/users" element={<Users />} />
// //       </Routes>
// //     </BrowserRouter>
// //   );
// // };

// // export default App;

import React, { useEffect } from "react";
// Pages
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Order from "./pages/Order";
import Checkout from "./pages/Checkout";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import ReviewSection from "./pages/ReviewSection";
import { useAuthStore } from "./store/useAuthStore";
import { useCartStore } from "./store/useCartStore";

// Admin Pages
import Dashboard from "./pages/admin/Dashboard";
import Product from "./pages/admin/Product";
import OrderAdmin from "./pages/admin/Order";
import Users from "./pages/admin/Users";
import Coupons from "./pages/admin/Coupons";
import AdminRoute from "./components/admin/AdminRoute";


import { BrowserRouter, Routes, Route } from "react-router-dom";
// Layout

import Navbar from "./components/layout/Navbar";

function App() {
  const { fetchCart } = useCartStore();
  const checkAuth = useAuthStore((state) => state.checkAuth);
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    checkAuth(); // 🔥 restores user after refresh
  }, []);
  useEffect(() => {
    if (user) {
      fetchCart();
    }
  }, [user]);
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:slug" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<Order />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/review" element={<ReviewSection />} />

        // Admin Routes
        <Route path="/admin" element={<AdminRoute><Dashboard /></AdminRoute>} />
        <Route path="/admin/products" element={<AdminRoute><Product /></AdminRoute>} />
        <Route path="/admin/orders" element={<AdminRoute><OrderAdmin /></AdminRoute>} />
        <Route path="/admin/users" element={<AdminRoute><Users /></AdminRoute>} />
          <Route path="/admin/coupons" element={<Coupons />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
