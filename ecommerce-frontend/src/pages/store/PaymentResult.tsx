import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import type { IOrder } from "../../interfaces/order";
import { getOrder } from "../../services/api/order";
import Container from "../../components/common/Container";
import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/ErrorState";

const PaymentResult = () => {
  const [params] = useSearchParams();
  const orderId = Number(params.get("orderId"));
  const [order, setOrder] = useState<IOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!Number.isInteger(orderId) || orderId <= 0) {
      return;
    }
    getOrder(orderId)
      .then((response) => setOrder(response.data.data))
      .catch((requestError: unknown) => {
        console.error("Unable to load payment result:", requestError);
        setError("Unable to confirm this order. Check your order history.");
      })
      .finally(() => setLoading(false));
  }, [orderId]);

  if (!Number.isInteger(orderId) || orderId <= 0) {
    return (
      <Container>
        <div className="mx-auto max-w-xl py-12">
          <ErrorState title="Order Confirmation Unavailable" message="Order information is missing." />
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="mx-auto max-w-xl py-12">
        {loading ? (
          <LoadingState message="Confirming your order..." />
        ) : error ? (
          <ErrorState title="Order Confirmation Unavailable" message={error} />
        ) : order ? (
          <div className="rounded-card border border-border bg-surface px-6 py-10 text-center">
            <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full text-2xl font-bold ${
              order.payment_status === "paid" ? "bg-success/10 text-success" : "bg-accent text-primary"
            }`}>
              {order.payment_status === "paid" ? "✓" : "!"}
            </div>
            <h1 className="mt-5 text-2xl font-bold text-foreground">
              {order.payment_status === "paid" ? "Order confirmed" : "Payment not confirmed"}
            </h1>
            <p className="mt-2 text-sm leading-6 text-text-secondary">
              {order.payment_status === "paid"
                ? "Your payment was verified and your order has been placed."
                : "Your order is saved, but payment is still pending. Please check the payment status before placing another order."}
            </p>
            <p className="mt-5 font-semibold text-foreground">{order.order_number}</p>
            <p className="mt-1 text-sm text-text-secondary">
              Total: ₹{Number(order.grand_total).toLocaleString("en-IN")}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link to={`/account/orders/${order.id}`} className="rounded-button bg-primary px-5 py-2.5 text-sm font-semibold text-white">
                View Order
              </Link>
              <Link to="/shop" className="rounded-button border border-border px-5 py-2.5 text-sm font-semibold text-foreground">
                Continue Shopping
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </Container>
  );
};

export default PaymentResult;
