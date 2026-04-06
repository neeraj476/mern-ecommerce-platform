// import { create } from "zustand";
// import API from "../services/api";

// export const useCartStore = create((set, get) => ({
//   cart: [],

//   fetchCart: async () => {

//     try {
//       const res = await API.get("/cart");
//       set({ cart: res.data.cart.items });
//     } catch (error) {
//       console.log(error);
//     }

//   },
//   addToCart: (product) => {
//     const existing = get().cart.find((item) => item._id === product._id);

//     if (existing) {
//       set({
//         cart: get().cart.map((item) =>
//           item._id === product._id ? { ...item, qty: item.qty + 1 } : item,
//         ),
//       });
//     } else {
//       set({ cart: [...get().cart, { ...product, qty: 1 }] });
//     }
//   },

//   decreaseQty: (slug) =>
//     set((state) => ({
//       cart: state.cart
//         .map((item) =>
//           item.slug === slug // ✅ FIXED
//             ? { ...item, qty: item.qty - 1 }
//             : item,
//         )
//         .filter((item) => item.qty > 0),
//     })),
//   removeFromCart: (slug) => {
//     set({ cart: get().cart.filter((item) => item.slug !== slug) });
//   },

//   updateQuantity: async (productId, quantity) => {
//     try {
//       const res = await API.put(`/cart/${productId}`, {
//         quantity,
//       });

//       set({ cart: res.data.cart.items });
//     } catch (error) {
//       console.log(error);
//     }
//   },
// }));

import { create } from "zustand";
import API from "../services/api";

export const useCartStore = create((set, get) => ({
  cart: [],

  // ✅ FETCH CART
  fetchCart: async () => {
    try {
      const res = await API.get("/cart");

      set({ cart: res.data.cart.items || [] });
    } catch (error) {
      console.log(error);
    }
  },

  // ✅ ADD TO CART (API BASED)
  addToCart: async ({ productId, quantity = 1, size, color }) => {
    try {
      const res = await API.post("/cart", {
        productId,
        quantity,
        size,
        color,
      });

      set({ cart: res.data.cart.items });
    } catch (error) {
      console.log(error);
    }
  },

  // ✅ INCREASE QUANTITY
  increaseQty: async (itemId, currentQty) => {
    try {
      const res = await API.put(`/cart/${itemId}`, {
        quantity: currentQty + 1,
      });

      set({ cart: res.data.cart.items });
    } catch (error) {
      console.log(error);
    }
  },

  // ✅ DECREASE QUANTITY
  decreaseQty: async (itemId, currentQty) => {
    try {
      const newQty = currentQty - 1;

      const res = await API.put(`/cart/${itemId}`, {
        quantity: newQty,
      });

      set({ cart: res.data.cart.items });
    } catch (error) {
      console.log(error);
    }
  },

  // ✅ REMOVE ITEM
  removeFromCart: async (itemId) => {
    try {
      const res = await API.delete(`/cart/${itemId}`);

      set({ cart: res.data.cart.items });
    } catch (error) {
      console.log(error);
    }
  },

  // ✅ CLEAR CART
  clearCart: async () => {
    try {
      await API.delete("/cart");

      set({ cart: [] });
    } catch (error) {
      console.log(error);
    }
  },
}));
