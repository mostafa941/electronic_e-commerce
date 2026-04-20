import React from 'react';
import { FaRegHeart, FaHeart, FaEye, FaCartPlus } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart, onToggleFavorite, isFavorite }) => {
  return (
    <div className="product_card">
      <div className="product_img">
        <img src={product.thumbnail} alt={product.title} />
        <div className="product_actions">
          <button onClick={() => onToggleFavorite(product)} className={isFavorite ? 'active' : ''}>
            {isFavorite ? <FaHeart /> : <FaRegHeart />}
          </button>
          <Link to={`/product/${product.id}`} className="view_details">
            <FaEye />
          </Link>
          <button onClick={() => onAddToCart(product)} className="add_to_cart">
            <FaCartPlus />
          </button>
        </div>
      </div>
      <div className="product_info">
        <p className="category">{product.category}</p>
        <Link to={`/product/${product.id}`}>
          <h3>{product.title}</h3>
        </Link>
        <div className="price_rating">
          <p className="price">${product.price}</p>
          <div className="rating">
            <span>★</span> {product.rating}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
