import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Payment = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [loading, setLoading] = useState(false);

  // optional: get total from state (if passed)
  const total = location.state?.total || 0;

  const handlePayment = () => {
    setLoading(true);

    // simulate API/payment delay
    setTimeout(() => {
      navigate("/order-success");
    }, 1500);
  };

  return (
    <div className="max-w-md mx-auto p-10 text-center">
      <h1 className="text-2xl font-bold mb-4">Payment</h1>

      <p className="text-gray-500 mb-6">
        This is a demo payment. No real money will be charged.
      </p>

      <div className="border p-4 mb-6 rounded">
        <p className="font-semibold">Order Total</p>
        <h2 className="text-xl">₹{total}</h2>
      </div>

      <button
        onClick={handlePayment}
        disabled={loading}
        className="bg-black text-white px-6 py-2 w-full"
      >
        {loading ? "Processing..." : "Pay Now"}
      </button>
    </div>
  );
};

export default Payment;