import Container from "../common/Container";
import Icon from "../ui/Icon";

const categories = [
  {
    id: "1",
    name: "Fashion",
    slug: "fashion",
    image: "/assets/categories/fashion.jpg",
    icon: "IconShirt",
  },
  {
    id: "2",
    name: "Electronics",
    slug: "electronics",
    image: "/assets/categories/electronics.jpg",
    icon: "IconDeviceLaptop",
  },
  {
    id: "3",
    name: "Home & Living",
    slug: "home-living",
    image: "/assets/categories/home-living.jpg",
    icon: "IconArmchair",
  },
  {
    id: "4",
    name: "Beauty & Personal Care",
    slug: "beauty",
    image: "/assets/categories/beauty.jpg",
    icon: "IconBottle",
  },
  {
    id: "5",
    name: "Toys & Games",
    slug: "toys-games",
    image: "/assets/categories/toys.jpg",
    icon: "IconPuzzle",
  },
  {
    id: "6",
    name: "Sports & Fitness",
    slug: "sports-fitness",
    image: "/assets/categories/sports.jpg",
    icon: "IconBarbell",
  },
  {
    id: "7",
    name: "Books & Stationery",
    slug: "books-stationery",
    image: "/assets/categories/books.jpg",
    icon: "IconBooks",
  },
];

const CategorySection = () => {
  return (
    <section className="py-8 sm:py-10">
      <Container>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Explore our collection
            </p>

            <h2 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
              Shop by Category
            </h2>
          </div>

          <a
            href="/categories"
            className="hidden items-center gap-1 text-sm font-semibold text-primary hover:text-primary-dark sm:flex"
          >
            View All Categories
            <Icon name="IconArrowRight" size={17} />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {categories.map((category) => (
            <a
              key={category.id}
              href={`/category/${category.slug}`}
              className="group overflow-hidden rounded-card border border-transparent bg-surface-secondary transition-all hover:border-border hover:bg-surface hover:shadow-sm"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex min-h-[58px] items-center justify-center px-2 py-3 text-center">
                <h3 className="text-xs font-semibold leading-5 text-foreground transition-colors group-hover:text-primary sm:text-sm">
                  {category.name}
                </h3>
              </div>
            </a>
          ))}

          {/* More Categories */}
          <a
            href="/categories"
            className="flex aspect-square flex-col items-center justify-center gap-3 rounded-card border border-dashed border-primary/40 bg-accent/50 text-primary transition-colors hover:bg-accent"
          >
            <Icon name="IconCategory2" size={30} strokeWidth={1.6} />
            <span className="text-xs font-semibold">More Categories</span>
          </a>
        </div>

        <a
          href="/categories"
          className="mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-primary sm:hidden"
        >
          View All Categories
          <Icon name="IconArrowRight" size={17} />
        </a>
      </Container>
    </section>
  );
};

export default CategorySection;