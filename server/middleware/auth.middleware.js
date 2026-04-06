import jwt from "jsonwebtoken";
import User from "../models/User.js";

// ─── Protect: require valid access token ──────────────────────────────────────
export const protect = async (req, res, next) => {
  try {
    // Accept token from Authorization header OR httpOnly cookie
    let token =
      req.cookies?.accessToken ||
      (req.headers.authorization?.startsWith("Bearer ")
        ? req.headers.authorization.split(" ")[1]
        : null);

    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: "Not authenticated. Please log in." });
    }

    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
    const user = await User.findById(decoded.id);

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "User no longer exists." });
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res
        .status(401)
        .json({ success: false, message: "Token expired. Please refresh." });
    }
    return res.status(401).json({ success: false, message: "Invalid token." });
  }
};

// ─── Admin: require admin role ────────────────────────────────────────────────
export const isAdmin = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return res
      .status(403)
      .json({ success: false, message: "Access denied. Admins only." });
  }
  next();
};

// ─── Optional auth: attach user if token exists, but don't block ──────────────
export const optionalAuth = async (req, res, next) => {
  try {
    const token =
      req.cookies?.accessToken ||
      (req.headers.authorization?.startsWith("Bearer ")
        ? req.headers.authorization.split(" ")[1]
        : null);

    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
      req.user = await User.findById(decoded.id);
    }
  } catch (_) {
    // silently ignore - user just won't be attached
  }
  next();
};
