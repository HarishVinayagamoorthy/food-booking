import { mockFoodItems } from "@/data/foodData";
import { categories } from "@/data/categoryData";
import { FoodItem, Category } from "@/types";

export class FoodRepository {
  async getAllFoods(): Promise<FoodItem[]> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockFoodItems;
  }

  async getFoodById(id: string): Promise<FoodItem | undefined> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockFoodItems.find(f => f.id === id);
  }

  async getFoodsByCategory(category: string): Promise<FoodItem[]> {
    await new Promise(resolve => setTimeout(resolve, 400));
    return mockFoodItems.filter(f => f.category === category);
  }

  async getCategories(): Promise<{ name: Category; image: string }[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return categories;
  }
}

export const foodRepository = new FoodRepository();
