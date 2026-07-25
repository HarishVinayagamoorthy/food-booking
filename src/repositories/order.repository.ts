import { Order, OrderStatus } from "@/types";

export class OrderRepository {
  private orders: Order[] = [];

  async createOrder(orderData: Omit<Order, "id" | "status" | "createdAt" | "estimatedDeliveryTime">): Promise<Order> {
    await new Promise(resolve => setTimeout(resolve, 800)); // Simulate network
    const newOrder: Order = {
      ...orderData,
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      status: "PLACED",
      createdAt: new Date().toISOString(),
      estimatedDeliveryTime: new Date(Date.now() + 45 * 60000).toISOString(), // 45 mins later
    };
    this.orders.push(newOrder);
    return newOrder;
  }

  async getOrderById(id: string): Promise<Order | undefined> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return this.orders.find(o => o.id === id);
  }

  async getOrdersByUser(userId: string): Promise<Order[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return this.orders.filter(o => o.userId === userId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async updateOrderStatus(id: string, status: OrderStatus): Promise<Order | undefined> {
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = this.orders.findIndex(o => o.id === id);
    if (index >= 0) {
      this.orders[index] = { ...this.orders[index], status };
      return this.orders[index];
    }
    return undefined;
  }
}

export const orderRepository = new OrderRepository();
