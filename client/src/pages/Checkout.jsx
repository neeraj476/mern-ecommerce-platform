import React, { useState } from "react";
import { useCartStore } from "../store/useCartStore";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

  .co * { box-sizing: border-box; font-family: 'Inter', sans-serif; }

  .co {
    background: #0f1117;
    min-height: 100vh;
    color: #e8eaf0;
  }

  .co-inner {
    max-width: 1000px;
    margin: 0 auto;
    padding: 40px 24px 80px;
  }

  /* breadcrumb */
  .co-breadcrumb {
    font-size: 13px;
    color: #4a4f66;
    margin-bottom: 28px;
  }
  .co-breadcrumb span { color: #7b8099; }

  .co-title {
    font-size: 24px;
    font-weight: 800;
    letter-spacing: -0.4px;
    margin-bottom: 28px;
  }

  /* empty */
  .co-empty {
    background: #0f1117;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    font-family: 'Inter', sans-serif;
    color: #4a4f66;
    font-size: 15px;
  }

  /* grid */
  .co-grid {
    display: grid;
    grid-template-columns: 1fr 360px;
    gap: 24px;
    align-items: start;
  }
  @media (max-width: 780px) {
    .co-grid { grid-template-columns: 1fr; }
  }

  /* ── section card ── */
  .co-card {
    background: #1a1d27;
    border: 1px solid #2e3347;
    border-radius: 14px;
    padding: 24px;
    margin-bottom: 16px;
  }

  .co-card-title {
    font-size: 13px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: #7b8099;
    margin-bottom: 18px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  /* form inputs */
  .co-grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  @media (max-width: 500px) { .co-grid-2 { grid-template-columns: 1fr; } }

  .co-input {
    width: 100%;
    background: #232736;
    border: 1px solid #2e3347;
    border-radius: 8px;
    padding: 11px 14px;
    color: #e8eaf0;
    font-size: 14px;
    font-family: 'Inter', sans-serif;
    outline: none;
    transition: border-color 0.2s;
  }
  .co-input::placeholder { color: #4a4f66; }
  .co-input:focus { border-color: #c026d3; }
  .co-input.full { grid-column: 1 / -1; }

  /* payment options */
  .co-payment-opts {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .co-pay-opt {
    display: flex;
    align-items: center;
    gap: 14px;
    background: #232736;
    border: 1px solid #2e3347;
    border-radius: 10px;
    padding: 14px 16px;
    cursor: pointer;
    transition: border-color 0.2s, background 0.2s;
  }
  .co-pay-opt.selected {
    border-color: #c026d3;
    background: rgba(192,38,211,0.08);
  }
  .co-pay-opt input[type="radio"] {
    accent-color: #c026d3;
    width: 16px; height: 16px;
    cursor: pointer;
    flex-shrink: 0;
  }
  .co-pay-icon  { font-size: 22px; flex-shrink: 0; }
  .co-pay-label { font-size: 14px; font-weight: 600; color: #e8eaf0; }
  .co-pay-sub   { font-size: 12px; color: #7b8099; margin-top: 2px; }

  .co-stripe-hint {
    font-size: 12px;
    color: #7b8099;
    background: rgba(192,38,211,0.07);
    border: 1px solid rgba(192,38,211,0.2);
    border-radius: 8px;
    padding: 10px 14px;
    margin-top: 10px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  /* submit */
  .co-submit {
    width: 100%;
    padding: 14px;
    background: linear-gradient(135deg, #c026d3, #e879f9);
    border: none; border-radius: 10px;
    color: #fff; font-size: 15px; font-weight: 700;
    cursor: pointer; letter-spacing: 0.02em;
    transition: opacity 0.2s, transform 0.15s;
    margin-top: 4px;
  }
  .co-submit:hover    { opacity: 0.88; transform: translateY(-1px); }
  .co-submit:active   { transform: translateY(0); }
  .co-submit:disabled { opacity: 0.45; cursor: not-allowed; transform: none; }

  /* ── order summary card ── */
  .co-summary {
    background: #1a1d27;
    border: 1px solid #2e3347;
    border-radius: 14px;
    padding: 24px;
    position: sticky;
    top: 80px;
  }

  .co-summary-title {
    font-size: 13px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: #7b8099;
    margin-bottom: 18px;
  }

  /* item row */
  .co-item-row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
  }
  .co-item-img {
    width: 50px; height: 50px;
    border-radius: 8px;
    object-fit: cover;
    background: #232736;
    border: 1px solid #2e3347;
    flex-shrink: 0;
  }
  .co-item-info { flex: 1; min-width: 0; }
  .co-item-name {
    font-size: 13px; font-weight: 600; color: #e8eaf0;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .co-item-qty  { font-size: 12px; color: #7b8099; margin-top: 2px; }
  .co-item-price { font-size: 13px; font-weight: 700; color: #e8eaf0; flex-shrink: 0; }

  .co-divider { border: none; border-top: 1px solid #2e3347; margin: 14px 0; }

  .co-totals-row {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
    color: #7b8099;
    margin-bottom: 8px;
  }
  .co-totals-row span:last-child { color: #e8eaf0; }
  .co-totals-row.grand {
    font-size: 16px;
    font-weight: 700;
    color: #e8eaf0;
    margin-top: 10px;
    padding-top: 10px;
    border-top: 1px solid #2e3347;
  }
  .co-totals-row.grand span:last-child { color: #e879f9; }

  /* secure badge */
  .co-secure {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    font-size: 12px;
    color: #4a4f66;
    margin-top: 16px;
  }
`;

const FIELDS = [
  { name: "fullName",     placeholder: "Full Name",     span: true  },
  { name: "phone",        placeholder: "Phone Number",  span: false },
  { name: "addressLine1", placeholder: "Address Line",  span: true  },
  { name: "city",         placeholder: "City",          span: false },
  { name: "state",        placeholder: "State",         span: false },
  { name: "pincode",      placeholder: "Pincode",       span: false },
];

const Checkout = () => {
  const navigate = useNavigate();
  const { cart }  = useCartStore();

  const [loading,       setLoading]       = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [form, setForm] = useState({
    fullName: "", phone: "", addressLine1: "",
    city: "", state: "", pincode: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const subtotal = cart.reduce((acc, item) => {
    const price = item.product.discountPrice > 0
      ? item.product.discountPrice : item.product.price;
    return acc + price * item.quantity;
  }, 0);

  const shipping = subtotal >= 999 ? 0 : 99;
  const total    = subtotal + shipping;

  const placeOrder = async (e) => {
    e.preventDefault();
    const missing = Object.values(form).some((v) => !v.trim());
    if (missing) { alert("Please fill all fields"); return; }

    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:5000/api/orders",
        { shippingAddress: form, paymentMethod },
        { withCredentials: true }
      );

      if (res.data.clientSecret) {
        navigate("/payment", { state: { clientSecret: res.data.clientSecret } });
        return;
      }
      navigate("/orders");
    } catch (error) {
      alert(error.response?.data?.message || "Order failed");
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <>
        <style>{css}</style>
        <div className="co-empty">🛒 Your cart is empty.</div>
      </>
    );
  }

  return (
    <>
      <style>{css}</style>

      <div className="co">
        <div className="co-inner">
          <div className="co-breadcrumb">
            Cart / <span>Checkout</span>
          </div>

          <h1 className="co-title">Checkout</h1>

          <div className="co-grid">

            {/* ── LEFT ── */}
            <div>
              {/* shipping form */}
              <div className="co-card">
                <div className="co-card-title">📦 Shipping Address</div>

                <form onSubmit={placeOrder}>
                  <div className="co-grid-2">
                    {FIELDS.map(({ name, placeholder, span }) => (
                      <input
                        key={name}
                        name={name}
                        placeholder={placeholder}
                        className={`co-input${span ? " full" : ""}`}
                        value={form[name]}
                        onChange={handleChange}
                      />
                    ))}
                  </div>
                </form>
              </div>

              {/* payment */}
              <div className="co-card">
                <div className="co-card-title">💳 Payment Method</div>

                <div className="co-payment-opts">
                  {[
                    {
                      value: "cod",
                      icon: "💵",
                      label: "Cash on Delivery",
                      sub: "Pay when your order arrives",
                    },
                    {
                      value: "stripe",
                      icon: "💳",
                      label: "Card Payment (Stripe)",
                      sub: "Secure online payment",
                    },
                  ].map((opt) => (
                    <label
                      key={opt.value}
                      className={`co-pay-opt ${paymentMethod === opt.value ? "selected" : ""}`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={opt.value}
                        checked={paymentMethod === opt.value}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <span className="co-pay-icon">{opt.icon}</span>
                      <div>
                        <div className="co-pay-label">{opt.label}</div>
                        <div className="co-pay-sub">{opt.sub}</div>
                      </div>
                    </label>
                  ))}
                </div>

                {paymentMethod === "stripe" && (
                  <div className="co-stripe-hint">
                    🔒 You'll be redirected to a secure Stripe payment page.
                  </div>
                )}
              </div>

              <button
                className="co-submit"
                onClick={placeOrder}
                disabled={loading}
              >
                {loading
                  ? "Placing Order…"
                  : paymentMethod === "stripe"
                  ? "Proceed to Payment →"
                  : "Place Order →"}
              </button>
            </div>

            {/* ── RIGHT: summary ── */}
            <div className="co-summary">
              <div className="co-summary-title">Order Summary</div>

              {cart.map((item) => {
                const price = item.product.discountPrice > 0
                  ? item.product.discountPrice : item.product.price;
                return (
                  <div key={item._id} className="co-item-row">
                    <img
                      src={item.product.images?.[0]?.url}
                      alt={item.product.name}
                      className="co-item-img"
                    />
                    <div className="co-item-info">
                      <div className="co-item-name">{item.product.name}</div>
                      <div className="co-item-qty">
                        {item.size && `${item.size} · `}Qty {item.quantity}
                      </div>
                    </div>
                    <div className="co-item-price">₹{price * item.quantity}</div>
                  </div>
                );
              })}

              <hr className="co-divider" />

              <div className="co-totals-row">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="co-totals-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free 🎉" : `₹${shipping}`}</span>
              </div>
              <div className="co-totals-row grand">
                <span>Total</span>
                <span>₹{total}</span>
              </div>

              <div className="co-secure">🔒 Secure & encrypted checkout</div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default Checkout;