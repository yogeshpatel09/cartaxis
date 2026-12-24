
import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { IconShoppingCart, IconMinus, IconPlus, IconArrowLeft } from "@tabler/icons-react";
import type { IProduct } from "../../interfaces/product";
import { getProduct, getProducts } from "../../services/api/product";
import Container from "../../components/common/Container";
import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/ErrorState";
import EmptyState from "../../components/common/EmptyState";
import Breadcrumb from "../../components/common/Breadcrumb";
import { addToCart } from "../../services/api/cart";
import { useAuth } from "../../context/useAuth";


const ProductDetails = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  const [product, setProduct] = useState<IProduct | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [addingToCart, setAddingToCart] = useState(false);
  const [cartMessage, setCartMessage] = useState("");

  const fetchProduct = useCallback(async () => {
    if (!slug) return;

    try {
      const productsResponse = await getProducts();
      setError("");

      const matchedProduct = productsResponse.data.data.find(
        (item) => item.slug === slug && item.is_active
      );

      if (!matchedProduct) {
        setProduct(null);
        return;
      }

      const productResponse = await getProduct(matchedProduct.id);

      setProduct(productResponse.data.data);
    } catch (err) {
      console.error("Product details API error:", err);
      setError("Unable to load product details. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    // The request updates state only after its API promise settles.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProduct();
  }, [fetchProduct]);

  const handleAddToCart = async () => {
    if (!product) return;
    if (!isAuthenticated) {
      navigate("/login", { state: { from: location } });
      return;
    }

    try {
      setAddingToCart(true);
      setCartMessage("");

      await addToCart({
        product_id: product.id,
        quantity,
      });

      setCartMessage("Product added to cart successfully.");
    } catch (err) {
      console.error("Add to cart error:", err);
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        navigate("/login", { state: { from: location } });
        return;
      }
      setCartMessage("Unable to add product. Please login and try again.");
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return (
      <Container>
        <div className="py-10">
          <LoadingState message="Loading product details..." />
        </div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <div className="py-10">
          <ErrorState
            title="Product Not Available"
            message={error}
            onRetry={fetchProduct}
          />
        </div>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container>
        <div className="py-10">
          <EmptyState
            icon="IconShoppingBag"
            title="Product Not Found"
            message="This product may have been removed or is no longer available."
            actionLabel="Continue Shopping"
            onAction={() => window.location.assign("/shop")}
          />
        </div>
      </Container>
    );
  }

  const price = Number(product.price);
  const comparePrice = Number(product.compare_at_price);
  const hasDiscount = comparePrice > price;
  const discount = hasDiscount
    ? Math.round(((comparePrice - price) / comparePrice) * 100)
    : 0;
  const primaryImage = product.images?.[0]?.image_url ?? product.image_url;

  return (
    <Container>
      <div className="py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            { label: product.slug, href: `/category/${product.category_id}` },
            { label: product.name },
          ]}
        />

        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
          {/* Product Image */}
          <div className="overflow-hidden rounded-card border border-border bg-surface-secondary">
            <div className="flex aspect-square items-center justify-center">
              {primaryImage ? (
                <img
                  src={primaryImage}
                  alt={product.name}
                  className="h-full w-full object-contain"
                />
              ) : (
                <IconShoppingCart size={72} stroke={1} className="text-text-muted" />
              )}
            </div>
          </div>

          {/* Product Information */}
          <div className="flex flex-col">
            <p className="text-sm font-medium text-primary">
              {product.slug}
            </p>

            <h1 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
              {product.name}
            </h1>

            {product.sku && (
              <p className="mt-2 text-xs text-text-muted">
                SKU: {product.sku}
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="text-2xl font-bold text-foreground">
                ₹{price.toLocaleString("en-IN")}
              </span>

              {hasDiscount && (
                <>
                  <span className="text-base text-text-muted line-through">
                    ₹{comparePrice.toLocaleString("en-IN")}
                  </span>
                  <span className="rounded-md bg-accent px-2 py-1 text-xs font-semibold text-primary">
                    {discount}% OFF
                  </span>
                </>
              )}
            </div>

            <div className="mt-5 border-y border-border py-4">
              <p className={`text-sm font-medium ${
                product.stock_quantity > 0 ? "text-success" : "text-danger"
              }`}>
                {product.stock_quantity > 0
                  ? `${product.stock_quantity} items available`
                  : "Out of Stock"}
              </p>
            </div>

            {product.description && (
              <div className="mt-5">
                <h2 className="mb-2 text-base font-semibold text-foreground">
                  Product Description
                </h2>
                <p className="text-sm leading-7 text-text-secondary">
                  {product.description}
                </p>
              </div>
            )}

            {product.stock_quantity > 0 && (
              <div className="mt-7">
                <p className="mb-3 text-sm font-medium text-foreground">
                  Quantity
                </p>

                <div className="flex items-center gap-4">
                  <div className="flex items-center rounded-button border border-border">
                    <button
                      type="button"
                      disabled={quantity <= 1}
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="p-3 disabled:opacity-40"
                    >
                      <IconMinus size={16} />
                    </button>

                    <span className="min-w-10 text-center text-sm font-semibold">
                      {quantity}
                    </span>

                    <button
                      type="button"
                      disabled={quantity >= product.stock_quantity}
                      onClick={() =>
                        setQuantity((q) => Math.min(product.stock_quantity, q + 1))
                      }
                      className="p-3 disabled:opacity-40"
                    >
                      <IconPlus size={16} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={addingToCart}
                    className="flex flex-1 items-center justify-center gap-2 rounded-button bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <IconShoppingCart size={19} />
                    {addingToCart ? "Adding..." : "Add to Cart"}
                  </button>
                </div>

                {cartMessage && (
                  <p className="mt-3 text-sm text-text-secondary" role="status">
                    {cartMessage}
                  </p>
                )}
              </div>
            )}

            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-dark"
            >
              <IconArrowLeft size={17} />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default ProductDetails;
