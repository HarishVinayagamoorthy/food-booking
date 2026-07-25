export type OrderStatus =
  | "PLACED"
  | "CONFIRMED"
  | "PREPARING"
  | "READY_FOR_PICKUP"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "CANCELLED";

export type Category = 
  | "Breakfast" 
  | "South Indian" 
  | "Biryani" 
  | "Starters" 
  | "Main Course" 
  | "Breads" 
  | "Desserts" 
  | "Beverages";

export interface FoodVariant {
  id: string;
  name: string;
  price: number;
}

export interface FoodAddon {
  id: string;
  name: string;
  price: number;
}

export interface FoodItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  category: Category;
  price: number;
  image: string;
  images: string[];
  imageAlt: string;
  rating: number;
  reviewCount: number;
  preparationTime: number; // in minutes
  isVeg: boolean;
  isSpicy: boolean;
  isBestseller: boolean;
  isAvailable: boolean;
  ingredients: string[];
  allergens: string[];
  variants?: FoodVariant[];
  addOns?: FoodAddon[];
}

export interface CartItem {
  id: string; // unique identifier for the cart item (usually combination of food id + variant + addons)
  food: FoodItem;
  quantity: number;
  selectedVariant?: FoodVariant;
  selectedAddons: FoodAddon[];
  specialInstructions?: string;
  totalPrice: number;
}

export type AddressLabel = "HOME" | "WORK" | "OTHER";

export interface Address {
  id: string;
  fullName: string;
  phoneNumber: string;
  houseNumber: string;
  street: string;
  area: string;
  city: string;
  pincode: string;
  landmark?: string;
  deliveryInstructions?: string;
  label: AddressLabel;
  isDefault?: boolean;
}

export interface OrderItem {
  foodId: string;
  name: string;
  quantity: number;
  price: number;
  selectedVariant?: string;
  selectedAddons: string[];
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  status: OrderStatus;
  deliveryAddress: Address;
  subtotal: number;
  tax: number;
  deliveryFee: number;
  discount: number;
  total: number;
  createdAt: string;
  estimatedDeliveryTime?: string;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
}

export type RestaurantStatus = "OPEN" | "CLOSED" | "BUSY" | "TEMPORARILY_UNAVAILABLE";

export interface Restaurant {
  id: string;
  name: string;
  status: RestaurantStatus;
  rating: number;
  estimatedPrepTime: number;
  estimatedDeliveryTime: number;
  minimumOrderValue: number;
  freeDeliveryThreshold: number;
  deliveryAreas: string[];
  openingHours: string;
}
