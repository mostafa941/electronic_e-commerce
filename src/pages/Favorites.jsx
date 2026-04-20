import React from 'react';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/product/ProductCard';
import { Link } from 'react-router-dom';
import { FaHeart } from 'react-icons/fa';

const Favorites = () => {
  const { favorites, addToCart, toggleFavorite } = useCart();

  if (favorites.length === 0) {
    return (
      <div className="favorites_page container empty_state" style={{padding: '80px 0'}}>
        <FaHeart size={80} color="#ccc" />
        <h2 style={{margin: '20px 0'}}>Your Wishlist is <span>Empty</span></h2>
        <p>Save your favorite items here to buy them later.</p>
        <Link to="/accessories" className="auth_btn_link" style={{marginTop: '20px', display: 'inline-block'}}>Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="favorites_page container" style={{padding: '80px 0'}}>
      <h1 style={{marginBottom: '40px'}}>My <span>Wishlist</span></h1>
      <div className="product_grid">
        {favorites.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={addToCart}
            onToggleFavorite={toggleFavorite}
            isFavorite={true}
          />
        ))}
      </div>
    </div>
  );
};

export default Favorites;
