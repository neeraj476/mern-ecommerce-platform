import { Navigate } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore";

const AdminRoute = ({ children }) => {
  const { user } = useAuthStore();

  const isLoggedIn = !!user;
  const isAdmin = user?.role === "admin";

  // ❌ Not logged in
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  // ❌ Not admin
  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  // ✅ Allowed
  return children;
};

export default AdminRoute;