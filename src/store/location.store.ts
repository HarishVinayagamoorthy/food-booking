import { create } from "zustand";
import { persist } from "zustand/middleware";

export const MOCK_LOCATIONS = [
  "Anna Nagar",
  "T. Nagar",
  "Velachery",
  "Adyar",
  "OMR",
  "Porur"
];

interface LocationState {
  currentLocation: string;
  setLocation: (location: string) => void;
}

export const useLocationStore = create<LocationState>()(
  persist(
    (set) => ({
      currentLocation: "Anna Nagar", // Default location
      setLocation: (location) => set({ currentLocation: location })
    }),
    {
      name: "madras-table-location"
    }
  )
);
