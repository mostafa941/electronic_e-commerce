import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import ProductDetailsSkeleton from '../components/skeleton/ProductDetailsSkeleton';
import { FaStar, FaShoppingCart, FaHeart, FaTruck, FaShieldAlt } from 'react-icons/fa';
import ProductCard from '../components/product/ProductCard';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, toggleFavorite, favorites } = useCart();
  const { user } = useAuth();
  const isFavorite = favorites.some((f) => f.id === parseInt(id));

  useEffect(() => {
    setLoading(true);
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        return fetch(`https://dummyjson.com/products/category/${data.category}?limit=4`);
      })
      .then((res) => res.json())
      .then((data) => {
        setRelatedProducts(data.products.filter((p) => p.id !== parseInt(id)).slice(0, 4));
        setLoading(false);
      });
  }, [id]);

  if (loading) return <ProductDetailsSkeleton />;
  if (!product) return <div className="container loading">Product not found.</div>;

  return (
    <div className="product_details_page container">
      <div className="product_view">
        <div className="product_images_gallery">
          <img src={product.thumbnail} alt={product.title} className="main_image" />
          <div className="thumbnails">
            {product.images?.map((img, index) => (
              <img key={index} src={img} alt={`${product.title} ${index}`} />
            ))}
          </div>
        </div>

        <div className="product_content">
          <p className="category_tag">{product.category}</p>
          <h1>{product.title}</h1>
          
          <div className="rating_reviews">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} color={i < Math.round(product.rating) ? "#f1c40f" : "#d6d6d5"} />
              ))}
            </div>
            <span>({product.stock} items in stock)</span>
          </div>

          <p className="price">${product.price}</p>
          <p className="description">{product.description}</p>

          <div className="details_actions">
            <button className="add_to_cart_btn" onClick={() => addToCart(product)}>
              <FaShoppingCart /> Add to Cart
            </button>
            <button 
              className={`wishlist_btn ${isFavorite ? 'active' : ''}`} 
              onClick={() => toggleFavorite(product)}
            >
              <FaHeart /> {isFavorite ? 'Saved' : 'Wishlist'}
            </button>
          </div>

          <div className="trust_badges">
            <div className="badge">
              <FaTruck />
              <span>Free Shipping</span>
            </div>
            <div className="badge">
              <FaShieldAlt />
              <span>1 Year Warranty</span>
            </div>
          </div>
        </div>
      </div>

      <div className="related_products" style={{ marginTop: '50px' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '20px' }}>Related <span>Products</span></h2>
        <div className="product_grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
          {relatedProducts.map((rp) => (
            <ProductCard
              key={rp.id}
              product={rp}
              onAddToCart={addToCart}
              onToggleFavorite={toggleFavorite}
              isFavorite={favorites.some((f) => f.id === rp.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
