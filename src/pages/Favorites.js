



import React, { useEffect, useState } from "react";
import { FaStar, FaUniversity } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";
import { FaGraduationCap } from "react-icons/fa";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaMoneyBillWave } from "react-icons/fa";
import "./Favorites.css";

const API_URL = "http://localhost:5000";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  const fetchFavorites = async () => {
    try {
      const response = await fetch(`${API_URL}/favorites`);
      if (!response.ok) throw new Error("Failed to fetch favorites");
      const data = await response.json();
      setFavorites(data);
    } catch (error) {
      console.error(error);
    }
  };

  const removeFavorite = async (id) => {
    try {
      const response = await fetch(`${API_URL}/favorites/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Failed to remove favorite");
      setFavorites(favorites.filter(f => f.id !== id));
      alert("Removed from favorites!");
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => { fetchFavorites(); }, []);

  return (
    <div className="favorites-page">
      <h1>My Favorites</h1>
      {favorites.length === 0 ? <p>No favorites added yet.</p> :
        <div className="favorites-grid">
          {favorites.map(fav => (
            <div className="favorite-card" key={fav.id}>
              <h3><FaUniversity /> {fav.name}</h3>
              <p><FaMapMarkerAlt/> {fav.location}</p>
              <p>< FaGraduationCap/> {fav.course}</p>
              <p><FaMoneyBillWave/> ₹{fav.fee}</p>
             
              <button onClick={() => removeFavorite(fav.id)}><FaTrash /> Remove</button>
            </div>
          ))}
        </div>
      }
    </div>
  );
};

export default Favorites;


