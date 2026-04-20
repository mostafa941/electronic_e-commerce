import React, { useState, useEffect } from 'react';
import Banner1 from '../img/banner_Hero1.jpg';
import Banner2 from '../img/banner_Hero2.jpg';
import Banner3 from '../img/banner_Hero3.jpg';
import ProductCard from '../components/product/ProductCard';
import SkeletonCard from '../components/skeleton/SkeletonCard';
import { useCart } from '../context/CartContext';
import './Home.css';

const banners = [
  { img: Banner1, title: 'Summer Collection', subtitle: 'Great Deals on Electronics' },
  { img: Banner2, title: 'Smart Living', subtitle: 'Upgrade Your Home Today' },
  { img: Banner3, title: 'Best Gadgets', subtitle: 'Quality Products at Best Prices' },
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [products, setProducts] = useState([]);
  const [hotDeals, setHotDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, toggleFavorite, favorites } = useCart();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetch('https://dummyjson.com/products?limit=8').then(res => res.json()),
      fetch('https://dummyjson.com/products/category/smartphones?limit=4').then(res => res.json())
    ]).then(([productsData, hotDealsData]) => {
      setProducts(productsData.products);
      setHotDeals(hotDealsData.products);
      setLoading(false);
    });
  }, []);

  return (
    <div className="home_page">
      {/* Hero Section */}
      <section className="hero">
        {banners.map((banner, index) => (
          <div
            key={index}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${banner.img})` }}
          >
            <div className="container">
              <div className="hero_content">
                <span>NEW ARRIVALS</span>
                <h1>{banner.title}</h1>
                <p>{banner.subtitle}</p>
                <button className="shop_btn">Shop Now</button>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Products Section */}
      <section className="featured_products container">
        <h2 className="section_title">Trending <span>Products</span></h2>
        <div className="product_grid">
          {loading
            ? Array.from({ length: 8 }).map((_, index) => <SkeletonCard key={index} />)
            : products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                  onToggleFavorite={toggleFavorite}
                  isFavorite={favorites.some((f) => f.id === product.id)}
                />
              ))}
        </div>
      </section>

      {/* Hot Deals Section */}
      <section className="featured_products container" style={{ marginTop: '50px' }}>
        <h2 className="section_title">Hot <span>Deals</span></h2>
        <div className="product_grid">
          {loading
            ? Array.from({ length: 4 }).map((_, index) => <SkeletonCard key={index} />)
            : hotDeals.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                  onToggleFavorite={toggleFavorite}
                  isFavorite={favorites.some((f) => f.id === product.id)}
                />
              ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
