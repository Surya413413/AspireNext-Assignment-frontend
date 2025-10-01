import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaHome, FaUniversity, FaStar, FaSignOutAlt, FaMoon, FaSun } from "react-icons/fa";
import { MdReviews } from "react-icons/md";
import "./Navbar.css";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) document.body.classList.add("dark-mode");
    else document.body.classList.remove("dark-mode");
  }, [darkMode]);

  return (
    <nav className="navbar">
      <div className="logo"><FaUniversity /> College Dashboard</div>
      <ul className="nav-links">
        <li><FaHome /> <Link to="/">Home</Link></li>
        <li><FaUniversity /> <Link to="/colleges">Colleges</Link></li>
        <li><MdReviews /> <Link to="/reviews">Reviews</Link></li>
        <li><FaStar /> <Link to="/favorites">Favorites</Link></li>
        <li><FaSignOutAlt /> <Link to="/logout">Logout</Link></li>
      </ul>
      <button className="dark-toggle" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? <FaSun /> : <FaMoon />}
      </button>
    </nav>
  );
};

export default Navbar;

