import { useState } from "react";
import { Link } from "react-router-dom";
import Badge from "../ui/Badge";
import Icon from "../ui/Icon";
import type { IProduct } from "../../interfaces/product";

interface IProductCardProps {
  product: IProduct;
  onAddToCart?: (product: IProduct) => void;
  onWishlist?: (product: IProduct) => void;
}

const ProductCard = ({
  product,
  onAddToCart,
  onWishlist,
}: IProductCardProps) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const price = Number(product.price);
  const originalPrice = Number(product.compare_at_price);

  const discount =
    originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0;

  const handleWishlist = () => {
    setIsWishlisted((current) => !current);
    onWishlist?.(product);
  };

  return (
    <article className="group min-w-0 overflow-hidden rounded-card border border-border/80 bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-surface-secondary">
        <Link
          to={`/product/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="flex h-full w-full items-center justify-center"
        >
          {product.image_url ? (
            <img src={product.image_url} alt="" />
          ):(<Icon
            name="IconPhoto"
            size={48}
            strokeWidth={1.2}
            className="text-text-muted"
          />)}
        </Link>

        {/* Product Badges */}
        <div className="absolute left-3 top-3 flex flex-col items-start gap-2">
          {discount > 0 && (
            <Badge variant="danger">{discount}% OFF</Badge>
          )}
        </div>

        {/* Wishlist */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={
            isWishlisted ? "Remove from wishlist" : "Add to wishlist"
          }
          aria-pressed={isWishlisted}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-foreground shadow-sm transition-colors hover:text-danger"
        >
          <Icon
            name={isWishlisted ? "IconHeartFilled" : "IconHeart"}
            size={19}
            className={isWishlisted ? "text-danger" : ""}
          />
        </button>
      </div>

      {/* Product Details */}
      <div className="p-3 sm:p-4">
        {product.slug && (
          <p className="mb-1 text-[11px] font-medium uppercase tracking-wide text-text-muted">
            {product.slug}
          </p>
        )}

        <Link to={`/product/${product.slug}`}>
          <h3 className="line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-foreground transition-colors hover:text-primary">
            {product.name}
          </h3>
        </Link>

        {/* Price */}
        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-base font-bold text-foreground">
            ₹{price.toLocaleString("en-IN")}
          </span>

          {discount > 0 && (
            <>
              <span className="text-xs text-text-muted line-through">
                ₹{originalPrice.toLocaleString("en-IN")}
              </span>

              <span className="text-xs font-semibold text-success">
                {discount}% off
              </span>
            </>
          )}
        </div>

        {/* Stock */}
        <p
          className={`mt-2 text-xs ${
            product.stock_quantity > 0
              ? "text-success"
              : "text-danger"
          }`}
        >
          {product.stock_quantity > 0
            ? `${product.stock_quantity} in stock`
            : "Out of stock"}
        </p>

        {/* Add to Cart */}
        <button
          type="button"
          disabled={product.stock_quantity <= 0}
          onClick={() => onAddToCart?.(product)}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-button border border-primary/40 px-3 py-2.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
        >
          <Icon name="IconShoppingCart" size={17} />
          Add to Cart
        </button>
      </div>
    </article>
  );
};

export default ProductCard;