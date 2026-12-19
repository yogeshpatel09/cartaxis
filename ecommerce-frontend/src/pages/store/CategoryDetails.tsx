
import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { ICategory } from "../../interfaces/category";
import type { IProduct } from "../../interfaces/product";
import { getCategories, getCategory } from "../../services/api/category";
import { getProducts } from "../../services/api/product";
import Container from "../../components/common/Container";
import Breadcrumb from "../../components/common/Breadcrumb";
import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/EmptyState";
import EmptyState from "../../components/common/ErrorState";
import Icon from "../../components/ui/Icon";
import ProductCard from "../../components/store/ProductCard";


function CategoryDetails() {
    const { slug } = useParams<{ slug: string }>();

    const [category, setCategory] = useState<ICategory | null>(null);
    const [products, setProducts] = useState<IProduct[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchCategoryDetails = useCallback(async () => {
        if (!slug) return;

        setLoading(true);
        setError("");

        try {
            const categoriesResponse = await getCategories();

            const matchedCategory = categoriesResponse.data.data.find(
                (item) => item.slug === slug && item.is_active === 1
            );

            if (!matchedCategory) {
                setCategory(null);
                setProducts([]);
                return;
            }

            const [categoryResponse, productResponse] = await Promise.all([
                getCategory(matchedCategory.id),
                getProducts({ category_id: matchedCategory.id }),
            ]);

            const categoryData = categoryResponse.data.data;

            setCategory(categoryData[0] ?? null);
            setProducts(productResponse.data.data.filter(
                (product) => product.is_active === 1
            ));
        } catch (err) {
            console.error("Category details API error:", err);
            setError("Unable to load category details. Please try again.");
        } finally {
            setLoading(false);
        }
    }, [slug]);

    useEffect(() => {
        fetchCategoryDetails();
    }, [fetchCategoryDetails]);
    return (
        <main className="min-h-screen py-8 sm:py-12">
            <Container>
                <Breadcrumb
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Categories", href: "/categories" },
                        { label: category?.name ?? "Category" },
                    ]}
                />

                {loading ? (
                    <LoadingState message="Loading category..." />
                ) : error ? (
                    <ErrorState
                        title="Unable to Load Category"
                        message={error}
                        onRetry={fetchCategoryDetails}
                    />
                ) : !category ? (
                    <EmptyState
                        icon="IconCategory"
                        title="Category Not Found"
                        message="This category may have been removed or is currently unavailable."
                        actionLabel="Explore Categories"
                        onAction={() => {
                            window.location.href = "/categories";
                        }}
                    />
                ) : (
                    <>
                        {/* Category Header */}
                        <section className="mb-8 rounded-card border border-border bg-surface px-4 py-5 sm:px-6">
                            {<div className="flex items-center gap-4">
                                {/* Category Image */}
                                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-surface-secondary sm:h-20 sm:w-20">
                                    {category.image_url ? (
                                        <img
                                            src={category.image_url}
                                            alt={category.name}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : null}
                                </div>

                                {/* Category Details */}
                                <div className="min-w-0 flex-1">
                                    <p className="text-xs font-medium uppercase tracking-wider text-primary">
                                        Shopping Category
                                    </p>

                                    <h1 className="mt-1 text-xl font-bold text-foreground sm:text-2xl">
                                        {category.name}
                                    </h1>

                                    {category.description && (
                                        <p className="mt-1 line-clamp-1 text-xs text-text-secondary sm:text-sm">
                                            {category.description}
                                        </p>
                                    )}

                                    <p className="mt-1.5 text-xs font-medium text-text-muted">
                                        {products.length} {products.length === 1 ? "Product" : "Products"}
                                    </p>
                                </div>

                                {/* All Categories */}
                                <Link
                                    to="/categories"
                                    className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:text-primary-dark sm:flex"
                                >
                                    <Icon name="IconArrowLeft" size={16} />
                                    All Categories
                                </Link>
                            </div>}
                        </section>

                        {/* Related Products */}
                        <section>
                            <div className="mb-6 flex items-end justify-between gap-4">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                                        Discover more
                                    </p>

                                    <h2 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
                                        {category.name} Products
                                    </h2>

                                    <p className="mt-2 text-sm text-text-secondary">
                                        Explore products from this category.
                                    </p>
                                </div>
                            </div>

                            {products.length > 0 ? (
                                <>
                                    <p className="mb-5 text-sm text-text-secondary">
                                        Showing{" "}
                                        <span className="font-semibold text-foreground">
                                            {products.length}
                                        </span>{" "}
                                        products
                                    </p>

                                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                                        {products.map((product) => (
                                            <ProductCard
                                                key={product.id}
                                                product={product}
                                            />
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <EmptyState
                                    icon="IconShoppingBag"
                                    title="No Products Found"
                                    message={`There are currently no products available in ${category.name}. Please check back later.`}
                                />
                            )}
                        </section>
                    </>
                )}
            </Container>
        </main>
    );
}

export default CategoryDetails;
