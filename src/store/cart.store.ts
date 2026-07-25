import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem, FoodItem, FoodVariant, FoodAddon } from "@/types";
import { calculateItemTotal, calculateCartSubtotal, calculateDeliveryFee, calculateTax, calculateDiscount, calculateOrderTotal } from "@/utils/price";

import { CouponValidationResult } from "@/services/promotion.service";

interface CartState {
  items: CartItem[];
  appliedCoupon: CouponValidationResult | null;
  addItem: (
    food: FoodItem, 
    quantity: number, 
    selectedVariant?: FoodVariant, 
    selectedAddons?: FoodAddon[],
    specialInstructions?: string
  ) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  setAppliedCoupon: (coupon: CouponValidationResult | null) => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getTotals: () => {
    subtotal: number;
    deliveryFee: number;
    tax: number;
    discount: number;
    total: number;
  };
}

const generateCartItemId = (
  foodId: string, 
  variantId?: string, 
  addonIds: string[] = [], 
  instructions?: string
) => {
  return `${foodId}-${variantId || 'base'}-${addonIds.sort().join(',')}-${instructions || 'none'}`;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      appliedCoupon: null,

      addItem: (food, quantity, selectedVariant, selectedAddons = [], specialInstructions) => {
        set((state) => {
          const cartItemId = generateCartItemId(
            food.id, 
            selectedVariant?.id, 
            selectedAddons.map(a => a.id),
            specialInstructions
          );

          const existingItemIndex = state.items.findIndex(item => item.id === cartItemId);
          
          const variantPrice = selectedVariant ? selectedVariant.price : food.price;
          const addonsPrice = selectedAddons.reduce((sum, addon) => sum + addon.price, 0);

          if (existingItemIndex >= 0) {
            const updatedItems = [...state.items];
            const newQuantity = updatedItems[existingItemIndex].quantity + quantity;
            updatedItems[existingItemIndex] = {
              ...updatedItems[existingItemIndex],
              quantity: newQuantity,
              totalPrice: calculateItemTotal(food.price, newQuantity, variantPrice, addonsPrice)
            };
            return { items: updatedItems };
          }

          const newItem: CartItem = {
            id: cartItemId,
            food,
            quantity,
            selectedVariant,
            selectedAddons,
            specialInstructions,
            totalPrice: calculateItemTotal(food.price, quantity, variantPrice, addonsPrice)
          };

          return { items: [...state.items, newItem] };
        });
      },

      removeItem: (id: string) => {
        set((state) => ({
          items: state.items.filter(item => item.id !== id)
        }));
      },

      updateQuantity: (id: string, quantity: number) => {
        set((state) => ({
          items: state.items.map(item => {
            if (item.id === id) {
              const variantPrice = item.selectedVariant ? item.selectedVariant.price : item.food.price;
              const addonsPrice = item.selectedAddons.reduce((sum, addon) => sum + addon.price, 0);
              return {
                ...item,
                quantity,
                totalPrice: calculateItemTotal(item.food.price, quantity, variantPrice, addonsPrice)
              };
            }
            return item;
          })
        }));
      },

      setAppliedCoupon: (coupon) => {
        set({ appliedCoupon: coupon });
      },

      clearCart: () => {
        set({ items: [], appliedCoupon: null });
      },

      getSubtotal: () => {
        return calculateCartSubtotal(get().items);
      },

      getTotals: () => {
        const state = get();
        const subtotal = state.getSubtotal();
        const deliveryFee = calculateDeliveryFee(subtotal);
        const tax = calculateTax(subtotal);
        const discount = calculateDiscount(subtotal, state.appliedCoupon?.valid ? state.appliedCoupon.discountAmount : 0);
        const total = calculateOrderTotal(subtotal, deliveryFee, tax, discount);

        return { subtotal, deliveryFee, tax, discount, total };
      }
    }),
    {
      name: "madras-table-cart"
    }
  )
);
