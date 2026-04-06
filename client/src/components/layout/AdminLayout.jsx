import React from "react";
import { Link, useLocation } from "react-router-dom";

const AdminLayout = ({ children }) => {
  const location = useLocation();

  const navLinks = [
    { name: "Dashboard", path: "/admin" },
    { name: "Products", path: "/admin/products" },
    { name: "Orders", path: "/admin/orders" },
    { name: "Users", path: "/admin/users" },
    { name: "Coupons", path: "/admin/coupons" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* SIDEBAR */}
      <div className="w-64 bg-gray-800 border-r shadow-sm p-6 ">
        <h1 className="text-xl font-bold mb-8 text-white tracking-wide ">
          Admin Panel
        </h1>

        <nav className="flex flex-col gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-4 py-2 rounded-lg transition font-medium ${
                location.pathname === link.path
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 ">
        {children}
      </div>
    </div>
  );
};

export default AdminLayout;