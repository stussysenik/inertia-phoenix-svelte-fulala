/**
 * UI Store — Svelte 5 Rune-based reactive state
 *
 * Manages ephemeral UI state: sidebar, modals, theme preferences.
 * Separate from domain state by design (UI/Logic segregation).
 */

type ThemeMode = "light" | "dark" | "system";

interface UIState {
  sidebarOpen: boolean;
  theme: ThemeMode;
  modalStack: string[];
}

function createUIStore() {
  let state = $state<UIState>({
    sidebarOpen: true,
    theme: "system",
    modalStack: [],
  });

  return {
    get sidebarOpen() {
      return state.sidebarOpen;
    },
    get theme() {
      return state.theme;
    },
    get activeModal() {
      return state.modalStack.at(-1) ?? null;
    },
    get hasModal() {
      return state.modalStack.length > 0;
    },

    toggleSidebar() {
      state.sidebarOpen = !state.sidebarOpen;
    },

    setSidebarOpen(open: boolean) {
      state.sidebarOpen = open;
    },

    setTheme(theme: ThemeMode) {
      state.theme = theme;
    },

    pushModal(id: string) {
      state.modalStack = [...state.modalStack, id];
    },

    popModal() {
      state.modalStack = state.modalStack.slice(0, -1);
    },

    closeAllModals() {
      state.modalStack = [];
    },
  };
}

export const uiStore = createUIStore();
