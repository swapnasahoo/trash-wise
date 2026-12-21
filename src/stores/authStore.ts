import {
  mapSupabaseUser,
  signInWithGoogleOAuth,
} from "@/services/authService";
import { supabase } from "@/supabase/supabase";
import { Session } from "@supabase/supabase-js";
import { create } from "zustand";
import { User } from "../types/User";

interface AuthState {
  user: User | null;
  session: Session | null;
  isLoading: boolean;
  isLoggedIn: boolean;

  initialize: () => () => void;
  signInWithGoogle: () => Promise<{ signedIn: boolean; error?: string }>;
  loginAsGuest: () => Promise<{ signedIn: boolean; error?: string }>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  session: null,
  isLoading: true,
  isLoggedIn: false,

  initialize: () => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      set({
        session,
        user: session?.user ? mapSupabaseUser(session.user) : null,
        isLoggedIn: !!session,
        isLoading: false,
      });
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      set({
        session,
        user: session?.user ? mapSupabaseUser(session.user) : null,
        isLoggedIn: !!session,
        isLoading: false,
      });
    });

    return () => {
      subscription.unsubscribe();
    };
  },

  signInWithGoogle: async () => {
    try {
      const session = await signInWithGoogleOAuth();
      if (!session) {
        return { signedIn: false };
      }

      set({
        session,
        user: mapSupabaseUser(session.user),
        isLoggedIn: true,
      });
      return { signedIn: true };
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Google sign-in failed.";
      return { signedIn: false, error: message };
    }
  },

  loginAsGuest: async () => {
    try {
      const { data, error } = await supabase.auth.signInAnonymously();
      if (error) throw error;
      if (!data.session) {
        return { signedIn: false, error: "Could not start guest session." };
      }

      set({
        session: data.session,
        user: mapSupabaseUser(data.session.user),
        isLoggedIn: true,
      });
      return { signedIn: true };
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Guest sign-in failed.";
      return { signedIn: false, error: message };
    }
  },

  logout: async () => {
    await supabase.auth.signOut();
    set({ user: null, session: null, isLoggedIn: false });
  },
}));
