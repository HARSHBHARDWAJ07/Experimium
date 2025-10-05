import create from "zustand";

export const useSearchStore = create((set) => ({
  query: "",
  filters: {},
  results: [],
  setQuery: (query) => set({ query }),
  setFilters: (filters) => set({ filters }),
  setResults: (results) => set({ results }),
}));
