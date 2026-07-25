import { CartItem } from "@/types";

export const TAX_RATE = 0.05; // 5% GST on food in India
export const FREE_DELIVERY_THRESHOLD = 499;

export function calculateItemTotal(
  basePrice: number,
  quantity: number,
  variantPrice?: number,
  addonsPrice: number = 0
): number {
  const finalBase = variantPrice !== undefined ? variantPrice : basePrice;
  return (finalBase + addonsPrice) * quantity;
}

export function calculateCartSubtotal(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.totalPrice, 0);
}

export function calculateDeliveryFee(subtotal: number): number {
  if (subtotal === 0) return 0;
  if (subtotal >= FREE_DELIVERY_THRESHOLD) return 0;
  if (subtotal >= 299) return 29;
  return 49;
}

export function calculateTax(subtotal: number): number {
  return subtotal * TAX_RATE;
}

export function calculateDiscount(subtotal: number, discountAmount: number = 0): number {
  if (subtotal === 0) return 0;
  return discountAmount;
}

export function calculateOrderTotal(
  subtotal: number,
  deliveryFee: number,
  tax: number,
  discount: number
): number {
  return Math.max(0, subtotal + deliveryFee + tax - discount);
}
