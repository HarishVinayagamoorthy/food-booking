import { orderRepository } from "@/repositories/order.repository";
import { Order, OrderStatus } from "@/types";

export const orderService = {
  createOrder: (orderData: Omit<Order, "id" | "status" | "createdAt" | "estimatedDeliveryTime">) => orderRepository.createOrder(orderData),
  getOrderById: (id: string) => orderRepository.getOrderById(id),
  getOrdersByUser: (userId: string) => orderRepository.getOrdersByUser(userId),
  updateOrderStatus: (id: string, status: OrderStatus) => orderRepository.updateOrderStatus(id, status)
};
