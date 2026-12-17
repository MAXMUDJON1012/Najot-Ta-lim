import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <a href="/">MyLogo</a>
      </div>

      <ul className="navbar-links">
        <li>
          <a href="/">Bosh sahifa</a>
        </li>
        <li>
          <a href="/about">Biz haqimizda</a>
        </li>
        <li>
          <a href="/services">Xizmatlar</a>
        </li>
        <li>
          <a href="/contact">Aloqa</a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
