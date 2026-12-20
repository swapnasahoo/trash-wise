import { create } from "zustand";
import { User } from "../types/User";

interface AuthState {
  user: User | null;

  isLoading: boolean;
  isLoggedIn: boolean;

  login: (user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,

  isLoading: false,
  isLoggedIn: false,

  login: (user: User) => {
    set({ user, isLoggedIn: true });
  },

  logout: () => {
    set({ user: null, isLoggedIn: false });
  },
}));
