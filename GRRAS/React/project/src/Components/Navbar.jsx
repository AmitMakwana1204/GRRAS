import React from "react";
import { Link } from "react-router-dom";
import logo from "./JioTV-logo.png";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="jio-navbar">

        <Link to="/" className="navbar-brand">
        <img src={logo} className="logo" alt="JioTV" />
        <span>JioTV</span>
        </Link>

        <Link to="/" className="center-link">
          Home
        </Link>

        <div className="right-menu">

        <Link to="/login" className="auth-link">
          Login
        </Link>

        <Link to="/register" className="auth-link">
          Register
        </Link>

        <Link to="/login" className="profile-icon">
          <i className="fa-solid fa-user"></i>
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;