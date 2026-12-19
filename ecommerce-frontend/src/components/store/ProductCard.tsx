import { useState } from "react";
import Badge from "../ui/Badge";
import Icon from "../ui/Icon";


export interface IProduct {
  id: string;
  name: string;
  slug: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating?: number;
  reviews?: number;
  isNew?: boolean;
  category?: string;
}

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

  const discount =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) /
            product.originalPrice) *
            100
        )
      : 0;

  const handleWishlist = () => {
    setIsWishlisted((current) => !current);
    onWishlist?.(product);
  };

  return (
    <article className="group min-w-0 overflow-hidden rounded-card border border-border/80 bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-surface-secondary">
        <a
          href={`/product/${product.slug}`}
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </a>

        {/* Product Badges */}
        <div className="absolute left-3 top-3 flex flex-col items-start gap-2">
          {product.isNew && (
            <Badge variant="success">New Arrival</Badge>
          )}

          {discount > 0 && (
            <Badge variant="danger">{discount}% OFF</Badge>
          )}
        </div>

        {/* Wishlist */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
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
        {product.category && (
          <p className="mb-1 text-[11px] font-medium uppercase tracking-wide text-text-muted">
            {product.category}
          </p>
        )}

        <a href={`/product/${product.slug}`}>
          <h3 className="line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-foreground transition-colors hover:text-primary">
            {product.name}
          </h3>
        </a>

        {/* Rating */}
        {product.rating !== undefined && (
          <div className="mt-2 flex items-center gap-1.5 text-xs">
            <Icon
              name="IconStarFilled"
              size={14}
              className="text-warning"
            />
            <span className="font-semibold text-foreground">
              {product.rating.toFixed(1)}
            </span>

            {product.reviews !== undefined && (
              <span className="text-text-muted">
                ({product.reviews.toLocaleString("en-IN")})
              </span>
            )}
          </div>
        )}

        {/* Price */}
        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-base font-bold text-foreground">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          {product.originalPrice && (
            <span className="text-xs text-text-muted line-through">
              ₹{product.originalPrice.toLocaleString("en-IN")}
            </span>
          )}

          {discount > 0 && (
            <span className="text-xs font-semibold text-success">
              {discount}% off
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <button
          type="button"
          onClick={() => onAddToCart?.(product)}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-button border border-primary/40 px-3 py-2.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-white sm:text-sm"
        >
          <Icon name="IconShoppingCart" size={17} />
          Add to Cart
        </button>
      </div>
    </article>
  );
};

export default ProductCard;