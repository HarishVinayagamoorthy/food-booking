import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, ChevronRight } from "lucide-react";
import { useAuthStore } from "@/store/auth.store";
import { orderService } from "@/services/order.service";
import { Order } from "@/types";
import { Button } from "@/components/ui/Button";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { useCartStore } from "@/store/cart.store";
import { foodService } from "@/services/food.service";
import toast from "react-hot-toast";
import { useTitle } from "@/hooks/useTitle";

export default function OrdersPage() {
  useTitle("My Orders | Madras Table");
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const addItem = useCartStore(state => state.addItem);
  const [reordering, setReordering] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        const data = await orderService.getOrdersByUser(user?.id || "guest");
        setOrders(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin w-8 h-8 border-4 border-brand-saffron border-t-transparent rounded-full"></div>
      </div>
    );
  }

  const handleReorder = async (e: React.MouseEvent, order: Order) => {
    e.preventDefault();
    e.stopPropagation();
    
    setReordering(order.id);
    try {
      const allFoods = await foodService.getFoods();
      
      let addedCount = 0;
      for (const item of order.items) {
        const food = allFoods.find(f => f.id === item.foodId);
        if (food && food.isAvailable !== false) {
          const variant = food.variants?.find(v => v.name === item.selectedVariant);
          const addons = (food.addOns || []).filter(a => item.selectedAddons?.includes(a.name));
          
          addItem(food, item.quantity, variant, addons, "");
          addedCount++;
        }
      }
      
      if (addedCount > 0) {
        toast.success(`Added ${addedCount} items to cart`);
        navigate('/cart');
      } else {
        toast.error("Sorry, none of these items are currently available");
      }
    } catch (err) {
      toast.error("Failed to reorder items");
    } finally {
      setReordering(null);
    }
  };

  if (orders.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center flex flex-col items-center">
        <div className="w-24 h-24 bg-brand-lightgray rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="w-12 h-12 text-brand-gray/40" />
        </div>
        <h2 className="text-3xl font-outfit font-bold text-brand-charcoal mb-4">No orders yet</h2>
        <p className="text-brand-gray mb-8 max-w-md mx-auto">Looks like you haven't placed any orders. Start exploring our menu to satisfy your cravings.</p>
        <Button size="lg" onClick={() => navigate('/menu')}>Explore Menu</Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-8">
      <h1 className="text-3xl font-outfit font-bold text-brand-charcoal mb-8">My Orders</h1>
      
      <div className="flex flex-col gap-4">
        {orders.map(order => (
          <Link key={order.id} to={`/orders/${order.id}`} className="bg-white rounded-2xl border border-brand-charcoal/10 p-6 flex flex-col sm:flex-row justify-between gap-6 hover:border-brand-saffron/50 transition-colors group">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="font-bold text-lg text-brand-charcoal">Order #{order.id}</span>
                <Badge variant={order.status === "DELIVERED" ? "success" : order.status === "CANCELLED" ? "destructive" : "warning"}>
                  {order.status}
                </Badge>
              </div>
              <p className="text-brand-gray text-sm mb-4">
                {new Date(order.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "numeric" })}
              </p>
              <div className="text-sm text-brand-charcoal">
                {order.items.map(item => `${item.quantity}x ${item.name}`).join(", ")}
              </div>
            </div>
            <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-4">
              <div className="font-outfit font-bold text-xl text-brand-charcoal">
                {formatCurrency(order.total)}
              </div>
              <div className="flex flex-col items-end gap-2">
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={(e) => handleReorder(e, order)}
                  disabled={reordering === order.id}
                >
                  {reordering === order.id ? "Adding..." : "Reorder"}
                </Button>
                <div className="flex items-center text-brand-saffron font-semibold text-sm group-hover:underline">
                  View Details <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
