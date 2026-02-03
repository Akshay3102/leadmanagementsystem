import { create } from "zustand";

export const useAuth = create((set) => ({
    user: null,
    token: localStorage.getItem("token"),
    login: (data) => {
        localStorage.setItem("token", data.token);
        set({ user: data.user, token: data.token });
    },
    logout: () => {
        localStorage.removeItem("token");
        set({ user: null, token: null });
    }
}));
