import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { IconMinus, IconPlus, IconTrash } from "@tabler/icons-react";
import type { ICartItem } from "../../interfaces/cart";
import {
  clearCart,
  getCart,
  removeCartItem,
  updateCartItem,
} from "../../services/api/cart";
import Container from "../../components/common/Container";
import Breadcrumb from "../../components/common/Breadcrumb";
import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/ErrorState";
import EmptyState from "../../components/common/EmptyState";

function Cart() {
  const [items, setItems] = useState<ICartItem[]>([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  const fetchCart = useCallback(async () => {
    try {
      const response = await getCart();
      setError("");
      setItems(response.data.data.items);
      setTotal(Number(response.data.data.total));
    } catch (err) {
      console.error("Cart API error:", err);
      setError("Unable to load your cart. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  const retryCart = () => {
    setLoading(true);
    void fetchCart();
  };

  useEffect(() => {
    // The request updates state only after its API promise settles.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchCart();
  }, [fetchCart]);

  const updateQuantity = async (item: ICartItem, quantity: number) => {
    if (quantity < 1) return;

    try {
      setUpdatingId(item.id);
      await updateCartItem(item.id, { quantity });
      await fetchCart();
    } catch (err) {
      console.error("Update cart item error:", err);
      setError("Unable to update the cart item.");
    } finally {
      setUpdatingId(null);
    }
  };

  const removeItem = async (item: ICartItem) => {
    try {
      setUpdatingId(item.id);
      await removeCartItem(item.id);
      await fetchCart();
    } catch (err) {
      console.error("Remove cart item error:", err);
      setError("Unable to remove the cart item.");
    } finally {
      setUpdatingId(null);
    }
  };

  const clearItems = async () => {
    try {
      setUpdatingId(-1);
      await clearCart();
      await fetchCart();
    } catch (err) {
      console.error("Clear cart error:", err);
      setError("Unable to clear the cart.");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <Container>
      <div className="py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Shopping Cart" },
          ]}
        />

        <h1 className="mb-6 text-2xl font-bold text-foreground sm:text-3xl">
          Shopping Cart
        </h1>

        {loading ? (
          <LoadingState message="Loading cart..." />
        ) : error ? (
          <ErrorState
            title="Cart Not Available"
            message={error}
            onRetry={retryCart}
          />
        ) : items.length === 0 ? (
          <EmptyState
            icon="IconShoppingBag"
            title="Your Cart Is Empty"
            message="Add some products to your cart and come back."
            actionLabel="Continue Shopping"
            onAction={() => window.location.assign("/shop")}
          />
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
            <div className="space-y-3">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="flex gap-4 rounded-card border border-border bg-surface p-4"
                >
                  <Link
                    to={`/product/${item.slug}`}
                    className="h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-surface-secondary"
                  >
                    {item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                  </Link>

                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/product/${item.slug}`}
                      className="font-semibold text-foreground hover:text-primary"
                    >
                      {item.name}
                    </Link>

                    <p className="mt-1 text-sm font-medium text-primary">
                      ₹{Number(item.price).toLocaleString("en-IN")}
                    </p>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="flex items-center rounded-button border border-border">
                        <button
                          type="button"
                          disabled={updatingId === item.id || item.quantity <= 1}
                          onClick={() => updateQuantity(item, item.quantity - 1)}
                          className="p-2 disabled:opacity-40"
                          aria-label="Decrease quantity"
                        >
                          <IconMinus size={14} />
                        </button>
                        <span className="min-w-8 text-center text-sm">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          disabled={updatingId === item.id}
                          onClick={() => updateQuantity(item, item.quantity + 1)}
                          className="p-2 disabled:opacity-40"
                          aria-label="Increase quantity"
                        >
                          <IconPlus size={14} />
                        </button>
                      </div>

                      <button
                        type="button"
                        disabled={updatingId === item.id}
                        onClick={() => removeItem(item)}
                        className="text-danger disabled:opacity-40"
                        aria-label={`Remove ${item.name}`}
                      >
                        <IconTrash size={18} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}

              <button
                type="button"
                disabled={updatingId === -1}
                onClick={clearItems}
                className="text-sm font-medium text-danger disabled:opacity-40"
              >
                Clear Cart
              </button>
            </div>

            <aside className="h-fit rounded-card border border-border bg-surface p-5">
              <h2 className="text-lg font-semibold text-foreground">
                Order Summary
              </h2>
              <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                <span className="text-sm text-text-secondary">Total</span>
                <span className="text-xl font-bold text-foreground">
                  ₹{total.toLocaleString("en-IN")}
                </span>
              </div>
              <Link
                to="/checkout"
                className="mt-5 flex w-full justify-center rounded-button bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-dark"
              >
                Proceed to Checkout
              </Link>
            </aside>
          </div>
        )}
      </div>
    </Container>
  );
}

export default Cart;
