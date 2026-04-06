import React, { useEffect } from "react";
import { useCartStore } from "../store/useCartStore";
import { useNavigate , Link} from "react-router-dom";


const Cart = () => {
  const navigate = useNavigate();

  const {
    cart,
    fetchCart,
    increaseQty,
    decreaseQty,
    removeFromCart,
  } = useCartStore();

  // ✅ Fetch cart on load
  useEffect(() => {
    fetchCart();
  }, [cart]);

  // ✅ TOTAL PRICE (correct structure)
  const total = cart.reduce((acc, item) => {
    const price =
      item.product.discountPrice > 0
        ? item.product.discountPrice
        : item.product.price;

    return acc + price * item.quantity;
  }, 0);

  // ✅ EMPTY CART
  if (cart.length === 0) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-xl font-bold">Cart is empty 🛒</h2>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      {/* ITEMS */}
      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item._id} // ✅ FIXED
            className="flex items-center gap-4 border p-4 rounded"
          >
            {/* IMAGE */}
            <img
              src={item.product.images?.[0]?.url}
              alt={item.product.name}
              onClick={() => navigate(`/product/${item.product.slug}`)}
              className="w-20 h-20 object-cover cursor-pointer"
            />

            {/* INFO */}
            <div className="flex-1">
              <h2 className="font-semibold">{item.product.name}</h2>

              {/* SIZE + COLOR */}
              <p className="text-sm text-gray-500">
                Size: {item.size} | Color: {item.color}
              </p>

              <p>
                ₹
                {item.product.discountPrice > 0
                  ? item.product.discountPrice
                  : item.product.price}
              </p>
            </div>

            {/* ✅ QTY CONTROLS */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => decreaseQty(item._id, item.quantity)}
                className="px-2 border"
              >
                -
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() => increaseQty(item._id, item.quantity)}
                className="px-2 border"
              >
                +
              </button>
            </div>

            {/* REMOVE */}
            <button
              onClick={() => removeFromCart(item._id)} // ✅ FIXED
              className="text-red-500"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* TOTAL */}
      <div className="mt-6 border-t pt-4">
        <h2 className="text-xl font-bold">Total: ₹{total}</h2>

        <Link to="/checkout" className="mt-4 bg-black text-white px-6 py-2 rounded">
          Checkout
        </Link>
      </div>
    </div>
  );
};

export default Cart;