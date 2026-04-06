import { Link, useLocation } from "react-router-dom";
import { useCartStore } from "../../store/useCartStore";
import { useAuthStore } from "../../store/useAuthStore";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

  .nav * { box-sizing: border-box; font-family: 'Inter', sans-serif; }

  .nav {
    position: sticky;
    top: 0;
    z-index: 100;
    background: rgba(15, 17, 23, 0.85);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border-bottom: 1px solid #2e3347;
    padding: 0 28px;
    height: 62px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  /* ── logo ── */
  .nav-logo {
    font-size: 20px;
    font-weight: 800;
    letter-spacing: -0.5px;
    text-decoration: none;
    background: linear-gradient(135deg, #c026d3, #e879f9);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* ── right side ── */
  .nav-right {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  /* generic nav link */
  .nav-link {
    font-size: 14px;
    font-weight: 500;
    color: #7b8099;
    text-decoration: none;
    padding: 6px 12px;
    border-radius: 8px;
    transition: color 0.18s, background 0.18s;
    white-space: nowrap;
  }
  .nav-link:hover  { color: #e8eaf0; background: #1a1d27; }
  .nav-link.active { color: #e879f9; background: rgba(192,38,211,0.1); }

  /* cart link */
  .nav-cart {
    position: relative;
    font-size: 14px;
    font-weight: 500;
    color: #7b8099;
    text-decoration: none;
    padding: 6px 12px;
    border-radius: 8px;
    transition: color 0.18s, background 0.18s;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .nav-cart:hover { color: #e8eaf0; background: #1a1d27; }

  .nav-cart-badge {
    background: linear-gradient(135deg, #c026d3, #e879f9);
    color: #fff;
    font-size: 10px;
    font-weight: 700;
    min-width: 18px;
    height: 18px;
    border-radius: 99px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 5px;
    line-height: 1;
  }

  /* divider */
  .nav-sep {
    width: 1px;
    height: 20px;
    background: #2e3347;
    margin: 0 4px;
    flex-shrink: 0;
  }

  /* greeting */
  .nav-greeting {
    font-size: 13px;
    color: #7b8099;
    padding: 0 4px;
    white-space: nowrap;
  }
  .nav-greeting strong { color: #e8eaf0; font-weight: 600; }

  /* avatar circle */
  .nav-avatar {
    width: 32px; height: 32px;
    border-radius: 50%;
    background: linear-gradient(135deg, #7c3aed, #c026d3);
    display: flex; align-items: center; justify-content: center;
    font-size: 12px; font-weight: 700; color: #fff;
    flex-shrink: 0;
  }

  /* logout btn */
  .nav-logout {
    background: #1a1d27;
    border: 1px solid #2e3347;
    border-radius: 8px;
    color: #7b8099;
    font-size: 13px;
    font-weight: 500;
    padding: 6px 14px;
    cursor: pointer;
    transition: border-color 0.18s, color 0.18s;
    white-space: nowrap;
  }
  .nav-logout:hover { border-color: #ef4444; color: #f87171; }

  /* login btn */
  .nav-login {
    background: linear-gradient(135deg, #c026d3, #e879f9);
    border: none;
    border-radius: 8px;
    color: #fff;
    font-size: 13px;
    font-weight: 600;
    padding: 7px 18px;
    cursor: pointer;
    text-decoration: none;
    transition: opacity 0.18s, transform 0.15s;
    display: inline-block;
  }
  .nav-login:hover { opacity: 0.88; transform: translateY(-1px); }

  /* admin badge link */
  .nav-admin {
    font-size: 12px;
    font-weight: 600;
    color: #e879f9;
    text-decoration: none;
    background: rgba(192,38,211,0.12);
    border: 1px solid rgba(192,38,211,0.3);
    border-radius: 8px;
    padding: 5px 12px;
    letter-spacing: 0.03em;
    transition: background 0.18s;
    white-space: nowrap;
  }
  .nav-admin:hover { background: rgba(192,38,211,0.22); }
`;

const initials = (name = "") =>
  name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2) || "?";

const Navbar = () => {
  const { cart }         = useCartStore();
  const { user, logout } = useAuthStore();
  const location         = useLocation();

  const isAdmin    = user?.role === "admin";
  const isLoggedIn = !!user;

  const isActive = (path) => location.pathname === path ? "active" : "";

  return (
    <>
      <style>{css}</style>

      <nav className="nav">
        {/* ── logo ── */}
        <Link to="/" className="nav-logo">DripStore</Link>

        {/* ── right ── */}
        <div className="nav-right">

          {/* admin */}
          {isAdmin && (
            <Link to="/admin" className="nav-admin">⚙ Admin</Link>
          )}

          {/* user nav links */}
          {!isAdmin && isLoggedIn && (
            <>
              <Link to="/" className={`nav-link ${isActive("/")}`}>Home</Link>

              <Link to="/cart" className="nav-cart">
                🛍 Cart
                {cart.length > 0 && (
                  <span className="nav-cart-badge">{cart.length}</span>
                )}
              </Link>

              <Link to="/orders" className={`nav-link ${isActive("/orders")}`}>
                Orders
              </Link>
            </>
          )}

          {/* not logged in — show Home */}
          {!isLoggedIn && (
            <Link to="/" className={`nav-link ${isActive("/")}`}>Home</Link>
          )}

          <div className="nav-sep" />

          {/* auth section */}
          {isLoggedIn ? (
            <>
              <div className="nav-avatar">{initials(user.name)}</div>
              <span className="nav-greeting">
                <strong>{user.name.split(" ")[0]}</strong>
              </span>
              <button className="nav-logout" onClick={logout}>Logout</button>
            </>
          ) : (
            <Link to="/login" className="nav-login">Login</Link>
          )}

        </div>
      </nav>
    </>
  );
};

export default Navbar;