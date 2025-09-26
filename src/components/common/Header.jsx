import React from "react";
import { Link } from "react-router-dom";
import { Heart, User, Search, LogIn } from "lucide-react";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <Link to="/" className="logo-link">
            <Heart className="logo-icon" />
            <span className="logo-text">MatrimonyConnect</span>
          </Link>
        </div>

        <nav className="navigation">
          <ul className="nav-list">
            <li className="nav-item">
              <Link to="/" className="nav-link">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/search" className="nav-link">
                <Search size={16} />
                Search
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/profiles" className="nav-link">
                Profiles
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/about" className="nav-link">
                About
              </Link>
            </li>
          </ul>
        </nav>

        <div className="header-actions">
          <Link to="/login" className="btn btn-outline">
            <LogIn size={16} />
            Login
          </Link>
          <Link to="/register" className="btn btn-primary">
            <User size={16} />
            Register
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
