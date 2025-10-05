import create from "zustand";

export const useUIStore = create((set) => ({
  modal: null,
  loading: false,
  setModal: (modal) => set({ modal }),
  setLoading: (loading) => set({ loading }),
}));
