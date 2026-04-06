import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

  .ord * { box-sizing: border-box; font-family: 'Inter', sans-serif; }

  .ord {
    background: #0f1117;
    min-height: 100vh;
    color: #e8eaf0;
  }

  .ord-inner {
    max-width: 860px;
    margin: 0 auto;
    padding: 40px 24px 80px;
  }

  .ord-title {
    font-size: 24px;
    font-weight: 800;
    letter-spacing: -0.4px;
    margin-bottom: 28px;
  }

  /* ── loading ── */
  .ord-loading {
    background: #0f1117;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #7b8099;
    font-family: 'Inter', sans-serif;
    font-size: 15px;
    gap: 10px;
  }

  /* ── empty ── */
  .ord-empty {
    background: #0f1117;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
    font-family: 'Inter', sans-serif;
    color: #4a4f66;
  }
  .ord-empty-icon { font-size: 52px; }
  .ord-empty h2   { font-size: 20px; font-weight: 700; color: #7b8099; margin: 0; }
  .ord-empty p    { font-size: 14px; margin: 0; }
  .ord-empty-link {
    margin-top: 6px;
    padding: 11px 28px;
    background: linear-gradient(135deg, #c026d3, #e879f9);
    border: none; border-radius: 10px;
    color: #fff; font-size: 14px; font-weight: 600;
    text-decoration: none;
    transition: opacity 0.2s, transform 0.15s;
  }
  .ord-empty-link:hover { opacity: 0.88; transform: translateY(-1px); }

  /* ── order card ── */
  .ord-card {
    background: #1a1d27;
    border: 1px solid #2e3347;
    border-radius: 14px;
    margin-bottom: 16px;
    overflow: hidden;
    transition: border-color 0.2s;
  }
  .ord-card:hover { border-color: #3a3f55; }

  /* card header */
  .ord-card-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    padding: 16px 20px;
    border-bottom: 1px solid #2e3347;
    background: #161925;
  }

  .ord-id {
    font-size: 12px;
    color: #4a4f66;
    font-family: monospace;
  }
  .ord-id strong { color: #7b8099; }

  .ord-date {
    font-size: 12px;
    color: #7b8099;
  }

  /* status badges */
  .ord-badges { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }

  .ord-badge {
    font-size: 11px;
    font-weight: 600;
    padding: 3px 10px;
    border-radius: 99px;
    letter-spacing: 0.03em;
    white-space: nowrap;
  }

  /* payment status */
  .badge-paid    { background: rgba(74,222,128,0.12); border: 1px solid rgba(74,222,128,0.3); color: #4ade80; }
  .badge-pending { background: rgba(250,204,21,0.10); border: 1px solid rgba(250,204,21,0.3); color: #facc15; }
  .badge-failed  { background: rgba(239,68,68,0.10);  border: 1px solid rgba(239,68,68,0.3);  color: #f87171; }

  /* order status */
  .badge-delivered  { background: rgba(74,222,128,0.12); border: 1px solid rgba(74,222,128,0.3); color: #4ade80; }
  .badge-processing { background: rgba(192,38,211,0.12); border: 1px solid rgba(192,38,211,0.3); color: #e879f9; }
  .badge-shipped    { background: rgba(56,189,248,0.12); border: 1px solid rgba(56,189,248,0.3); color: #38bdf8; }
  .badge-cancelled  { background: rgba(239,68,68,0.10);  border: 1px solid rgba(239,68,68,0.3);  color: #f87171; }
  .badge-default    { background: rgba(123,128,153,0.12);border: 1px solid #2e3347; color: #7b8099; }

  /* card body */
  .ord-card-body { padding: 16px 20px; }

  /* item row */
  .ord-item {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 10px 0;
    border-bottom: 1px solid #1e2130;
  }
  .ord-item:last-child { border-bottom: none; }

  .ord-item-img {
    width: 52px; height: 52px;
    border-radius: 8px;
    object-fit: cover;
    background: #232736;
    border: 1px solid #2e3347;
    flex-shrink: 0;
  }
  .ord-item-img-placeholder {
    width: 52px; height: 52px;
    border-radius: 8px;
    background: #232736;
    border: 1px solid #2e3347;
    display: flex; align-items: center; justify-content: center;
    font-size: 20px; flex-shrink: 0;
  }

  .ord-item-info { flex: 1; min-width: 0; }
  .ord-item-name {
    font-size: 14px; font-weight: 600; color: #e8eaf0;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .ord-item-meta { font-size: 12px; color: #7b8099; margin-top: 3px; }
  .ord-item-price {
    font-size: 14px; font-weight: 700;
    color: #e8eaf0; flex-shrink: 0; text-align: right;
  }
  .ord-item-unit { font-size: 11px; color: #4a4f66; margin-top: 2px; }

  /* card footer */
  .ord-card-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 20px;
    border-top: 1px solid #2e3347;
    background: #161925;
  }

  .ord-shipping {
    font-size: 12px;
    color: #7b8099;
    line-height: 1.6;
  }
  .ord-shipping strong { color: #e8eaf0; display: block; font-size: 13px; margin-bottom: 1px; }

  .ord-total-wrap { text-align: right; }
  .ord-total-label { font-size: 12px; color: #7b8099; margin-bottom: 2px; }
  .ord-total-val {
    font-size: 20px; font-weight: 800;
    background: linear-gradient(135deg, #c026d3, #e879f9);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

/* ── helpers ── */
const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });

const paymentBadge = (status) => {
  const map = {
    paid:    { cls: "badge-paid",    label: "✓ Paid"    },
    pending: { cls: "badge-pending", label: "⏳ Pending" },
    failed:  { cls: "badge-failed",  label: "✕ Failed"  },
  };
  return map[status] || { cls: "badge-default", label: status };
};

const statusBadge = (status) => {
  const map = {
    delivered:  { cls: "badge-delivered",  label: "✓ Delivered"  },
    processing: { cls: "badge-processing", label: "⚙ Processing" },
    shipped:    { cls: "badge-shipped",    label: "🚚 Shipped"    },
    cancelled:  { cls: "badge-cancelled",  label: "✕ Cancelled"  },
  };
  return map[status?.toLowerCase()] || { cls: "badge-default", label: status };
};

const Order = () => {
  const [orders,  setOrders]  = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await API.get("/orders/my-orders");
        setOrders(res.data.orders || []);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) {
    return (
      <>
        <style>{css}</style>
        <div className="ord-loading">⏳ Loading your orders…</div>
      </>
    );
  }

  if (orders.length === 0) {
    return (
      <>
        <style>{css}</style>
        <div className="ord-empty">
          <div className="ord-empty-icon">📦</div>
          <h2>No orders yet</h2>
          <p>You haven't placed any orders.</p>
          <Link to="/" className="ord-empty-link">Start Shopping →</Link>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{css}</style>

      <div className="ord">
        <div className="ord-inner">
          <h1 className="ord-title">
            My Orders
            <span style={{ fontSize: 15, fontWeight: 500, color: "#7b8099", marginLeft: 10 }}>
              ({orders.length})
            </span>
          </h1>

          {orders.map((order) => {
            const pay    = paymentBadge(order.paymentStatus);
            const status = statusBadge(order.orderStatus);

            return (
              <div key={order._id} className="ord-card">

                {/* ── header ── */}
                <div className="ord-card-head">
                  <div>
                    <div className="ord-id">
                      Order <strong>#{order._id.slice(-8).toUpperCase()}</strong>
                    </div>
                    <div className="ord-date">{formatDate(order.createdAt)}</div>
                  </div>

                  <div className="ord-badges">
                    <span className={`ord-badge ${pay.cls}`}>{pay.label}</span>
                    <span className={`ord-badge ${status.cls}`}>{status.label}</span>
                  </div>
                </div>

                {/* ── items ── */}
                <div className="ord-card-body">
                  {order.orderItems.map((item, i) => (
                    <div key={i} className="ord-item">
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="ord-item-img" />
                      ) : (
                        <div className="ord-item-img-placeholder">👕</div>
                      )}

                      <div className="ord-item-info">
                        <div className="ord-item-name">{item.name}</div>
                        <div className="ord-item-meta">
                          {item.size  && `Size: ${item.size}`}
                          {item.size && item.color && " · "}
                          {item.color && `Color: ${item.color}`}
                        </div>
                      </div>

                      <div style={{ textAlign: "right", flexShrink: 0 }}>
                        <div className="ord-item-price">₹{item.price * item.quantity}</div>
                        <div className="ord-item-unit">
                          ₹{item.price} × {item.quantity}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* ── footer ── */}
                <div className="ord-card-foot">
                  <div className="ord-shipping">
                    <strong>📍 Shipping to</strong>
                    {order.shippingAddress
                      ? `${order.shippingAddress.city}, ${order.shippingAddress.state} — ${order.shippingAddress.pincode}`
                      : "—"}
                  </div>

                  <div className="ord-total-wrap">
                    <div className="ord-total-label">Order Total</div>
                    <div className="ord-total-val">₹{order.totalPrice}</div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Order;