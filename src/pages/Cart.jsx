import React from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrash, FaShoppingCart } from 'react-icons/fa';
import './Cart.css';

const Cart = () => {
  const { cart, removeFromCart, addToCart, decreaseQuantity, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (!user) {
      alert('Please login to complete your purchase.');
      navigate('/login');
    } else {
      alert('Order placed successfully! Redirecting to orders...');
      clearCart();
      navigate('/orders');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="cart_page container empty_state">
        <FaShoppingCart size={80} color="#ccc" />
        <h2>Your Cart is <span>Empty</span></h2>
        <p>Looks like you haven't added anything to your cart yet.</p>
        <Link to="/accessories" className="auth_btn_link">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="cart_page container">
      <h1>Shopping <span>Cart</span></h1>
      <div className="cart_container">
        <div className="cart_items">
          {cart.map((item) => (
            <div key={item.id} className="cart_item">
              <img src={item.thumbnail} alt={item.title} />
              <div className="item_info">
                <h3>{item.title}</h3>
                <p className="price">${item.price}</p>
              </div>
              <div className="item_quantity">
                <button onClick={() => decreaseQuantity(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => addToCart(item)}>+</button>
              </div>
              <p className="item_total">${(item.price * item.quantity).toFixed(2)}</p>
              <button className="remove_btn" onClick={() => removeFromCart(item.id)}>
                <FaTrash />
              </button>
            </div>
          ))}
        </div>

        <div className="cart_summary">
          <h3>Order Summary</h3>
          <div className="summary_row">
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="summary_row">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="summary_row total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button className="checkout_btn" onClick={handleCheckout}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
