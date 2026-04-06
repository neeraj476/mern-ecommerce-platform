import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import { useCartStore } from "../store/useCartStore";
import { useAuthStore } from "../store/useAuthStore";
import ReviewSection from "./ReviewSection";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

  .pd * { box-sizing: border-box; font-family: 'Inter', sans-serif; }

  .pd {
    background: #0f1117;
    min-height: 100vh;
    color: #e8eaf0;
  }

  .pd-inner {
    max-width: 1100px;
    margin: 0 auto;
    padding: 40px 24px 80px;
  }

  /* ── loading ── */
  .pd-loading {
    background: #0f1117;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #7b8099;
    font-family: 'Inter', sans-serif;
    font-size: 15px;
  }

  /* ── breadcrumb ── */
  .pd-breadcrumb {
    font-size: 13px;
    color: #4a4f66;
    margin-bottom: 28px;
  }
  .pd-breadcrumb span { color: #7b8099; }

  /* ── GRID ── */
  .pd-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 48px;
    align-items: start;
  }
  @media (max-width: 768px) {
    .pd-grid { grid-template-columns: 1fr; gap: 28px; }
  }

  /* ── IMAGE PANEL ── */
  .pd-main-img-wrap {
    background: #1a1d27;
    border: 1px solid #2e3347;
    border-radius: 16px;
    overflow: hidden;
    aspect-ratio: 1 / 1;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .pd-main-img {
    width: 100%; height: 100%;
    object-fit: contain;
    padding: 16px;
    transition: transform 0.35s ease;
  }
  .pd-main-img-wrap:hover .pd-main-img { transform: scale(1.04); }

  .pd-thumbs {
    display: flex;
    gap: 10px;
    margin-top: 12px;
    flex-wrap: wrap;
  }
  .pd-thumb {
    width: 68px; height: 68px;
    background: #1a1d27;
    border: 1px solid #2e3347;
    border-radius: 10px;
    overflow: hidden;
    cursor: pointer;
    transition: border-color 0.2s;
    flex-shrink: 0;
  }
  .pd-thumb:hover   { border-color: #7b8099; }
  .pd-thumb.active  { border-color: #c026d3; }
  .pd-thumb img {
    width: 100%; height: 100%;
    object-fit: cover;
  }

  /* ── DETAILS PANEL ── */
  .pd-tag {
    display: inline-block;
    background: rgba(192,38,211,0.12);
    border: 1px solid rgba(192,38,211,0.3);
    border-radius: 99px;
    color: #e879f9;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 3px 12px;
    margin-bottom: 14px;
  }

  .pd-name {
    font-size: 28px;
    font-weight: 800;
    letter-spacing: -0.5px;
    color: #e8eaf0;
    line-height: 1.2;
    margin: 0 0 12px;
  }

  /* rating row */
  .pd-rating-row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 16px;
  }
  .pd-stars { color: #facc15; font-size: 15px; letter-spacing: 1px; }
  .pd-rating-val { font-size: 14px; font-weight: 600; color: #e8eaf0; }
  .pd-rating-count { font-size: 13px; color: #7b8099; }

  /* price */
  .pd-price-row {
    display: flex;
    align-items: baseline;
    gap: 12px;
    margin-bottom: 8px;
  }
  .pd-price {
    font-size: 32px;
    font-weight: 800;
    color: #e8eaf0;
  }
  .pd-original {
    font-size: 18px;
    color: #4a4f66;
    text-decoration: line-through;
  }
  .pd-disc-badge {
    background: linear-gradient(135deg, #c026d3, #e879f9);
    color: #fff;
    font-size: 12px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 99px;
  }
  .pd-savings {
    font-size: 13px;
    color: #4ade80;
    margin-bottom: 24px;
  }

  .pd-divider { border: none; border-top: 1px solid #2e3347; margin: 20px 0; }

  /* selector label */
  .pd-label {
    font-size: 13px;
    font-weight: 600;
    color: #7b8099;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    margin-bottom: 10px;
  }

  /* size buttons */
  .pd-options { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 20px; }

  .pd-opt-btn {
    background: #1a1d27;
    border: 1px solid #2e3347;
    border-radius: 8px;
    color: #9097b0;
    font-size: 13px;
    font-weight: 500;
    padding: 7px 16px;
    cursor: pointer;
    transition: all 0.18s;
  }
  .pd-opt-btn:hover { border-color: #7b8099; color: #e8eaf0; }
  .pd-opt-btn.active {
    background: rgba(192,38,211,0.12);
    border-color: #c026d3;
    color: #e879f9;
  }

  /* color dots */
  .pd-color-btn {
    width: 32px; height: 32px;
    border-radius: 50%;
    border: 2px solid #2e3347;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    font-size: 11px;
    font-weight: 600;
    color: #e8eaf0;
    background: #1a1d27;
    transition: border-color 0.18s, transform 0.15s;
    padding: 0;
    overflow: hidden;
    min-width: 32px;
  }
  .pd-color-btn:hover { border-color: #7b8099; transform: scale(1.1); }
  .pd-color-btn.active { border-color: #c026d3; transform: scale(1.12); }

  /* CTA buttons */
  .pd-cta-row { display: flex; gap: 12px; margin-top: 28px; }

  .pd-btn-cart {
    flex: 1;
    padding: 14px;
    background: linear-gradient(135deg, #c026d3, #e879f9);
    border: none;
    border-radius: 10px;
    color: #fff;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    letter-spacing: 0.02em;
    transition: opacity 0.2s, transform 0.15s;
  }
  .pd-btn-cart:hover { opacity: 0.88; transform: translateY(-2px); }
  .pd-btn-cart:active { transform: translateY(0); }

  .pd-btn-wish {
    padding: 14px 18px;
    background: #1a1d27;
    border: 1px solid #2e3347;
    border-radius: 10px;
    color: #7b8099;
    font-size: 18px;
    cursor: pointer;
    transition: border-color 0.2s, color 0.2s;
  }
  .pd-btn-wish:hover { border-color: #c026d3; color: #e879f9; }

  /* added to cart flash */
  .pd-added {
    margin-top: 12px;
    font-size: 13px;
    color: #4ade80;
    text-align: center;
    height: 18px;
    transition: opacity 0.3s;
  }

  /* meta chips */
  .pd-chips { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 20px; }
  .pd-chip {
    background: #1a1d27;
    border: 1px solid #2e3347;
    border-radius: 8px;
    font-size: 12px;
    color: #7b8099;
    padding: 5px 12px;
    display: flex; align-items: center; gap: 5px;
  }
`;

/* ── star helper ── */
const renderStars = (rating = 0) => {
  const full  = Math.floor(rating);
  const empty = 5 - full;
  return "★".repeat(full) + "☆".repeat(empty);
};

/* ── discount % ── */
const discountPct = (orig, disc) =>
  disc > 0 ? Math.round(((orig - disc) / orig) * 100) : 0;

const ProductDetail = () => {
  const { slug } = useParams();
  const { addToCart } = useCartStore();
  const { user } = useAuthStore();

  const [product,       setProduct]       = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [selectedSize,  setSelectedSize]  = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [added,         setAdded]         = useState(false);

  useEffect(() => {
    if (!slug) return;
    const fetchProduct = async () => {
      try {
        const res  = await API.get(`/products/${slug}`);
        const data = res.data.product || res.data;
        setProduct(data);
        setSelectedImage(data.images?.[0]?.url || "");
        setSelectedSize(data.variants?.[0]?.size || "");
        setSelectedColor(data.variants?.[0]?.color || "");
      } catch (error) {
        console.error(error);
      }
    };
    fetchProduct();
  }, [slug]);

  const addItemToCart = async () => {
    try {
      await addToCart({
        productId: product._id,
        quantity: 1,
        size: selectedSize,
        color: selectedColor,
      });
      setAdded(true);
      setTimeout(() => setAdded(false), 2500);
    } catch (error) {
      console.log(error);
    }
  };

  if (!product) {
    return (
      <>
        <style>{css}</style>
        <div className="pd-loading">Loading product…</div>
      </>
    );
  }

  const price  = product.discountPrice > 0 ? product.discountPrice : product.price;
  const pct    = discountPct(product.price, product.discountPrice);
  const sizes  = [...new Set(product.variants?.map((v) => v.size))];
  const colors = [...new Set(product.variants?.map((v) => v.color))];

  return (
    <>
      <style>{css}</style>

      <div className="pd">
        <div className="pd-inner">

          {/* breadcrumb */}
          <div className="pd-breadcrumb">
            Home / Products / <span>{product.name}</span>
          </div>

          <div className="pd-grid">

            {/* ── LEFT: images ── */}
            <div>
              <div className="pd-main-img-wrap">
                <img src={selectedImage} alt={product.name} className="pd-main-img" />
              </div>

              <div className="pd-thumbs">
                {product.images?.map((img, i) => (
                  <div
                    key={i}
                    className={`pd-thumb ${selectedImage === img.url ? "active" : ""}`}
                    onClick={() => setSelectedImage(img.url)}
                  >
                    <img src={img.url} alt={`view-${i}`} />
                  </div>
                ))}
              </div>
            </div>

            {/* ── RIGHT: details ── */}
            <div>
              {product.brand && (
                <span className="pd-tag">{product.brand}</span>
              )}

              <h1 className="pd-name">{product.name}</h1>

              {/* rating */}
              <div className="pd-rating-row">
                <span className="pd-stars">{renderStars(product.averageRating)}</span>
                <span className="pd-rating-val">{product.averageRating?.toFixed(1)}</span>
                <span className="pd-rating-count">
                  ({product.numReviews || 0} reviews)
                </span>
              </div>

              {/* price */}
              <div className="pd-price-row">
                <span className="pd-price">₹{price}</span>
                {product.discountPrice > 0 && (
                  <>
                    <span className="pd-original">₹{product.price}</span>
                    <span className="pd-disc-badge">{pct}% OFF</span>
                  </>
                )}
              </div>
              {product.discountPrice > 0 && (
                <div className="pd-savings">
                  You save ₹{product.price - product.discountPrice}
                </div>
              )}

              <hr className="pd-divider" />

              {/* size */}
              {sizes.length > 0 && (
                <div>
                  <div className="pd-label">Size</div>
                  <div className="pd-options">
                    {sizes.map((size) => (
                      <button
                        key={size}
                        className={`pd-opt-btn ${selectedSize === size ? "active" : ""}`}
                        onClick={() => setSelectedSize(size)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* color */}
              {colors.length > 0 && (
                <div>
                  <div className="pd-label">
                    Color — <span style={{ color: "#e8eaf0", textTransform: "none", letterSpacing: 0 }}>{selectedColor}</span>
                  </div>
                  <div className="pd-options">
                    {colors.map((color) => (
                      <button
                        key={color}
                        title={color}
                        className={`pd-color-btn ${selectedColor === color ? "active" : ""}`}
                        onClick={() => setSelectedColor(color)}
                        style={{ background: color.startsWith("#") ? color : undefined }}
                      >
                        {!color.startsWith("#") && color.slice(0, 2)}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA */}
              <div className="pd-cta-row">
                <button className="pd-btn-cart" onClick={addItemToCart}>
                  🛒 Add to Cart
                </button>
                <button className="pd-btn-wish" title="Wishlist">♡</button>
              </div>

              <div className="pd-added" style={{ opacity: added ? 1 : 0 }}>
                ✓ Added to cart!
              </div>

              {/* meta chips */}
              <div className="pd-chips">
                {product.material && (
                  <span className="pd-chip">🧵 {product.material}</span>
                )}
                {product.category && (
                  <span className="pd-chip">🏷 {product.category}</span>
                )}
                <span className="pd-chip">🚚 Free shipping over ₹999</span>
                <span className="pd-chip">↩ 7-day returns</span>
              </div>
            </div>
          </div>

          {/* ── Reviews ── */}
          <ReviewSection productId={product._id} currentUser={user}/>

        </div>
      </div>
    </>
  );
};

export default ProductDetail;