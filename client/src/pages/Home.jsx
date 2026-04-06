import React, { useState, useEffect } from "react";
import ProductCard from "../components/product/ProductCard";
import API from "../services/api";

/* ─────────────────────────────────────────
   Dark theme styles — same palette as
   ReviewSection & Product admin pages
───────────────────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

  .home * { box-sizing: border-box; font-family: 'Inter', sans-serif; }

  .home {
    background: #0f1117;
    min-height: 100vh;
    color: #e8eaf0;
  }

  /* ── HERO ── */
  .home-hero {
    position: relative;
    width: 100%;
    padding: 90px 24px 80px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    overflow: hidden;
  }

  /* mesh background */
  .home-hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 70% 60% at 20% 50%, rgba(192,38,211,0.22) 0%, transparent 70%),
      radial-gradient(ellipse 60% 70% at 80% 40%, rgba(124,58,237,0.18) 0%, transparent 70%),
      radial-gradient(ellipse 50% 50% at 50% 100%, rgba(232,121,249,0.10) 0%, transparent 60%);
    z-index: 0;
  }

  /* grid texture */
  .home-hero::after {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(46,51,71,0.4) 1px, transparent 1px),
      linear-gradient(90deg, rgba(46,51,71,0.4) 1px, transparent 1px);
    background-size: 40px 40px;
    z-index: 0;
  }

  .home-hero-content { position: relative; z-index: 1; }

  .home-hero-tag {
    display: inline-block;
    background: rgba(192,38,211,0.15);
    border: 1px solid rgba(192,38,211,0.35);
    border-radius: 99px;
    color: #e879f9;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 5px 16px;
    margin-bottom: 20px;
  }

  .home-hero h1 {
    font-size: clamp(32px, 5vw, 56px);
    font-weight: 800;
    line-height: 1.1;
    letter-spacing: -1.5px;
    color: #e8eaf0;
    margin: 0 0 16px;
  }

  .home-hero h1 span {
    background: linear-gradient(135deg, #c026d3, #e879f9);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .home-hero p {
    font-size: 16px;
    color: #7b8099;
    max-width: 420px;
    margin: 0 auto 32px;
    line-height: 1.7;
  }

  .home-hero-cta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 13px 32px;
    background: linear-gradient(135deg, #c026d3, #e879f9);
    border: none;
    border-radius: 10px;
    color: #fff;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    text-decoration: none;
    transition: opacity 0.2s, transform 0.15s;
  }
  .home-hero-cta:hover { opacity: 0.88; transform: translateY(-2px); }

  /* ── SECTION WRAPPER ── */
  .home-section {
    max-width: 1200px;
    margin: 0 auto;
    padding: 56px 24px;
  }

  .home-section-header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    margin-bottom: 28px;
  }

  .home-section-title {
    font-size: 22px;
    font-weight: 700;
    color: #e8eaf0;
    letter-spacing: -0.3px;
  }

  .home-section-sub {
    font-size: 13px;
    color: #7b8099;
  }

  /* divider between sections */
  .home-divider {
    border: none;
    border-top: 1px solid #2e3347;
    margin: 0 24px;
  }

  /* ── CATEGORIES ── */
  .home-cat-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
  }
  @media (max-width: 640px) { .home-cat-grid { grid-template-columns: 1fr 1fr; } }

  .home-cat-card {
    background: #1a1d27;
    border: 1px solid #2e3347;
    border-radius: 14px;
    padding: 28px 20px;
    cursor: pointer;
    transition: border-color 0.2s, transform 0.15s, background 0.2s;
    text-align: center;
  }
  .home-cat-card:hover {
    border-color: #c026d3;
    background: rgba(192,38,211,0.06);
    transform: translateY(-3px);
  }

  .home-cat-icon { font-size: 30px; margin-bottom: 10px; }

  .home-cat-name {
    font-size: 15px;
    font-weight: 600;
    color: #e8eaf0;
  }

  .home-cat-count {
    font-size: 12px;
    color: #7b8099;
    margin-top: 4px;
  }

  /* ── PRODUCT GRID ── */
  .home-product-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }
  @media (max-width: 900px) { .home-product-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (max-width: 480px)  { .home-product-grid { grid-template-columns: 1fr 1fr; } }

  /* skeleton loader */
  .home-skeleton {
    background: #1a1d27;
    border: 1px solid #2e3347;
    border-radius: 14px;
    height: 280px;
    overflow: hidden;
    position: relative;
  }
  .home-skeleton::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent 0%, rgba(46,51,71,0.6) 50%, transparent 100%);
    animation: shimmer 1.4s infinite;
  }
  @keyframes shimmer {
    0%   { transform: translateX(-100%); }
    100% { transform: translateX(100%);  }
  }

  /* empty state */
  .home-empty {
    grid-column: 1 / -1;
    text-align: center;
    color: #4a4f66;
    font-size: 15px;
    padding: 60px 0;
  }

  /* ── BANNER ── */
  .home-banner {
    margin: 0 24px;
    background: #1a1d27;
    border: 1px solid #2e3347;
    border-radius: 16px;
    padding: 36px 40px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    position: relative;
    overflow: hidden;
  }
  .home-banner::before {
    content: '';
    position: absolute;
    right: -60px; top: -60px;
    width: 240px; height: 240px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(192,38,211,0.15), transparent 70%);
  }
  .home-banner-text h3 { font-size: 20px; font-weight: 700; color: #e8eaf0; margin-bottom: 6px; }
  .home-banner-text p  { font-size: 14px; color: #7b8099; }
  .home-banner-btn {
    flex-shrink: 0;
    padding: 11px 26px;
    background: linear-gradient(135deg, #c026d3, #e879f9);
    border: none; border-radius: 9px;
    color: #fff; font-size: 14px; font-weight: 600;
    cursor: pointer; white-space: nowrap;
    transition: opacity 0.2s, transform 0.15s;
    position: relative; z-index: 1;
  }
  .home-banner-btn:hover { opacity: 0.88; transform: translateY(-1px); }

  @media (max-width: 600px) {
    .home-banner { flex-direction: column; text-align: center; }
  }
`;

const CATEGORIES = [
  { icon: "👕", name: "T-Shirts",    count: "120+ styles" },
  { icon: "👖", name: "Pants",       count: "80+ styles"  },
  { icon: "💍", name: "Accessories", count: "200+ items"  },
];

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await API.get("/products");
        setProducts(res.data.products || []);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <>
      <style>{css}</style>

      <div className="home">

        {/* ── HERO ── */}
        <div className="home-hero">
          <div className="home-hero-content">
            <span className="home-hero-tag">✦ New Collection 2025</span>
            <h1>
              Wear What <span>Defines</span> You
            </h1>
            <p>
              Curated streetwear, premium basics, and statement pieces — all in one place.
            </p>
            <a href="/products" className="home-hero-cta">
              Shop Now →
            </a>
          </div>
        </div>

        {/* ── CATEGORIES ── */}
        <div className="home-section" style={{ paddingBottom: 40 }}>
          <div className="home-section-header">
            <span className="home-section-title">Shop by Category</span>
            <span className="home-section-sub">All collections</span>
          </div>

          <div className="home-cat-grid">
            {CATEGORIES.map((cat) => (
              <div key={cat.name} className="home-cat-card">
                <div className="home-cat-icon">{cat.icon}</div>
                <div className="home-cat-name">{cat.name}</div>
                <div className="home-cat-count">{cat.count}</div>
              </div>
            ))}
          </div>
        </div>

        <hr className="home-divider" />

        {/* ── PROMO BANNER ── */}
        <div style={{ padding: "40px 0" }}>
          <div className="home-banner">
            <div className="home-banner-text">
              <h3>✦ Free Shipping on orders above ₹999</h3>
              <p>Use code <strong style={{ color: "#e879f9" }}>DRIP50</strong> for 50% off your first order.</p>
            </div>
            <button className="home-banner-btn">Claim Offer</button>
          </div>
        </div>

        <hr className="home-divider" />

        {/* ── PRODUCTS ── */}
        <div className="home-section">
          <div className="home-section-header">
            <span className="home-section-title">Trending Products</span>
            <span className="home-section-sub">
              {!loading && `${products.length} items`}
            </span>
          </div>

          <div className="home-product-grid">
            {loading ? (
              /* skeleton placeholders */
              [...Array(8)].map((_, i) => (
                <div key={i} className="home-skeleton" />
              ))
            ) : products.length === 0 ? (
              <div className="home-empty">No products found.</div>
            ) : (
              products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))
            )}
          </div>
        </div>

      </div>
    </>
  );
};

export default Home;