import React, { useEffect, useState } from "react";
import AdminLayout from "../../components/layout/AdminLayout";
import API from "../../services/api";

const Order = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  // FETCH ORDERS
  const fetchOrders = async () => {
    try {
      setLoading(true);

      const query = [];

      if (statusFilter) query.push(`status=${statusFilter}`);
      if (page) query.push(`page=${page}`);

      const res = await API.get(`/orders?${query.join("&")}`);
      console.log(res.data);
      setOrders(res.data.orders);
      setPages(res.data.pagination.pages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [statusFilter, page]);

  // UPDATE STATUS
  const updateStatus = async (id, status) => {
    try {
      await API.put(`/orders/${id}/status`, { status });
      fetchOrders();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-8 text-white">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold tracking-wide">
            📦 Orders Management
          </h1>

          {/* FILTER */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="modern-input"
          >
            <option value="">All</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
          </select>
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="text-gray-400 text-center py-10">
            Loading orders...
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center text-gray-400">No orders found 😔</div>
        ) : (
          <div className="glass-card overflow-hidden">
            {/* TABLE HEADER */}
            <div className="grid grid-cols-6 p-4 text-gray-400 text-sm uppercase border-b border-gray-700">
              <span>Customer</span>
              <span>Total</span>
              <span>Status</span>
              <span>Update</span>
              <span>Date</span>
              <span className="text-center">Action</span>
            </div>

            {/* ORDERS */}
            {orders.map((order) => (
              <div
                key={order._id}
                className="grid grid-cols-6 items-center p-4 border-b border-gray-800 hover:bg-white/5 transition"
              >
                {/* CUSTOMER */}
                <div>
                  <p className="font-medium">{order.user?.name || "Guest"}</p>
                  <p className="text-xs text-gray-400">{order.user?.email}</p>
                </div>

                {/* TOTAL */}
                <span className="text-green-400 font-semibold">
                  ₹{order.totalPrice}
                </span>

                {/* STATUS BADGE */}
                <span
                  className={`badge ${
                    order.orderStatus === "delivered"
                      ? "badge-green"
                      : order.orderStatus === "pending"
                        ? "badge-yellow"
                        : "badge-blue"
                  }`}
                >
                  {order.orderStatus}
                </span>

                {/* UPDATE STATUS */}
                <select
                  value={order.orderStatus}
                  onChange={(e) => updateStatus(order._id, e.target.value)}
                  className="modern-input"
                >
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                </select>

                {/* DATE */}
                <span className="text-gray-400 text-sm">
                  {new Date(order.createdAt).toLocaleDateString()}
                </span>

                {/* ACTION */}
                <div className="text-center">
                  <button className="view-btn">View</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PAGINATION */}
        <div className="flex justify-center gap-3 mt-6">
          {[...Array(pages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`page-btn ${page === i + 1 ? "active-page" : ""}`}
            >
              {i + 1}
            </button>
          ))}
        </div>

        {/* STYLES */}
        <style>{`
          .glass-card {
            background: rgba(255,255,255,0.05);
            backdrop-filter: blur(12px);
            border-radius: 16px;
            border: 1px solid rgba(255,255,255,0.1);
          }

          .modern-input {
            padding: 8px;
            border-radius: 8px;
            background: rgba(255,255,255,0.05);
            border: 1px solid rgba(255,255,255,0.1);
            color: white;
          }

          .badge {
            padding: 4px 10px;
            border-radius: 999px;
            font-size: 12px;
          }

          .badge-green {
            background: rgba(34,197,94,0.2);
            color: #22c55e;
          }

          .badge-yellow {
            background: rgba(234,179,8,0.2);
            color: #eab308;
          }

          .badge-blue {
            background: rgba(59,130,246,0.2);
            color: #3b82f6;
          }

          .view-btn {
            background: linear-gradient(135deg, #6366f1, #ec4899);
            padding: 6px 14px;
            border-radius: 8px;
          }

          .page-btn {
            padding: 6px 12px;
            border-radius: 6px;
            background: rgba(255,255,255,0.05);
          }

          .active-page {
            background: linear-gradient(135deg, #6366f1, #ec4899);
          }
        `}</style>
      </div>
    </AdminLayout>
  );
};

export default Order;
