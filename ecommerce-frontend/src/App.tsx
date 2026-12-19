
import './App.css'
import Footer from './components/common/Footer';
import Header from './components/common/Header';
import CategorySection from './components/store/CategorySection';
import Hero from './components/store/Hero';
import type { IProduct } from './components/store/ProductCard';
import TrendingProducts from './components/store/TrendingProducts';

function App() {
  const product: IProduct = {
  id: "1",
  name: "Premium Handmade Crochet Bag",
  slug: "premium-crochet-bag",
  image: "/assets/images/crochet-bag.jpg",
  price: 1299,
  originalPrice: 1599,
  rating: 4.5,
  reviews: 24,
  isNew: true,
};
  return (
    <>
      <Header />

      <main className="min-h-[60vh]">
        <Hero />
        <CategorySection/>
        <TrendingProducts/>
      </main>

      <Footer />
    </>
  );
}

export default App
