import React, { useState, useEffect } from 'react';
import ProductCard from '../components/product/ProductCard';
import SkeletonCard from '../components/skeleton/SkeletonCard';
import { useCart } from '../context/CartContext';
import { FaSearch } from 'react-icons/fa';
import { useLocation } from 'react-router-dom';
import './Accessories.css';

const Accessories = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialCategory = queryParams.get('category') || '';
  const initialSearch = queryParams.get('search') || '';

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const { addToCart, toggleFavorite, favorites } = useCart();

  useEffect(() => {
    setSelectedCategory(initialCategory);
    setSearchTerm(initialSearch);
  }, [initialCategory, initialSearch]);

  useEffect(() => {
    setLoading(true);
    const fetchProducts = fetch('https://dummyjson.com/products?limit=100').then((res) => res.json());
    const fetchCategories = fetch('https://dummyjson.com/products/categories').then((res) => res.json());

    Promise.all([fetchProducts, fetchCategories]).then(([productsData, categoriesData]) => {
      setProducts(productsData.products);
      setFilteredProducts(productsData.products);
      setCategories(categoriesData);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    let result = products;

    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (searchTerm) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(result);
  }, [selectedCategory, searchTerm, products]);

  return (
    <div className="accessories_page container">
      <div className="page_header">
        <h1>Accessories <span>& Store</span></h1>
        <div className="filters">
          <div className="search_bar">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <FaSearch />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="product_grid">
        {loading ? (
          Array.from({ length: 8 }).map((_, index) => <SkeletonCard key={index} />)
        ) : filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
              onToggleFavorite={toggleFavorite}
              isFavorite={favorites.some((f) => f.id === product.id)}
            />
          ))
        ) : (
          <p className="no_results">No products found matching your criteria.</p>
        )}
      </div>
    </div>
  );
};

export default Accessories;
