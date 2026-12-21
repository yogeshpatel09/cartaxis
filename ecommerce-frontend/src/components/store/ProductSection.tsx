import { Link } from "react-router-dom";
import Container from "../common/Container";
import Icon from "../ui/Icon";
import ProductCard from "./ProductCard";
import type { IProduct } from "../../interfaces/product";

interface IProductSectionProps {
  products: IProduct[];
  loading?: boolean;
  onAddToCart?: (product: IProduct) => void;
  onWishlist?: (product: IProduct) => void;
}

const ProductSection = ({
  products,
  loading = false,
  onAddToCart,
  onWishlist,
}: IProductSectionProps) => {
  const activeProducts = products.filter(
    (product) => product.is_active
  );

  return (
    <section className="py-8 sm:py-10">
      <Container>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Handpicked for you
            </p>

            <h2 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
              Trending Products
            </h2>
          </div>

          <Link
            to="/shop"
            className="hidden items-center gap-1 text-sm font-semibold text-primary hover:text-primary-dark sm:flex"
          >
            View All Products
            <Icon name="IconArrowRight" size={17} />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse overflow-hidden rounded-card bg-surface"
              >
                <div className="aspect-square bg-border" />
                <div className="space-y-3 p-4">
                  <div className="h-3 w-1/3 rounded bg-border" />
                  <div className="h-4 w-3/4 rounded bg-border" />
                  <div className="h-4 w-1/2 rounded bg-border" />
                </div>
              </div>
            ))}
          </div>
        ) : activeProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {activeProducts.slice(0, 8).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onWishlist={onWishlist}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-card border border-border bg-surface p-8 text-center">
            <p className="text-sm text-text-secondary">
              No products available right now.
            </p>
          </div>
        )}

        <Link
          to="/shop"
          className="mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-primary sm:hidden"
        >
          View All Products
          <Icon name="IconArrowRight" size={17} />
        </Link>
      </Container>
    </section>
  );
};

export default ProductSection;