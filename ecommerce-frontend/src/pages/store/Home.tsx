

import { useEffect, useState } from "react";
import CategorySection from "../../components/store/CategorySection";
import Hero from "../../components/store/Hero";
import ProductSection from "../../components/store/ProductSection";
import type { ICategory } from "../../interfaces/category";
import type { IProduct } from "../../interfaces/product";
import { getCategories } from "../../services/api/category";
import { getProducts } from "../../services/api/product";

const Home = () => {
    const [products, setProducts] = useState<IProduct[]>([]);
    const [categories, setCategories] = useState<ICategory[]>([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchProduct();
        fetchCategories();
    }, []);
    const fetchProduct = async () => {
        try { 
            const res: any = await getProducts();
            setProducts(res.data.data);
            setLoading(false)
        } catch (error: any) {
            setError(error)
        }
    }
    const fetchCategories = async () => {
        try {
            const res: any = await getCategories();
            setCategories(res.data.data);
            setLoading(false)
        } catch (error: any) {
            setError(error)
        }
    }
    console.log(categories)
    return (
        <div>
            {/* Hero Section */}
            <Hero />

            {/* Categories Section */}
            <CategorySection
                categories={categories}
                loading={loading}
            />

            {/* Trending Products Section */}

            <ProductSection
                products={products}
                loading={loading}
            />

            {/* API Error */}
            {error && (
                <p className="py-4 text-center text-sm text-danger">
                    {error}
                </p>
            )}
        </div>
    );
};

export default Home;