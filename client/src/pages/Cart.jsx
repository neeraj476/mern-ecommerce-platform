import React, { useEffect } from "react";
import { useCartStore } from "../store/useCartStore";
import { useNavigate, Link } from "react-router-dom";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

  .cart * { box-sizing: border-box; font-family: 'Inter', sans-serif; }

  .cart {
    background: #0f1117;
    min-height: 100vh;
    color: #e8eaf0;
  }

  .cart-inner {
    max-width: 900px;
    margin: 0 auto;
    padding: 40px 24px 80px;
  }

  .cart-title {
    font-size: 24px;
    font-weight: 800;
    letter-spacing: -0.4px;
    margin-bottom: 28px;
    color: #e8eaf0;
  }

  /* ── empty state ── */
  .cart-empty {
    background: #0f1117;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
    font-family: 'Inter', sans-serif;
    color: #4a4f66;
  }
  .cart-empty-icon { font-size: 52px; }
  .cart-empty h2   { font-size: 20px; font-weight: 700; color: #7b8099; margin: 0; }
  .cart-empty p    { font-size: 14px; color: #4a4f66; margin: 0; }
  .cart-empty-link {
    margin-top: 8px;
    padding: 11px 28px;
    background: linear-gradient(135deg, #c026d3, #e879f9);
    border: none; border-radius: 10px;
    color: #fff; font-size: 14px; font-weight: 600;
    text-decoration: none;
    transition: opacity 0.2s, transform 0.15s;
  }
  .cart-empty-link:hover { opacity: 0.88; transform: translateY(-1px); }

  /* ── layout ── */
  .cart-layout {
    display: grid;
    grid-template-columns: 1fr 300px;
    gap: 24px;
    align-items: start;
  }
  @media (max-width: 720px) {
    .cart-layout { grid-template-columns: 1fr; }
  }

  /* ── item card ── */
  .cart-item {
    background: #1a1d27;
    border: 1px solid #2e3347;
    border-radius: 14px;
    padding: 16px;
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 12px;
    transition: border-color 0.2s;
  }
  .cart-item:hover { border-color: #3a3f55; }

  /* image */
  .cart-img {
    width: 80px; height: 80px;
    border-radius: 10px;
    object-fit: cover;
    background: #232736;
    cursor: pointer;
    flex-shrink: 0;
    transition: opacity 0.2s;
    border: 1px solid #2e3347;
  }
  .cart-img:hover { opacity: 0.85; }

  /* info */
  .cart-info { flex: 1; min-width: 0; }

  .cart-name {
    font-size: 14px;
    font-weight: 600;
    color: #e8eaf0;
    margin: 0 0 5px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .cart-meta {
    font-size: 12px;
    color: #7b8099;
    margin-bottom: 6px;
  }
  .cart-meta span {
    background: #232736;
    border: 1px solid #2e3347;
    border-radius: 5px;
    padding: 2px 8px;
    margin-right: 5px;
  }

  .cart-price {
    font-size: 15px;
    font-weight: 700;
    color: #e8eaf0;
  }
  .cart-price-orig {
    font-size: 12px;
    color: #4a4f66;
    text-decoration: line-through;
    margin-left: 6px;
  }

  /* qty controls */
  .cart-qty {
    display: flex;
    align-items: center;
    gap: 0;
    background: #232736;
    border: 1px solid #2e3347;
    border-radius: 8px;
    overflow: hidden;
    flex-shrink: 0;
  }
  .cart-qty-btn {
    background: none;
    border: none;
    color: #7b8099;
    font-size: 16px;
    width: 34px; height: 34px;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: color 0.15s, background 0.15s;
  }
  .cart-qty-btn:hover { background: #2e3347; color: #e8eaf0; }
  .cart-qty-val {
    font-size: 14px;
    font-weight: 600;
    color: #e8eaf0;
    width: 32px;
    text-align: center;
  }

  /* remove */
  .cart-remove {
    background: none;
    border: 1px solid #2e3347;
    border-radius: 8px;
    color: #4a4f66;
    font-size: 16px;
    width: 34px; height: 34px;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: border-color 0.18s, color 0.18s;
    flex-shrink: 0;
  }
  .cart-remove:hover { border-color: #ef4444; color: #f87171; }

  /* ── summary card ── */
  .cart-summary {
    background: #1a1d27;
    border: 1px solid #2e3347;
    border-radius: 14px;
    padding: 24px;
    position: sticky;
    top: 80px;
  }
  .cart-summary-title {
    font-size: 16px;
    font-weight: 700;
    color: #e8eaf0;
    margin-bottom: 20px;
  }

  .cart-summary-row {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
    color: #7b8099;
    margin-bottom: 10px;
  }
  .cart-summary-row.total {
    color: #e8eaf0;
    font-size: 16px;
    font-weight: 700;
    margin-top: 14px;
    padding-top: 14px;
    border-top: 1px solid #2e3347;
    margin-bottom: 20px;
  }
  .cart-summary-row span:last-child { color: #e8eaf0; }
  .cart-summary-row.total span:last-child { color: #e879f9; }

  .cart-checkout {
    display: block;
    width: 100%;
    padding: 13px;
    background: linear-gradient(135deg, #c026d3, #e879f9);
    border: none; border-radius: 10px;
    color: #fff; font-size: 15px; font-weight: 700;
    text-align: center; text-decoration: none;
    cursor: pointer;
    transition: opacity 0.2s, transform 0.15s;
  }
  .cart-checkout:hover { opacity: 0.88; transform: translateY(-1px); }

  .cart-continue {
    display: block;
    text-align: center;
    margin-top: 12px;
    font-size: 13px;
    color: #7b8099;
    text-decoration: none;
    transition: color 0.18s;
  }
  .cart-continue:hover { color: #e879f9; }

  .cart-promo {
    display: flex;
    gap: 8px;
    margin-bottom: 16px;
  }
  .cart-promo-input {
    flex: 1;
    background: #232736;
    border: 1px solid #2e3347;
    border-radius: 8px;
    padding: 8px 12px;
    color: #e8eaf0;
    font-size: 13px;
    outline: none;
    transition: border-color 0.2s;
  }
  .cart-promo-input::placeholder { color: #4a4f66; }
  .cart-promo-input:focus { border-color: #c026d3; }
  .cart-promo-btn {
    background: #232736;
    border: 1px solid #2e3347;
    border-radius: 8px;
    color: #7b8099;
    font-size: 13px;
    font-weight: 600;
    padding: 8px 14px;
    cursor: pointer;
    transition: border-color 0.18s, color 0.18s;
    white-space: nowrap;
  }
  .cart-promo-btn:hover { border-color: #c026d3; color: #e879f9; }

  .cart-divider { border: none; border-top: 1px solid #2e3347; margin: 14px 0; }
`;

const Cart = () => {
  const navigate = useNavigate();
  const { cart, fetchCart, increaseQty, decreaseQty, removeFromCart } = useCartStore();

  useEffect(() => { fetchCart(); }, [cart]);

  const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal  = cart.reduce((acc, item) => {
    const price = item.product.discountPrice > 0
      ? item.product.discountPrice
      : item.product.price;
    return acc + price * item.quantity;
  }, 0);
  const shipping = subtotal >= 999 ? 0 : 99;
  const total    = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <>
        <style>{css}</style>
        <div className="cart-empty">
          <div className="cart-empty-icon">🛍</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/" className="cart-empty-link">Shop Now →</Link>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{css}</style>

      <div className="cart">
        <div className="cart-inner">
          <h1 className="cart-title">Your Cart ({itemCount} items)</h1>

          <div className="cart-layout">

            {/* ── LEFT: items ── */}
            <div>
              {cart.map((item) => {
                const price = item.product.discountPrice > 0
                  ? item.product.discountPrice
                  : item.product.price;

                return (
                  <div key={item._id} className="cart-item">
                    {/* image */}
                    <img
                      src={item.product.images?.[0]?.url}
                      alt={item.product.name}
                      className="cart-img"
                      onClick={() => navigate(`/product/${item.product.slug}`)}
                    />

                    {/* info */}
                    <div className="cart-info">
                      <h2 className="cart-name">{item.product.name}</h2>
                      <div className="cart-meta">
                        {item.size  && <span>Size: {item.size}</span>}
                        {item.color && <span>Color: {item.color}</span>}
                      </div>
                      <div>
                        <span className="cart-price">₹{price}</span>
                        {item.product.discountPrice > 0 && (
                          <span className="cart-price-orig">₹{item.product.price}</span>
                        )}
                      </div>
                    </div>

                    {/* qty */}
                    <div className="cart-qty">
                      <button
                        className="cart-qty-btn"
                        onClick={() => decreaseQty(item._id, item.quantity)}
                      >−</button>
                      <span className="cart-qty-val">{item.quantity}</span>
                      <button
                        className="cart-qty-btn"
                        onClick={() => increaseQty(item._id, item.quantity)}
                      >+</button>
                    </div>

                    {/* remove */}
                    <button
                      className="cart-remove"
                      onClick={() => removeFromCart(item._id)}
                      title="Remove item"
                    >✕</button>
                  </div>
                );
              })}
            </div>

            {/* ── RIGHT: summary ── */}
            <div className="cart-summary">
              <div className="cart-summary-title">Order Summary</div>

              {/* promo code */}
              <div className="cart-promo">
                <input className="cart-promo-input" placeholder="Promo code" />
                <button className="cart-promo-btn">Apply</button>
              </div>

              <hr className="cart-divider" />

              <div className="cart-summary-row">
                <span>Subtotal ({itemCount} items)</span>
                <span>₹{subtotal}</span>
              </div>

              <div className="cart-summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free 🎉" : `₹${shipping}`}</span>
              </div>

              {shipping > 0 && (
                <div style={{ fontSize: 11, color: "#4a4f66", marginBottom: 10 }}>
                  Add ₹{999 - subtotal} more for free shipping
                </div>
              )}

              <div className="cart-summary-row total">
                <span>Total</span>
                <span>₹{total}</span>
              </div>

              <Link to="/checkout" className="cart-checkout">
                Checkout →
              </Link>

              <Link to="/" className="cart-continue">
                ← Continue Shopping
              </Link>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;