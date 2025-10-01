
import React from "react";
import "./Home.css";
import { FaSearch } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";


const Home = ({ setCurrentPage }) => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <h1 className="home-title">Find Your Dream College</h1>
      <p className="home-subtitle">
        Explore thousands of colleges, read reviews, and make informed decisions about your future.
      </p>

    <button  className="home-button" onClick={() => navigate("/colleges")}>Get Started</button>

      <div className="features-grid">
        {[
          { icon: <FaSearch/>, title: "Smart Search", desc: "Find colleges with advanced filters" },
          { icon: <FaStar/>, title: "Real Reviews", desc: "Read authentic student reviews" },
          { icon:< FaHeart/>, title: "Save Favorites", desc: "Bookmark your top choices" },
        ].map((feature, idx) => (
          <div key={idx} className="feature-card">
            <div className="feature-icon">{feature.icon}</div>
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-desc">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;




