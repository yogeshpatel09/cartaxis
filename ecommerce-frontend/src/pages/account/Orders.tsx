import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { IOrder } from "../../interfaces/order";
import { getUserOrders } from "../../services/api/order";
import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/ErrorState";
import EmptyState from "../../components/common/EmptyState";

const Orders = () => {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = useCallback(async () => {
    try {
      const response = await getUserOrders();
      setError("");
      setOrders(response.data.data);
    } catch (requestError) {
      console.error("Unable to load orders:", requestError);
      setError("Unable to load your order history. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  const retryOrders = () => {
    setLoading(true);
    void fetchOrders();
  };

  useEffect(() => {
    // The request updates state only after its API promise settles.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void fetchOrders();
  }, [fetchOrders]);

  return (
    <div>
      <h2 className="text-xl font-bold text-foreground">My Orders</h2>
      <p className="mb-5 mt-1 text-sm text-text-secondary">Your recent purchases and payment status.</p>
      {loading ? (
        <LoadingState message="Loading orders..." />
      ) : error ? (
        <ErrorState title="Orders Unavailable" message={error} onRetry={retryOrders} />
      ) : orders.length === 0 ? (
        <EmptyState
          icon="IconPackage"
          title="No Orders Yet"
          message="Your orders will appear here after you complete checkout."
          actionLabel="Shop Now"
          onAction={() => window.location.assign("/shop")}
        />
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <Link
              key={order.id}
              to={`/account/orders/${order.id}`}
              className="flex flex-wrap items-center justify-between gap-4 rounded-card border border-border p-4 hover:border-primary/50"
            >
              <div>
                <p className="font-semibold text-foreground">{order.order_number}</p>
                <p className="mt-1 text-xs text-text-secondary">
                  {new Date(order.created_at).toLocaleDateString("en-IN")}
                </p>
                <p className="mt-1 text-sm capitalize text-text-secondary">{order.order_status}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-foreground">
                  ₹{Number(order.grand_total).toLocaleString("en-IN")}
                </p>
                <p className="mt-1 text-xs capitalize text-text-secondary">
                  Payment: {order.payment_status}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
