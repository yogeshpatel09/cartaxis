import { useMemo, useState } from "react";
import type { IProduct } from "./ProductCard";
import Container from "../common/Container";
import Icon from "../ui/Icon";
import ProductCard from "./ProductCard";

const products: IProduct[] = [
  {
    id: "1",
    name: "Premium Handmade Crochet Blanket",
    slug: "handmade-crochet-blanket",
    image: "/assets/products/crochet-blanket.jpg",
    price: 2499,
    originalPrice: 3299,
    rating: 4.8,
    reviews: 236,
    category: "Home & Living",
  },
  {
    id: "2",
    name: "Wireless Noise Cancelling Headphones",
    slug: "wireless-headphones",
    image: "/assets/products/headphones.jpg",
    price: 3999,
    originalPrice: 5499,
    rating: 4.6,
    reviews: 1200,
    category: "Electronics",
  },
  {
    id: "3",
    name: "Smart Watch Series 8",
    slug: "smart-watch-series-8",
    image: "/assets/products/smart-watch.jpg",
    price: 4999,
    originalPrice: 6999,
    rating: 4.7,
    reviews: 890,
    category: "Electronics",
    isNew: true,
  },
  {
    id: "4",
    name: "Crochet Tote Bag",
    slug: "crochet-tote-bag",
    image: "/assets/products/crochet-tote-bag.jpg",
    price: 1299,
    originalPrice: 1799,
    rating: 4.9,
    reviews: 312,
    category: "Fashion",
  },
  {
    id: "5",
    name: "Classic Casual Cotton Shirt",
    slug: "casual-cotton-shirt",
    image: "/assets/products/cotton-shirt.jpg",
    price: 999,
    originalPrice: 1499,
    rating: 4.5,
    reviews: 156,
    category: "Fashion",
    isNew: true,
  },
  {
    id: "6",
    name: "Premium Cushion Cover",
    slug: "premium-cushion-cover",
    image: "/assets/products/cushion-cover.jpg",
    price: 599,
    originalPrice: 899,
    rating: 4.6,
    reviews: 98,
    category: "Home & Living",
  },
  {
    id: "7",
    name: "Daily Skincare Essentials",
    slug: "skincare-essentials",
    image: "/assets/products/skincare.jpg",
    price: 899,
    originalPrice: 1199,
    rating: 4.7,
    reviews: 421,
    category: "Beauty",
  },
  {
    id: "8",
    name: "Premium Teddy Bear",
    slug: "premium-teddy-bear",
    image: "/assets/products/teddy-bear.jpg",
    price: 799,
    originalPrice: 999,
    rating: 4.8,
    reviews: 175,
    category: "Toys",
    isNew: true,
  },
];

const filters = [
  "All",
  "Fashion",
  "Electronics",
  "Home & Living",
  "Beauty",
  "Toys",
];

interface ITrendingProductsProps {
  onAddToCart?: (product: IProduct) => void;
  onWishlist?: (product: IProduct) => void;
}

const TrendingProducts = ({
  onAddToCart,
  onWishlist,
}: ITrendingProductsProps) => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProducts = useMemo(() => {
    if (activeFilter === "All") return products;

    return products.filter(
      (product) => product.category === activeFilter
    );
  }, [activeFilter]);

  return (
    <section className="py-10 sm:py-14">
      <Container>
        {/* Section Heading */}
        <div className="mb-7 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Handpicked for you
            </p>

            <h2 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
              Trending Now
            </h2>

            <p className="mt-2 text-sm text-text-secondary">
              Discover products everyone's loving.
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  activeFilter === filter
                    ? "bg-primary text-white"
                    : "bg-surface-secondary text-text-secondary hover:bg-accent hover:text-primary"
                }`}
              >
                {filter}
              </button>
            ))}

            <a
              href="/shop"
              className="ml-auto hidden items-center gap-1 px-2 text-sm font-semibold text-primary hover:text-primary-dark lg:flex"
            >
              View All
              <Icon name="IconArrowRight" size={17} />
            </a>
          </div>
        </div>

        {/* Products */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onWishlist={onWishlist}
              />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center text-sm text-text-secondary">
            No products found in this category.
          </div>
        )}

        <a
          href="/shop"
          className="mt-7 flex items-center justify-center gap-2 text-sm font-semibold text-primary lg:hidden"
        >
          View All Products
          <Icon name="IconArrowRight" size={17} />
        </a>
      </Container>
    </section>
  );
};

export default TrendingProducts;