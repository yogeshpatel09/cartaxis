import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import type { IOrder } from "../../interfaces/order";
import { cancelOrder, getOrder } from "../../services/api/order";
import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/ErrorState";

const OrderDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<IOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const validOrderId = Number.isInteger(Number(id)) && Number(id) > 0;

  const fetchOrder = useCallback(async () => {
    if (!validOrderId || !id) return;
    try {
      const response = await getOrder(Number(id));
      setError("");
      setOrder(response.data.data);
    } catch (requestError) {
      console.error("Unable to load order:", requestError);
      setError(
        axios.isAxiosError<{ message?: string }>(requestError)
          ? requestError.response?.data?.message ?? "Unable to load this order."
          : "Unable to load this order."
      );
    } finally {
      setLoading(false);
    }
  }, [id, validOrderId]);

  useEffect(() => {
    if (!validOrderId) return;
    // The request updates state only after its API promise settles.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void fetchOrder();
  }, [fetchOrder, validOrderId]);

  const handleCancel = async () => {
    if (!order) return;
    try {
      setBusy(true);
      setError("");
      await cancelOrder(order.id);
      setMessage("Order cancelled.");
      await fetchOrder();
    } catch (requestError) {
      console.error("Unable to cancel order:", requestError);
      setError(
        axios.isAxiosError<{ message?: string }>(requestError)
          ? requestError.response?.data?.message ?? "Unable to cancel this order."
          : "Unable to cancel this order."
      );
    } finally {
      setBusy(false);
    }
  };

  if (!validOrderId) return <ErrorState title="Order Unavailable" message="Invalid order number." />;
  if (loading) return <LoadingState message="Loading order..." />;
  if (error && !order) return <ErrorState title="Order Unavailable" message={error} onRetry={() => { setLoading(true); void fetchOrder(); }} />;
  if (!order) return null;

  return (
    <div>
      <Link to="/account/orders" className="text-sm font-medium text-primary">← All orders</Link>
      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-foreground">{order.order_number}</h2>
          <p className="mt-1 text-sm text-text-secondary">
            Placed {new Date(order.created_at).toLocaleString("en-IN")}
          </p>
        </div>
        <div className="text-right">
          <p className="font-semibold capitalize text-foreground">{order.order_status.replaceAll("_", " ")}</p>
          <p className="mt-1 text-sm capitalize text-text-secondary">Payment: {order.payment_status}</p>
        </div>
      </div>

      {error && <p role="alert" className="mt-4 text-sm text-danger">{error}</p>}
      {message && <p role="status" className="mt-4 text-sm text-success">{message}</p>}

      <div className="mt-6 divide-y divide-border rounded-card border border-border">
        {order.items?.map((item) => (
          <div key={item.id} className="flex justify-between gap-4 p-4">
            <div>
              <p className="font-medium text-foreground">{item.product_name}</p>
              <p className="mt-1 text-sm text-text-secondary">Qty {item.quantity}</p>
            </div>
            <p className="font-medium text-foreground">
              ₹{Number(item.subtotal).toLocaleString("en-IN")}
            </p>
          </div>
        ))}
        <div className="flex justify-between p-4 font-bold text-foreground">
          <span>Order total</span>
          <span>₹{Number(order.grand_total).toLocaleString("en-IN")}</span>
        </div>
      </div>

      <div className="mt-5 rounded-card border border-border p-4">
        <h3 className="font-semibold text-foreground">Delivery address</h3>
        <p className="mt-2 text-sm leading-6 text-text-secondary">
          {order.full_name} · {order.mobile}<br />
          {order.address_line1}{order.address_line2 ? `, ${order.address_line2}` : ""}
          {order.landmark ? `, ${order.landmark}` : ""}<br />
          {order.city}, {order.state} {order.pincode}, {order.country}
        </p>
      </div>

      {order.order_status === "pending" && order.payment_status === "pending" && (
        <button
          type="button"
          disabled={busy}
          onClick={() => void handleCancel()}
          className="mt-5 rounded-button border border-danger px-4 py-2 text-sm font-semibold text-danger disabled:opacity-50"
        >
          {busy ? "Cancelling..." : "Cancel Order"}
        </button>
      )}
    </div>
  );
};

export default OrderDetails;
