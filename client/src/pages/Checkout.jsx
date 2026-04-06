import React, { useState } from "react";
import { useCartStore } from "../store/useCartStore";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Checkout = () => {
  const navigate = useNavigate();
  const { cart } = useCartStore();

  const [loading, setLoading] = useState(false);

  // ✅ NEW: payment method state
  const [paymentMethod, setPaymentMethod] = useState("cod");

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    addressLine1: "",
    city: "",
    state: "",
    pincode: "",
  });

  // ✅ handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ total
  const total = cart.reduce((acc, item) => {
    const price =
      item.product.discountPrice > 0
        ? item.product.discountPrice
        : item.product.price;

    return acc + price * item.quantity;
  }, 0);

  // ✅ place order
  const placeOrder = async (e) => {
    e.preventDefault();

    if (
      !form.fullName ||
      !form.phone ||
      !form.addressLine1 ||
      !form.city ||
      !form.state ||
      !form.pincode
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/orders",
        {
          shippingAddress: form,
          paymentMethod: paymentMethod, // ✅ dynamic
        },
        {
          withCredentials: true,
        },
      );

      console.log("✅ Order created", res);

      // 💳 stripe flow
      if (res.data.clientSecret) {
        navigate("/payment", {
          state: { clientSecret: res.data.clientSecret },
        });
        return;
      }

      // ✅ success
      navigate("/orders");
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Order failed");
    } finally {
      setLoading(false);
    }
  };

  // ❌ empty cart protection
  if (cart.length === 0) {
    return <div className="p-10 text-center">Cart is empty</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6 grid md:grid-cols-2 gap-10">
      {/* LEFT */}
      <div>
        <h1 className="text-2xl font-bold mb-4">Checkout</h1>

        <form onSubmit={placeOrder} className="flex flex-col gap-4">
          <input
            name="fullName"
            placeholder="Full Name"
            className="border p-2"
            onChange={handleChange}
          />

          <input
            name="phone"
            placeholder="Phone Number"
            className="border p-2"
            onChange={handleChange}
          />

          <input
            name="addressLine1"
            placeholder="Address"
            className="border p-2"
            onChange={handleChange}
          />

          <input
            name="city"
            placeholder="City"
            className="border p-2"
            onChange={handleChange}
          />

          <input
            name="state"
            placeholder="State"
            className="border p-2"
            onChange={handleChange}
          />

          <input
            name="pincode"
            placeholder="Pincode"
            className="border p-2"
            onChange={handleChange}
          />

          {/* ✅ NEW: Payment Method Selection */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold">Select Payment Method:</label>

            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                Cash on Delivery (COD)
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="stripe"
                  checked={paymentMethod === "stripe"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                Stripe (Card Payment)
              </label>
            </div>

            {/* 💡 UX hint */}
            {paymentMethod === "stripe" && (
              <p className="text-sm text-gray-500">
                You will be redirected to secure payment page
              </p>
            )}
          </div>

          <button disabled={loading} className="bg-black text-white p-2">
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </form>
      </div>

      {/* RIGHT */}
      <div>
        <h2 className="text-xl font-bold mb-4">Order Summary</h2>

        {cart.map((item) => {
          const price =
            item.product.discountPrice > 0
              ? item.product.discountPrice
              : item.product.price;

          return (
            <div key={item._id} className="flex justify-between mb-2">
              <span>
                {item.product.name} × {item.quantity}
              </span>

              <span>₹{price * item.quantity}</span>
            </div>
          );
        })}

        <hr className="my-3" />

        <h3 className="font-bold">Total: ₹{total}</h3>
      </div>
    </div>
  );
};

export default Checkout;
