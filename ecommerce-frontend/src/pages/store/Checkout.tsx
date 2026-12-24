import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import type { IAddress } from "../../interfaces/address";
import type { ICartItem } from "../../interfaces/cart";
import type { IRazorpayCheckoutResult } from "../../interfaces/payment";
import {
  getAddresses,
} from "../../services/api/address";
import { getCart } from "../../services/api/cart";
import { createOrder, getOrder } from "../../services/api/order";
import { createPaymentOrder, verifyPayment } from "../../services/api/payment";
import { useAuth } from "../../context/useAuth";
import Container from "../../components/common/Container";
import Breadcrumb from "../../components/common/Breadcrumb";
import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/ErrorState";

interface RazorpayFailure {
  error?: {
    description?: string;
    reason?: string;
  };
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: { name: string; email: string; contact: string };
  handler: (result: IRazorpayCheckoutResult) => void | Promise<void>;
  modal: { ondismiss: () => void };
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => {
      open: () => void;
      on: (event: "payment.failed", handler: (response: RazorpayFailure) => void) => void;
    };
  }
}

const loadRazorpay = async () => {
  if (window.Razorpay) return;

  await new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Unable to load Razorpay checkout."));
    document.body.appendChild(script);
  });

  if (!window.Razorpay) {
    throw new Error("Razorpay checkout did not initialize.");
  }
};

