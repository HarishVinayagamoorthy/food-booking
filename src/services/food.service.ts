import { foodRepository } from "@/repositories/food.repository";

export const foodService = {
  getFoods: () => foodRepository.getAllFoods(),
  getFoodById: (id: string) => foodRepository.getFoodById(id),
  getCategories: () => foodRepository.getCategories(),
  getFoodsByCategory: (category: string) => foodRepository.getFoodsByCategory(category)
};
