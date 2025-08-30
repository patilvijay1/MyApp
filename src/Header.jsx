import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <div className="navbar-container">
      <nav className="navbar">
        {/* Logo as Text */}
        <div className="logo">
          <h1>MyBrand</h1>
        </div>

        {/* Menu */}
        <div className="menu-container">
          <ul className="menu">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/contact">Contact Us</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
}

export default Header;
