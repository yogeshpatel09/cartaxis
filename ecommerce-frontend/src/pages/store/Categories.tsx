
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { ICategory } from "../../interfaces/category";
import { getCategories } from "../../services/api/category";
import Container from "../../components/common/Container";
import EmptyState from "../../components/common/ErrorState";
import ErrorState from "../../components/common/EmptyState";
import LoadingState from "../../components/common/LoadingState";
import Breadcrumb from "../../components/common/Breadcrumb";
import Icon from "../../components/ui/Icon";

function Categories() {
    const [categories, setCategories] = useState<ICategory[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response: any = await getCategories();
                setCategories(response.data.data);
            } catch (err:any) {
                console.error("Categories API error:", err);
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    const activeCategories = categories.filter(
        (category) => category.is_active
    );

    return (
        <main className="min-h-screen py-8 sm:py-12">
            <Container>
                <Breadcrumb
                    items={[
                        { label: "Home", href: "/" },
                        { label: "Categories" },
                    ]}
                />

                {/* Page Heading */}
                <div className="mb-8">
                    <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                        Explore our collection
                    </p>

                    <h1 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
                        All Categories
                    </h1>

                    <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary sm:text-base">
                        Explore our wide range of categories and discover products
                        that match your style and needs.
                    </p>
                </div>

                {/* Loading */}
                {loading ? (
                    <LoadingState type="grid" count={12} />
                ) : error ? (
                    /* Error */
                    <ErrorState
                        title="Categories Not Available"
                        message={error}
                        onRetry={error as any}
                    />
                ) : activeCategories.length > 0 ? (
                    <>
                        <div className="mb-5">
                            <p className="text-sm text-text-secondary">
                                Showing{" "}
                                <span className="font-semibold text-foreground">
                                    {activeCategories.length}
                                </span>{" "}
                                categories
                            </p>
                        </div>

                        {/* Categories Grid */}
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                            {activeCategories.map((category) => (
                                <Link
                                    key={category.id}
                                    to={`/category/${category.slug}`}
                                    className="group overflow-hidden rounded-card border border-border/80 bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
                                >
                                    <div className="aspect-square overflow-hidden bg-surface-secondary">
                                        {category.image_url ? (
                                            <img
                                                src={category.image_url}
                                                alt={category.name}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center">
                                                <Icon
                                                    name="IconCategory"
                                                    size={42}
                                                    strokeWidth={1.3}
                                                    className="text-primary"
                                                />
                                            </div>
                                        )}
                                    </div>

                                    <div className="p-3 text-center sm:p-4">
                                        <h2 className="text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                                            {category.name}
                                        </h2>

                                        {category.description && (
                                            <p className="mt-1 line-clamp-2 text-xs leading-5 text-text-muted">
                                                {category.description}
                                            </p>
                                        )}
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </>
                ) : (
                    /* Empty */
                    <EmptyState
                        icon="IconCategory"
                        title="No Categories Found"
                        message="Categories will appear here once they become available."
                    />
                )}
            </Container>
        </main>
    );
}

export default Categories;
