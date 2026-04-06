import { create } from "zustand";
import API from "../services/api";

export const useAuthStore = create((set) => ({
  user: null,
  loading: false,

  register: async (data) => {
    try {
      set({ loading: true });
      const res = await API.post("/auth/register", data, {
        withCredentials: true,
      });
      set({ user: res.data.user, loading: false });
    } catch (err) {
      set({ loading: false });
      console.log(err);
    }
  },

  login: async (data) => {
    try {
      set({ loading: true });
      const res = await API.post("/auth/login", data, {
        withCredentials: true,
      });
      set({ user: res.data.user, loading: false });
    } catch (err) {
      set({ loading: false });
    }
  },

  logout: async () => {
    await API.post("/auth/logout");
    set({ user: null });
  },
  checkAuth: async () => {
    try {
      console.log("CHECK AUTH CALLED"); // 👈 ADD THIS
      const res = await API.get("/auth/me", {
        withCredentials: true,
      });

      console.log("USER FROM BACKEND:", res.data); // 👈 ADD

      set({ user: res.data.user });
    } catch (err) {
      console.log("AUTH ERROR:", err); // 👈 ADD
      set({ user: null });
    }
  },
}));
