import React from "react";
import './header.css';
import { Link, useNavigate } from "react-router-dom";
import Logo from "../../img/logo.png";
import { FaRegHeart, FaSearch } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import { useCart } from "../../context/CartContext";

const TopHeader = () => {
  const { cart, favorites } = useCart();
  const navigate = useNavigate();
  return (
    <div className="top_header">
      <div className="container">
        <Link to="/" className="logo">
          <img src={Logo} alt="Logo" />
        </Link>
        <form onSubmit={(e) => {
          e.preventDefault();
          const term = e.target.search.value;
          navigate(`/accessories?search=${term}`);
        }} className="search-box">
          <input
            type="text"
            name="search"
            id="search"
            placeholder="Search..."
          />
          <button type="submit">
            <FaSearch />
          </button>
        </form>
        <div className="header_icons">
            <Link to="/favorites" className="icon">
                <FaRegHeart/>
                <span className="count">{favorites.length}</span>
            </Link>
            <Link to="/cart" className="icon">
                <TiShoppingCart/>
                <span className="count">{cart.length}</span>
            </Link>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;
