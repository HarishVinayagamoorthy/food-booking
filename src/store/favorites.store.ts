import { create } from "zustand";
import { persist } from "zustand/middleware";
import { FoodItem } from "@/types";

interface FavoritesState {
  items: FoodItem[];
  addFavorite: (food: FoodItem) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      items: [],
      addFavorite: (food) => {
        set((state) => ({
          items: state.items.some(item => item.id === food.id) 
            ? state.items 
            : [...state.items, food]
        }));
      },
      removeFavorite: (id) => {
        set((state) => ({
          items: state.items.filter(item => item.id !== id)
        }));
      },
      isFavorite: (id) => {
        return get().items.some(item => item.id === id);
      }
    }),
    {
      name: "madras-table-favorites"
    }
  )
);
