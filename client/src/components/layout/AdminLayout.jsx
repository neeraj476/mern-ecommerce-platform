import React from "react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { name: "Dashboard", path: "/admin",          icon: "▦" },
  { name: "Products",  path: "/admin/products", icon: "◈" },
  { name: "Orders",    path: "/admin/orders",   icon: "◎" },
  { name: "Users",     path: "/admin/users",    icon: "◉" },
  { name: "Coupons",   path: "/admin/coupons",  icon: "◇" },
];

const css = `
  .admin-shell {
    --bg:       #0f1117;
    --surface:  #1a1d27;
    --inset:    #232736;
    --border:   #2e3347;
    --text:     #e8eaf0;
    --muted:    #7b8099;
    --faded:    #4a4f66;
    --accent-a: #c026d3;
    --accent-b: #e879f9;

    display: flex;
    min-height: 100vh;
    background: var(--bg);
    font-family: 'Inter', sans-serif;
    color: var(--text);
  }

  /* ── Sidebar ── */
  .admin-sidebar {
    width: 230px;
    flex-shrink: 0;
    background: var(--surface);
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    padding: 1.75rem 1.25rem;
    gap: 0;
  }

  .admin-logo {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin-bottom: 2.25rem;
    padding-left: 0.25rem;
  }

  .admin-logo-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--accent-a), var(--accent-b));
    box-shadow: 0 0 8px var(--accent-a);
    flex-shrink: 0;
  }

  .admin-logo-text {
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.07em;
    text-transform: uppercase;
    color: var(--muted);
  }

  /* ── Nav section label ── */
  .nav-section-label {
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0.07em;
    text-transform: uppercase;
    color: var(--faded);
    padding: 0 0.6rem;
    margin-bottom: 0.5rem;
  }

  /* ── Nav links ── */
  .admin-nav {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    flex: 1;
  }

  .nav-link {
    display: flex;
    align-items: center;
    gap: 0.7rem;
    padding: 0.6rem 0.75rem;
    border-radius: 9px;
    border: 1px solid transparent;
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--muted);
    text-decoration: none;
    transition: all 0.18s ease;
    position: relative;
  }

  .nav-link:hover {
    background: var(--inset);
    color: var(--text);
    border-color: var(--border);
  }

  .nav-link.active {
    background: linear-gradient(135deg, var(--accent-a)22, var(--accent-b)11);
    border-color: var(--accent-a)55;
    color: var(--accent-b);
    font-weight: 600;
  }

  .nav-link.active::before {
    content: '';
    position: absolute;
    left: -1.25rem;
    top: 50%;
    transform: translateY(-50%);
    width: 3px;
    height: 60%;
    border-radius: 0 3px 3px 0;
    background: linear-gradient(180deg, var(--accent-a), var(--accent-b));
  }

  .nav-icon {
    font-size: 0.9rem;
    opacity: 0.7;
    flex-shrink: 0;
  }

  .nav-link.active .nav-icon {
    opacity: 1;
  }

  /* ── Sidebar footer ── */
  .sidebar-footer {
    margin-top: auto;
    padding-top: 1.25rem;
    border-top: 1px solid var(--border);
  }

  .sidebar-footer-text {
    font-size: 0.7rem;
    color: var(--faded);
    letter-spacing: 0.04em;
    padding-left: 0.25rem;
  }

  /* ── Main content ── */
  .admin-main {
    flex: 1;
    background: var(--bg);
    overflow-y: auto;
  }
`;

const AdminLayout = ({ children }) => {
  const location = useLocation();

  return (
    <>
      <style>{css}</style>
      <div className="admin-shell">

        {/* SIDEBAR */}
        <aside className="admin-sidebar">

          <div className="admin-logo">
            <span className="admin-logo-dot" />
            <span className="admin-logo-text">Admin Panel</span>
          </div>

          <p className="nav-section-label">Navigation</p>

          <nav className="admin-nav">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link ${location.pathname === link.path ? "active" : ""}`}
              >
                <span className="nav-icon">{link.icon}</span>
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="sidebar-footer">
            <p className="sidebar-footer-text">v1.0 · Admin</p>
          </div>

        </aside>

        {/* MAIN CONTENT */}
        <main className="admin-main">
          {children}
        </main>

      </div>
    </>
  );
};

export default AdminLayout;