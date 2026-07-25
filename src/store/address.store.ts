import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Address } from "@/types";

interface AddressState {
  addresses: Address[];
  addAddress: (address: Address) => void;
  updateAddress: (id: string, address: Address) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  getDefaultAddress: () => Address | undefined;
}

export const useAddressStore = create<AddressState>()(
  persist(
    (set, get) => ({
      addresses: [
        // Mock default address
        {
          id: "ADDR-1",
          fullName: "Guest User",
          phoneNumber: "9876543210",
          houseNumber: "Flat 4B",
          street: "TTK Road",
          area: "Alwarpet",
          city: "Chennai",
          pincode: "600018",
          label: "HOME",
          isDefault: true,
        }
      ],

      addAddress: (address) => set((state) => {
        const newAddresses = [...state.addresses];
        if (address.isDefault) {
          newAddresses.forEach(a => a.isDefault = false);
        } else if (newAddresses.length === 0) {
          address.isDefault = true;
        }
        newAddresses.push(address);
        return { addresses: newAddresses };
      }),

      updateAddress: (id, address) => set((state) => {
        const newAddresses = state.addresses.map(a => {
          if (a.id === id) return { ...address, id };
          if (address.isDefault) return { ...a, isDefault: false };
          return a;
        });
        return { addresses: newAddresses };
      }),

      deleteAddress: (id) => set((state) => {
        const newAddresses = state.addresses.filter(a => a.id !== id);
        // If we deleted the default address, make the first one default
        if (newAddresses.length > 0 && !newAddresses.some(a => a.isDefault)) {
          newAddresses[0].isDefault = true;
        }
        return { addresses: newAddresses };
      }),

      setDefaultAddress: (id) => set((state) => ({
        addresses: state.addresses.map(a => ({
          ...a,
          isDefault: a.id === id
        }))
      })),

      getDefaultAddress: () => {
        const state = get();
        return state.addresses.find(a => a.isDefault) || state.addresses[0];
      }
    }),
    {
      name: "madras-table-addresses",
      version: 1,
    }
  )
);
