import { useCallback, useEffect, useState } from "react";
import type { IProduct } from "../../interfaces/product";
import { getProducts } from "../../services/api/product";
import Container from "../../components/common/Container";
import Breadcrumb from "../../components/common/Breadcrumb";
import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/ErrorState";
import ProductCard from "../../components/store/ProductCard";
import EmptyState from "../../components/common/EmptyState";

const Shop = () => {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getProducts();

      setProducts(
        response.data.data.filter((product:IProduct) => product.is_active)
      );
    } catch (err) {
      console.error("Products API error:", err);
      setError("Unable to load products. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <Container>
      <div className="py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Shop" },
          ]}
        />

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
            Shop All Products
          </h1>
          <p className="mt-2 text-sm text-text-secondary">
            Explore our complete collection of products.
          </p>
        </div>

        {loading ? (
          <LoadingState type="grid" count={12} />
        ) : error ? (
          <ErrorState
            title="Products Not Available"
            message={error}
            onRetry={fetchProducts}
          />
        ) : products.length > 0 ? (
          <>
            <p className="mb-4 text-sm text-text-secondary">
              Showing {products.length} products
            </p>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        ) : (
          <EmptyState
            icon="IconShoppingBag"
            title="No Products Found"
            message="There are currently no products available."
          />
        )}
      </div>
    </Container>
  );
};

export default Shop;