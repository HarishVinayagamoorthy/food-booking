import { create } from "zustand";
import { persist } from "zustand/middleware";

interface PersonalizationState {
  recentSearches: string[];
  recentlyViewed: string[];
  addRecentSearch: (query: string) => void;
  removeRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;
  addRecentlyViewed: (foodId: string) => void;
  clearRecentlyViewed: () => void;
}

export const usePersonalizationStore = create<PersonalizationState>()(
  persist(
    (set) => ({
      recentSearches: [],
      recentlyViewed: [],

      addRecentSearch: (query: string) => set((state) => {
        const trimmed = query.trim();
        if (!trimmed) return state;
        const filtered = state.recentSearches.filter((s) => s.toLowerCase() !== trimmed.toLowerCase());
        return { recentSearches: [trimmed, ...filtered].slice(0, 10) };
      }),

      removeRecentSearch: (query: string) => set((state) => ({
        recentSearches: state.recentSearches.filter((s) => s.toLowerCase() !== query.toLowerCase())
      })),

      clearRecentSearches: () => set({ recentSearches: [] }),

      addRecentlyViewed: (foodId: string) => set((state) => {
        const filtered = state.recentlyViewed.filter((id) => id !== foodId);
        return { recentlyViewed: [foodId, ...filtered].slice(0, 10) };
      }),

      clearRecentlyViewed: () => set({ recentlyViewed: [] }),
    }),
    {
      name: "madras-table-personalization",
      version: 1,
    }
  )
);
