import React from "react";
import "../styles/layout.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1>Student Portal</h1>
        <div className="navbar-menu">
          <ul>
            <li><a href="/">Dashboard</a></li>
            <li><a href="/logout">Logout</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
