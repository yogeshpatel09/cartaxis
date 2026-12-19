interface ICategory {
  id: string;
  name: string;
  slug: string;
  image: string;
  productCount?: number;
}

interface ICategoryCardProps {
  category: ICategory;
  variant?: "overlay" | "minimal";
}

const CategoryCard = ({
  category,
  variant = "overlay",
}: ICategoryCardProps) => {
  return (
    <a
      href={`/category/${category.slug}`}
      className="group relative block overflow-hidden rounded-card bg-surface-secondary"
    >
      <div className="aspect-4/5 overflow-hidden">
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {variant === "overlay" ? (
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/10 to-transparent p-4">
          <h3 className="text-xl font-semibold text-white">
            {category.name}
          </h3>

          {category.productCount !== undefined && (
            <p className="mt-1 text-sm text-white/80">
              {category.productCount} Products
            </p>
          )}
        </div>
      ) : (
        <div className="bg-surface p-3 text-center">
          <h3 className="font-semibold text-foreground group-hover:text-primary">
            {category.name}
          </h3>

          {category.productCount !== undefined && (
            <p className="mt-1 text-xs text-text-secondary">
              {category.productCount} Products
            </p>
          )}
        </div>
      )}
    </a>
  );
};

export default CategoryCard;