import { create } from 'zustand';

interface UIState {
  cartOpen: boolean;
  searchOpen: boolean;
  setCart: (open: boolean) => void;
  setSearch: (open: boolean) => void;
}

export const useUI = create<UIState>((set) => ({
  cartOpen: false,
  searchOpen: false,
  setCart: (cartOpen) => set({ cartOpen }),
  setSearch: (searchOpen) => set({ searchOpen }),
}));
