import { create } from "zustand";

export const useUIStore = create((set) => ({
  isCartOpen: false,

  toggleCart: () =>
    set((state) => ({ isCartOpen: !state.isCartOpen })),
}));