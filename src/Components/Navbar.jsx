import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import Shopping from "../assets/Shopping Cart.jpg";
import "../Navbar.css";

export const Nav = ({ search, setSearch }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const cartItems = useSelector((state) => state.cart);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="T-Bar">
      <NavLink
        to="/"
        className="logo"
        onClick={() => {
          setSearch("");
          closeMenu();
        }}
      >
        <img src={Shopping} alt="trolly cart" />
        <span>TROLLY</span>
      </NavLink>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search for products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button>🔍</button>
      </div>

      <div
        id="primary-navigation"
        className={`links ${menuOpen ? "open" : ""}`}
      >
        <NavLink
          className={({ isActive }) => (isActive ? "active" : "")}
          to="/"
          onClick={() => {
            setSearch("");
            closeMenu();
          }}
        >
          Home
        </NavLink>

        <NavLink
          className={({ isActive }) => (isActive ? "active" : "")}
          to="/categories"
          onClick={closeMenu}
        >
          Categories
        </NavLink>
      </div>

      <div className="nav-actions">
        <NavLink
          className={({ isActive }) => (isActive ? "active" : "")}
          to="/cart"
          onClick={closeMenu}
          aria-label={`Shopping cart, ${cartCount} items`}
        >
          <span className="cart-link">
            <span aria-hidden="true">🛒</span>
            <span className="cart-label">My Cart</span>
            <span className="cart-count">{cartCount}</span>
          </span>
        </NavLink>

        {/* Toggle button - visible only on small screens */}
        <button
          type="button"
          className={`toggle-btn ${menuOpen ? "open" : ""}`}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="toggle-icon" aria-hidden="true">
            {menuOpen ? "✕" : "☰"}
          </span>
        </button>
      </div>
    </nav>
  );
};