import React, { useEffect, useState } from "react";
import API from "../services/api";

const Order = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ fetch orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await API.get("/orders/my-orders");
        setOrders(res.data.orders);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // ✅ loading
  if (loading) {
    return <div className="p-10 text-center">Loading orders...</div>;
  }

  // ✅ no orders
  if (orders.length === 0) {
    return <div className="p-10 text-center">No orders found</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>

      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order._id} className="border p-4 rounded">
            {/* ORDER HEADER */}
            <div className="flex justify-between mb-3">
              <p>
                <strong>Order ID:</strong> {order._id}
              </p>

              <p className="text-sm text-gray-500">
                {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </div>

            {/* STATUS */}
            <div className="flex gap-4 mb-3 text-sm">
              <span>
                Payment:{" "}
                <b>
                  {order.paymentStatus === "paid" ? "Paid ✅" : "Pending 💵"}
                </b>
              </span>

              <span>
                Status: <b>{order.orderStatus}</b>
              </span>
            </div>

            {/* ITEMS */}
            <div className="space-y-2">
              {order.orderItems.map((item, index) => (
                <div key={index} className="flex justify-between border-t pt-2">
                  <span>
                    {item.name} × {item.quantity}
                  </span>

                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            {/* TOTAL */}
            <div className="mt-3 text-right font-bold">
              Total: ₹{order.totalPrice}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Order;
