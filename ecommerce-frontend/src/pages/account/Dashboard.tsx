import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { IOrder } from "../../interfaces/order";
import { getUserOrders } from "../../services/api/order";
import { getAddresses } from "../../services/api/address";
import { useAuth } from "../../context/useAuth";
import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/ErrorState";

const Dashboard = () => {
  const { user } = useAuth();
  const [orderCount, setOrderCount] = useState(0);
  const [addressCount, setAddressCount] = useState(0);
  const [recentOrder, setRecentOrder] = useState<IOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadSummary = useCallback(async () => {
    try {
      const [ordersResponse, addressesResponse] = await Promise.all([
        getUserOrders(),
        getAddresses(),
      ]);
      const orders = ordersResponse.data.data;
      setError("");
      setOrderCount(orders.length);
      setRecentOrder(orders[0] ?? null);
      setAddressCount(addressesResponse.data.data.length);
    } catch (requestError) {
      console.error("Unable to load account summary:", requestError);
      setError("Unable to load your account summary.");
    } finally {
      setLoading(false);
    }
  }, []);

  const retrySummary = () => {
    setLoading(true);
    void loadSummary();
  };

  useEffect(() => {
    // The request updates state only after its API promise settles.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadSummary();
  }, [loadSummary]);

  if (loading) return <LoadingState message="Loading account..." />;
  if (error) return <ErrorState title="Account Unavailable" message={error} onRetry={retrySummary} />;

  return (
    <div>
      <h2 className="text-xl font-bold text-foreground">Welcome, {user?.name}</h2>
      <p className="mt-1 text-sm text-text-secondary">
        Review your orders and manage your account details.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Link to="/account/orders" className="rounded-card border border-border p-5 hover:border-primary/50">
          <p className="text-sm text-text-secondary">Orders placed</p>
          <p className="mt-2 text-2xl font-bold text-foreground">{orderCount}</p>
          <span className="mt-2 inline-block text-sm font-medium text-primary">View orders</span>
        </Link>
        <Link to="/account/addresses" className="rounded-card border border-border p-5 hover:border-primary/50">
          <p className="text-sm text-text-secondary">Saved addresses</p>
          <p className="mt-2 text-2xl font-bold text-foreground">{addressCount}</p>
          <span className="mt-2 inline-block text-sm font-medium text-primary">Manage addresses</span>
        </Link>
      </div>
      <div className="mt-7">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="font-semibold text-foreground">Recent order</h3>
          <Link to="/account/orders" className="text-sm font-medium text-primary">All orders</Link>
        </div>
        {recentOrder ? (
          <Link
            to={`/account/orders/${recentOrder.id}`}
            className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-border p-4"
          >
            <div>
              <p className="font-semibold text-foreground">{recentOrder.order_number}</p>
              <p className="mt-1 text-sm capitalize text-text-secondary">{recentOrder.order_status}</p>
            </div>
            <p className="font-semibold text-foreground">
              ₹{Number(recentOrder.grand_total).toLocaleString("en-IN")}
            </p>
          </Link>
        ) : (
          <p className="rounded-card border border-border p-4 text-sm text-text-secondary">
            You have not placed an order yet. <Link to="/shop" className="font-medium text-primary">Start shopping</Link>
          </p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
