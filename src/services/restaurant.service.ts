import { Restaurant } from "@/types";

class RestaurantService {
  private mockRestaurant: Restaurant = {
    id: "REST-1",
    name: "Madras Table",
    status: "OPEN",
    rating: 4.8,
    estimatedPrepTime: 25,
    estimatedDeliveryTime: 35,
    minimumOrderValue: 200,
    freeDeliveryThreshold: 499,
    deliveryAreas: ["Adyar", "Besant Nagar", "Alwarpet", "T. Nagar", "Mylapore"],
    openingHours: "11:00 AM - 11:00 PM"
  };

  async getRestaurantDetails(): Promise<Restaurant> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return { ...this.mockRestaurant };
  }
}

export const restaurantService = new RestaurantService();
