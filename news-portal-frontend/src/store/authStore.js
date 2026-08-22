import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,

      // Called after successful login/register
      login: (data) =>
        set({
          user: {
            _id: data._id,
            name: data.name,
            email: data.email,
          },
          token: data.token,
        }),

      // Update stored user (e.g. after profile edit)
      setUser: (user) => set({ user }),

      logout: () => set({ user: null, token: null }),
    }),
    { name: "news-auth" } // localStorage key
  )
);
