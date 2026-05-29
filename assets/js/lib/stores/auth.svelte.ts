/**
 * Auth Store — Svelte 5 Rune-based reactive state
 *
 * Shared user/auth context using $state runes.
 * This is a .svelte.ts file — Svelte's compiler processes it
 * to enable fine-grained reactivity outside of components.
 */

interface User {
  id: number;
  email: string;
  name: string;
  role: "owner" | "staff" | "kitchen" | "customer";
  restaurantId?: number;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

function createAuthStore() {
  let state = $state<AuthState>({
    user: null,
    isAuthenticated: false,
  });

  return {
    get user() {
      return state.user;
    },
    get isAuthenticated() {
      return state.isAuthenticated;
    },
    get role() {
      return state.user?.role ?? null;
    },

    setUser(user: User) {
      state = { user, isAuthenticated: true };
    },

    clearUser() {
      state = { user: null, isAuthenticated: false };
    },

    hasRole(role: User["role"]): boolean {
      return state.user?.role === role;
    },

    isOwner(): boolean {
      return state.user?.role === "owner";
    },

    isStaff(): boolean {
      return (
        state.user?.role === "staff" || state.user?.role === "owner"
      );
    },
  };
}

export const authStore = createAuthStore();
