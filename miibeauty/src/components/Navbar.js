 import React from "react";
 import { Link } from "react-router-dom";
import '../styles/Navbar.css';

function Navbar({ cart }) {
 
  return (

    <nav>

      <a href="/" className="brand">
        MII Beauty
      </a>

      <Link className="nav-btn" to="/makeup">
        Makeup
      </Link>

      <Link className="nav-btn" to="/skincare">
        Skin Care
      </Link>

      <Link className="nav-btn" to="/lips">
        Lips
      </Link>

      <Link className="nav-btn" to="/eyes">
        Eyes
      </Link>

      <Link className="nav-btn" to="/face">
        Face
      </Link>

      <Link className="nav-btn" to="/about">
        About Us
      </Link>
<Link className="nav-btn" to ="/contact">
Contact</Link>

      <span className="cart">
        <Link to="/cart">
        <i className="fa-solid fa-bag-shopping"></i>{cart.length} </Link>
      </span>

    </nav>
  );
}

export default Navbar;