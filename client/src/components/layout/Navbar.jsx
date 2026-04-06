import { Link } from "react-router-dom";
import { useCartStore } from "../../store/useCartStore";
import { useAuthStore } from "../../store/useAuthStore";

const Navbar = () => {
  const { cart } = useCartStore();
  const { user, logout } = useAuthStore();

  const isAdmin = user?.role === "admin";
  const isLoggedIn = !!user;

  return (
    <nav className="flex justify-between p-4 shadow bg-red-500 text-white">
      <Link to="/">DripStore</Link>

      <div className="flex gap-4 items-center">
        {/* 🔥 Admin Links */}
        {isAdmin && (
          <Link to="/admin" className="hover:text-gray-300">
            Admin Dashboard
          </Link>
        )}

        {/* 🔥 User Links */}
        {!isAdmin && isLoggedIn && (
          <>
            <Link to="/cart">Cart ({cart.length})</Link>
            <Link to="/orders">Orders</Link>
          </>
        )}

        {/* 🔥 Auth Section */}
        {isLoggedIn ? (
          <div className="flex items-center gap-3">
            <p>Hello, {user.name}</p>

            <button
              onClick={logout}
              className="bg-white text-red-500 px-3 py-1 rounded hover:bg-gray-200 transition"
            >
              Logout
            </button>
          </div>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
