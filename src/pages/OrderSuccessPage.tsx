import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { CheckCircle2, Package, MapPin, Receipt, ArrowRight } from "lucide-react";
import { orderService } from "@/services/order.service";
import { Order } from "@/types";
import { Button } from "@/components/ui/Button";
import { formatCurrency } from "@/lib/utils";

export default function OrderSuccessPage() {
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
        <Button onClick={() => navigate('/')}>Go to Home</Button>
      </div>
    );
  }

  const orderDate = new Date(order.createdAt).toLocaleDateString("en-US", {
    weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: 'numeric'
  });

  const estimatedTime = order.estimatedDeliveryTime ? new Date(order.estimatedDeliveryTime).toLocaleTimeString("en-US", {
    hour: 'numeric', minute: 'numeric'
  }) : "TBD";

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-6 py-12 md:py-20">
      <div className="bg-white rounded-3xl border border-brand-charcoal/10 shadow-xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-brand-green/10 p-8 md:p-12 text-center flex flex-col items-center border-b border-brand-charcoal/5">
          <div className="w-20 h-20 bg-brand-green rounded-full flex items-center justify-center text-white shadow-lg mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h1 className="text-3xl md:text-4xl font-outfit font-bold text-brand-charcoal mb-4">Order Placed Successfully!</h1>
          <p className="text-brand-gray text-lg mb-2">Thank you for choosing Madras Table.</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-sm font-semibold text-brand-gray uppercase tracking-wider">Order ID</span>
            <span className="bg-white px-3 py-1 rounded-full text-brand-charcoal font-bold text-sm shadow-sm">{order.id}</span>
          </div>
        </div>

        {/* Info Cards */}
        <div className="p-6 md:p-10 flex flex-col gap-8">
          
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-brand-lightgray p-5 rounded-2xl flex items-start gap-4">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm text-brand-saffron">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-brand-gray font-semibold mb-1">Estimated Delivery</p>
                <p className="font-outfit font-bold text-xl text-brand-charcoal">{estimatedTime}</p>
                <Link to={`/orders/${order.id}`} className="text-brand-saffron text-sm font-semibold mt-2 inline-flex items-center hover:underline">
                  Track Order <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>

            <div className="bg-brand-lightgray p-5 rounded-2xl flex items-start gap-4">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm text-brand-saffron">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-brand-gray font-semibold mb-1">Delivering To</p>
                <p className="font-bold text-brand-charcoal line-clamp-1">{order.deliveryAddress.fullName}</p>
                <p className="text-brand-gray text-sm line-clamp-2">{order.deliveryAddress.houseNumber}, {order.deliveryAddress.street}, {order.deliveryAddress.area}</p>
              </div>
            </div>
          </div>

          <div className="h-px bg-brand-charcoal/10 w-full" />

          {/* Receipt */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Receipt className="w-6 h-6 text-brand-gray" />
              <h3 className="text-xl font-outfit font-bold text-brand-charcoal">Order Details</h3>
            </div>
            
            <p className="text-brand-gray text-sm mb-6">{orderDate}</p>

            <div className="flex flex-col gap-4 mb-6">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-brand-charcoal">
                      <span className="text-brand-gray mr-2">{item.quantity}x</span> 
                      {item.name}
                    </p>
                    {(item.selectedVariant || (item.selectedAddons && item.selectedAddons.length > 0)) && (
                      <p className="text-sm text-brand-gray mt-1 ml-6">
                        {[item.selectedVariant, ...(item.selectedAddons || [])].filter(Boolean).join(", ")}
                      </p>
                    )}
                  </div>
                  <span className="font-medium text-brand-charcoal">{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-brand-charcoal/10 pt-4 flex flex-col gap-2 text-sm text-brand-gray">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatCurrency(order.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span>{order.deliveryFee === 0 ? "Free" : formatCurrency(order.deliveryFee)}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes</span>
                <span>{formatCurrency(order.tax)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-brand-green">
                  <span>Discount</span>
                  <span>-{formatCurrency(order.discount)}</span>
                </div>
              )}
            </div>

            <div className="border-t border-brand-charcoal/10 mt-4 pt-4 flex justify-between items-center text-lg">
              <span className="font-outfit font-bold text-brand-charcoal">Total Paid</span>
              <span className="font-outfit font-bold text-brand-charcoal">{formatCurrency(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="bg-brand-lightgray p-6 text-center border-t border-brand-charcoal/5 flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="outline" className="w-full sm:w-auto" onClick={() => navigate('/menu')}>Order Again</Button>
          <Button className="w-full sm:w-auto" onClick={() => navigate(`/orders/${order.id}`)}>Track Order</Button>
        </div>
      </div>
    </div>
  );
}
