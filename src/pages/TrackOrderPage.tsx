import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ChefHat, Motorbike, PackageCheck, ReceiptText, Clock } from "lucide-react";
import { orderService } from "@/services/order.service";
import { Order, OrderStatus } from "@/types";
import { Button } from "@/components/ui/Button";
import { formatCurrency } from "@/lib/utils";

const STATUS_STAGES = [
  { status: "PLACED" as OrderStatus, label: "Order Placed", icon: ReceiptText, timeKey: "createdAt" },
  { status: "PREPARING" as OrderStatus, label: "Preparing Food", icon: ChefHat },
  { status: "OUT_FOR_DELIVERY" as OrderStatus, label: "Out for Delivery", icon: Motorbike },
  { status: "DELIVERED" as OrderStatus, label: "Delivered", icon: PackageCheck, timeKey: "estimatedDeliveryTime" },
];

import { useTitle } from "@/hooks/useTitle";

export default function TrackOrderPage() {
  useTitle("Track Order | Madras Table");
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!orderId) return;
      try {
        const data = await orderService.getOrderById(orderId);
        if (data) {
          setOrder(data);
          
          // Simulate status progression for demonstration purposes
          if (data.status === "PLACED") {
            setTimeout(async () => {
              const updated = await orderService.updateOrderStatus(data.id, "PREPARING");
              if (updated) setOrder(updated);
            }, 5000);
          }
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [orderId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin w-8 h-8 border-4 border-brand-saffron border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Order not found</h2>
        <Button onClick={() => navigate('/orders')}>View All Orders</Button>
      </div>
    );
  }

  const currentStatusIndex = STATUS_STAGES.findIndex(s => s.status === order.status);
  const isCancelled = order.status === "CANCELLED";

  const estimatedTime = order.estimatedDeliveryTime ? new Date(order.estimatedDeliveryTime).toLocaleTimeString("en-US", {
    hour: 'numeric', minute: 'numeric'
  }) : "TBD";

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-6 py-8">
      <button 
        onClick={() => navigate('/orders')} 
        className="flex items-center gap-2 text-brand-gray hover:text-brand-charcoal mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Orders
      </button>

      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Tracking Flow */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-brand-charcoal/10 shadow-sm overflow-hidden p-6 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div>
              <h1 className="text-3xl font-outfit font-bold text-brand-charcoal mb-2">Track Order</h1>
              <p className="text-brand-gray font-medium">Order #{order.id}</p>
            </div>
            <div className="bg-brand-saffron/10 text-brand-saffron px-4 py-3 rounded-xl flex items-center gap-3">
              <Clock className="w-5 h-5" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider">Estimated Delivery</p>
                <p className="font-outfit font-bold text-lg leading-none">{estimatedTime}</p>
              </div>
            </div>
          </div>

          {isCancelled ? (
            <div className="bg-brand-red/10 border border-brand-red/20 text-brand-red p-6 rounded-2xl text-center">
              <h3 className="font-outfit font-bold text-xl mb-2">Order Cancelled</h3>
              <p>This order has been cancelled.</p>
            </div>
          ) : (
            <div className="relative max-w-md mx-auto py-4">
              <div className="absolute left-8 top-10 bottom-10 w-1 bg-brand-lightgray rounded-full -z-10" />
              <div 
                className="absolute left-8 top-10 w-1 bg-brand-green rounded-full -z-10 transition-all duration-1000" 
                style={{ height: `${(currentStatusIndex / (STATUS_STAGES.length - 1)) * 100}%` }}
              />

              <div className="flex flex-col gap-10">
                {STATUS_STAGES.map((stage, index) => {
                  const isCompleted = index <= currentStatusIndex;
                  const isActive = index === currentStatusIndex;
                  const Icon = stage.icon;

                  return (
                    <div key={stage.status} className="flex gap-6 relative">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center shrink-0 border-4 border-white shadow-sm transition-colors duration-500 ${isCompleted ? 'bg-brand-green text-white' : 'bg-brand-lightgray text-brand-gray'}`}>
                        {isActive && <div className="absolute inset-0 rounded-full border-4 border-brand-green/30 animate-ping" />}
                        <Icon className="w-7 h-7 relative z-10" />
                      </div>
                      <div className="flex flex-col justify-center">
                        <h3 className={`font-outfit font-bold text-xl ${isCompleted ? 'text-brand-charcoal' : 'text-brand-gray'}`}>
                          {stage.label}
                        </h3>
                        {stage.timeKey === "createdAt" && isCompleted && (
                          <p className="text-sm text-brand-gray mt-1">
                            {new Date(order.createdAt).toLocaleTimeString("en-US", { hour: 'numeric', minute: 'numeric' })}
                          </p>
                        )}
                        {stage.timeKey === "estimatedDeliveryTime" && !isCompleted && (
                          <p className="text-sm text-brand-gray mt-1">Expected around {estimatedTime}</p>
                        )}
                        {isActive && stage.status === "PREPARING" && (
                          <p className="text-sm text-brand-saffron font-medium mt-1">Your food is being cooked freshly</p>
                        )}
                        {isActive && stage.status === "OUT_FOR_DELIVERY" && (
                          <p className="text-sm text-brand-saffron font-medium mt-1">Driver is on the way to your location</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Order Details Sidebar */}
        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-3xl border border-brand-charcoal/10 shadow-sm p-6">
            <h3 className="font-outfit font-bold text-xl mb-4">Delivery Details</h3>
            <div className="text-sm text-brand-gray">
              <p className="font-bold text-brand-charcoal text-base mb-1">{order.deliveryAddress.fullName}</p>
              <p>{order.deliveryAddress.houseNumber}, {order.deliveryAddress.street}</p>
              <p>{order.deliveryAddress.area}, {order.deliveryAddress.city}</p>
              <p className="mb-2">{order.deliveryAddress.pincode}</p>
              <p className="font-medium text-brand-charcoal">Ph: {order.deliveryAddress.phoneNumber}</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-brand-charcoal/10 shadow-sm p-6">
            <h3 className="font-outfit font-bold text-xl mb-4">Order Summary</h3>
            <div className="flex flex-col gap-3 mb-6 max-h-[30vh] overflow-y-auto pr-2 scrollbar-hide">
              {order.items.map(item => (
                <div key={item.foodId + (item.selectedVariant || '')} className="flex justify-between text-sm">
                  <div className="flex gap-2 text-brand-charcoal font-medium">
                    <span className="text-brand-gray">{item.quantity}x</span>
                    <div className="flex flex-col">
                      <span className="line-clamp-1">{item.name}</span>
                      {item.selectedVariant && <span className="text-xs text-brand-gray">{item.selectedVariant}</span>}
                      {item.selectedAddons && item.selectedAddons.length > 0 && (
                        <span className="text-xs text-brand-gray">+{item.selectedAddons.join(', ')}</span>
                      )}
                    </div>
                  </div>
                  <span className="font-medium text-brand-charcoal shrink-0 ml-2">{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2 text-sm border-t border-brand-charcoal/10 pt-4 mb-4">
              <div className="flex justify-between text-brand-gray">
                <span>Item Total</span>
                <span>{formatCurrency(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-brand-gray">
                <span>Delivery Fee</span>
                <span>{formatCurrency(order.deliveryFee)}</span>
              </div>
              <div className="flex justify-between text-brand-gray">
                <span>Taxes</span>
                <span>{formatCurrency(order.tax)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-brand-green font-medium">
                  <span>Discount</span>
                  <span>-{formatCurrency(order.discount)}</span>
                </div>
              )}
            </div>

            <div className="flex justify-between items-center font-outfit font-bold text-xl border-t border-brand-charcoal/10 pt-4">
              <span>Total</span>
              <span>{formatCurrency(order.total)}</span>
            </div>
          </div>
          
          <Button variant="outline" className="w-full">Need Help?</Button>
        </div>
      </div>
    </div>
  );
}
