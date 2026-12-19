import { Link } from "react-router-dom";
import Container from "../common/Container";
import Icon from "../ui/Icon";
import type { ICategory } from "../../interfaces/category";

interface CategorySectionProps {
  categories: ICategory[];
  loading?: boolean;
}

const CategorySection = ({
  categories,
  loading = false,
}: CategorySectionProps) => {
  const activeCategories = categories.filter(
    (category) => category.is_active
  );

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

          <Link
            to="/categories"
            className="hidden items-center gap-1 text-sm font-semibold text-primary hover:text-primary-dark sm:flex"
          >
            View All Categories
            <Icon name="IconArrowRight" size={17} />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {Array.from({ length: 7 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse overflow-hidden rounded-card bg-surface-secondary"
              >
                <div className="aspect-square bg-border" />
                <div className="p-4">
                  <div className="mx-auto h-3 w-20 rounded bg-border" />
                </div>
              </div>
            ))}
          </div>
        ) : activeCategories.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {activeCategories.map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.id}`}
                className="group overflow-hidden rounded-card border border-transparent bg-surface-secondary transition-all hover:border-border hover:bg-surface hover:shadow-sm"
              >
                <div className="aspect-square overflow-hidden">
                  {category.image_url ? (
                    <img
                      src={category.image_url}
                      alt={category.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-accent">
                      <Icon
                        name="IconCategory"
                        size={36}
                        className="text-primary"
                      />
                    </div>
                  )}
                </div>

                <div className="flex min-h-[58px] items-center justify-center px-2 py-3 text-center">
                  <h3 className="text-xs font-semibold leading-5 text-foreground transition-colors group-hover:text-primary sm:text-sm">
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}

            <Link
              to="/categories"
              className="flex aspect-square flex-col items-center justify-center gap-3 rounded-card border border-dashed border-primary/40 bg-accent/50 text-primary transition-colors hover:bg-accent"
            >
              <Icon name="IconCategory2" size={30} strokeWidth={1.6} />
              <span className="text-xs font-semibold">More Categories</span>
            </Link>
          </div>
        ) : (
          <div className="rounded-card border border-border bg-surface p-8 text-center">
            <p className="text-sm text-text-secondary">
              No categories available right now.
            </p>
          </div>
        )}

        <Link
          to="/categories"
          className="mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-primary sm:hidden"
        >
          View All Categories
          <Icon name="IconArrowRight" size={17} />
        </Link>
      </Container>
    </section>
  );
};

export default CategorySection;