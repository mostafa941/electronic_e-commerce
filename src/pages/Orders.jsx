import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { FaBoxOpen, FaLock } from 'react-icons/fa';
import './Orders.css';

const Orders = () => {
  const { user } = useAuth();

  // Dummy order data
  const orders = [
    { id: 'ORD-5521', date: '2026-04-10', total: 299.99, status: 'Delivered' },
    { id: 'ORD-9842', date: '2026-04-18', total: 85.50, status: 'In Transit' }
  ];

  if (!user) {
    return (
      <div className="orders_page container empty_state">
        <FaLock size={80} color="#ccc" />
        <h2>Access <span>Denied</span></h2>
        <p>You must be logged in to view your order history.</p>
        <Link to="/login" className="auth_btn_link">Login Now</Link>
      </div>
    );
  }

  return (
    <div className="orders_page container">
      <h1>My <span>Orders</span></h1>
      <div className="orders_list">
        {orders.length > 0 ? (
          <table className="orders_table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Date</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.date}</td>
                  <td>${order.total.toFixed(2)}</td>
                  <td><span className={`status ${order.status.toLowerCase().replace(' ', '_')}`}>{order.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty_state">
            <FaBoxOpen size={80} color="#ccc" />
            <p>You haven't placed any orders yet.</p>
            <Link to="/accessories" className="auth_btn_link">Start Shopping</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