const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [addresses, setAddresses] = useState<IAddress[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(null);
  const [items, setItems] = useState<ICartItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [error, setError] = useState("");
  const [createdOrderId, setCreatedOrderId] = useState<number | null>(null);
  const [notice, setNotice] = useState("");

  const loadCheckout = useCallback(async () => {
    try {
      const [addressResponse, cartResponse] = await Promise.all([
        getAddresses(),
        getCart(),
      ]);
      const savedAddresses = addressResponse.data.data;
      const cart = cartResponse.data.data;
      setError("");
      setAddresses(savedAddresses);
      setSelectedAddressId((current) =>
        current && savedAddresses.some((address) => address.id === current)
          ? current
          : savedAddresses.find((address) => address.is_default)?.id ??
            savedAddresses[0]?.id ??
            null
      );
      setItems(cart.items);
      setTotal(Number(cart.total));
    } catch (requestError) {
      console.error("Unable to load checkout:", requestError);
      setError("Unable to load your addresses and cart. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  const retryCheckout = () => {
    setLoading(true);
    void loadCheckout();
  };

  useEffect(() => {
    // The request updates state only after its API promise settles.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadCheckout();
  }, [loadCheckout]);

  const placeOrder = async () => {
    if (!selectedAddressId) {
      setError("Select or add a delivery address before continuing.");
      return;
    }
    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    try {
      setPlacingOrder(true);
      setError("");
      setNotice("");
      await loadRazorpay();

      const order = createdOrderId
        ? (await getOrder(createdOrderId)).data.data
        : (await createOrder({
            address_id: selectedAddressId,
            payment_method: "razorpay",
          })).data.data;
      setCreatedOrderId(order.id);

      const paymentResponse = await createPaymentOrder({ order_id: order.id });
      const paymentOrder = paymentResponse.data.data;
      const Razorpay = window.Razorpay;
      if (!Razorpay) throw new Error("Razorpay checkout is unavailable.");
      if (!paymentOrder.key_id || !paymentOrder.razorpay_order_id) {
        throw new Error("Payment service returned incomplete checkout details.");
      }
      const selectedAddress = addresses.find((address) => address.id === selectedAddressId);

      const checkout = new Razorpay({
        key: paymentOrder.key_id,
        amount: paymentOrder.amount,
        currency: paymentOrder.currency,
        name: "CartAxis",
        description: `Payment for ${order.order_number}`,
        order_id: paymentOrder.razorpay_order_id,
        prefill: {
          name: selectedAddress?.full_name ?? user?.name ?? "",
          email: user?.email ?? "",
          contact: selectedAddress?.mobile ?? user?.mobile ?? "",
        },
        handler: async (result) => {
          try {
            const verification = await verifyPayment(result);
            if (verification.data.payment_status !== "captured") {
              setNotice("Payment is not yet confirmed. Check your order status before retrying.");
              return;
            }
            navigate(`/payment/result?orderId=${order.id}`, { replace: true });
          } catch (requestError) {
            console.error("Payment verification failed:", requestError);
            setError(
              axios.isAxiosError<{ message?: string }>(requestError)
                ? requestError.response?.data?.message ?? "Payment verification failed."
                : "Payment verification failed."
            );
          } finally {
            setPlacingOrder(false);
          }
        },
        modal: {
          ondismiss: () => {
            setPlacingOrder(false);
            setNotice("Payment was not completed. Your pending order is saved in order history.");
          },
        },
      });
      checkout.on("payment.failed", (failure) => {
        setPlacingOrder(false);
        setError(failure.error?.description ?? "Payment failed. Please check your order history.");
      });
      checkout.open();
    } catch (requestError) {
      console.error("Unable to start checkout:", requestError);
      setError(
        axios.isAxiosError<{ message?: string }>(requestError)
          ? requestError.response?.data?.message ?? "Unable to start payment. Please try again."
          : requestError instanceof Error
            ? requestError.message
            : "Unable to start payment. Please try again."
      );
      setPlacingOrder(false);
    }
  };

  if (loading) {
    return <Container><div className="py-8"><LoadingState message="Preparing checkout..." /></div></Container>;
  }

  if (error && addresses.length === 0 && items.length === 0) {
    return (
      <Container>
        <div className="py-8">
          <ErrorState title="Checkout Unavailable" message={error} onRetry={retryCheckout} />
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="py-8">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Cart", href: "/cart" }, { label: "Checkout" }]} />
        <h1 className="mb-6 text-2xl font-bold text-foreground sm:text-3xl">Checkout</h1>
        {error && <p role="alert" className="mb-4 rounded-lg bg-danger/10 p-3 text-sm text-danger">{error}</p>}
        {notice && <p role="status" className="mb-4 rounded-lg bg-accent p-3 text-sm text-foreground">{notice}</p>}
        {createdOrderId && (
          <p className="mb-4 text-sm text-text-secondary">
            Order created. <Link to={`/account/orders/${createdOrderId}`} className="font-medium text-primary">View order</Link>
          </p>
        )}

        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <section>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-foreground">Delivery address</h2>
              <Link
                to="/account/addresses/new"
                state={{ from: location.pathname }}
                className="text-sm font-medium text-primary"
              >
                Add address
              </Link>
            </div>
            {addresses.length === 0 ? (
              <div className="rounded-card border border-border p-5 text-sm text-text-secondary">
                Add a delivery address to continue.{" "}
                <Link
                  to="/account/addresses/new"
                  state={{ from: location.pathname }}
                  className="font-semibold text-primary"
                >
                  Add address
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {addresses.map((address) => (
                  <label
                    key={address.id}
                    className={`flex cursor-pointer gap-3 rounded-card border p-4 ${
                      selectedAddressId === address.id ? "border-primary bg-primary/5" : "border-border"
                    }`}
                  >
                    <input
                      type="radio"
                      name="delivery-address"
                      checked={selectedAddressId === address.id}
                      onChange={() => setSelectedAddressId(address.id)}
                    />
                    <span className="text-sm leading-6 text-text-secondary">
                      <strong className="text-foreground">{address.full_name} · {address.mobile}</strong><br />
                      {address.address_line1}{address.address_line2 ? `, ${address.address_line2}` : ""}<br />
                      {address.city}, {address.state} {address.pincode}, {address.country}
                    </span>
                  </label>
                ))}
              </div>
            )}
          </section>

          <aside className="h-fit rounded-card border border-border p-5">
            <h2 className="text-lg font-semibold text-foreground">Order summary</h2>
            <div className="mt-4 space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between gap-3 text-sm">
                  <span className="text-text-secondary">{item.name} × {item.quantity}</span>
                  <span className="font-medium text-foreground">₹{Number(item.subtotal).toLocaleString("en-IN")}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-between border-t border-border pt-4 font-bold text-foreground">
              <span>Total</span><span>₹{total.toLocaleString("en-IN")}</span>
            </div>
            <p className="mt-2 text-xs text-text-muted">Secure payment powered by Razorpay.</p>
            <button
              type="button"
              onClick={() => void placeOrder()}
              disabled={placingOrder || items.length === 0 || !selectedAddressId}
              className="mt-5 w-full rounded-button bg-primary px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {placingOrder ? "Starting payment..." : "Place Order & Pay"}
            </button>
            {items.length === 0 && <p className="mt-3 text-center text-xs text-text-secondary">Your cart is empty.</p>}
          </aside>
        </div>
      </div>
    </Container>
  );
};

export default Checkout;
