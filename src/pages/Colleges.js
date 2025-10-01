import React, { useEffect, useState } from "react";
import { FaStar, FaUniversity } from "react-icons/fa";
import { FaGraduationCap } from "react-icons/fa";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaMoneyBillWave } from "react-icons/fa";
import { FaBookOpen } from "react-icons/fa";
import "./Colleges.css";

const API_URL = "http://localhost:5000"; 

const Colleges = () => {
  const [colleges, setColleges] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [filters, setFilters] = useState({
    location: "",
    course: "",
    minFee: "",
    maxFee: "",
    search: "",
    sort: "",
  });

  //  Fetch colleges with filters
  const fetchColleges = async () => {
    try {
      const query = new URLSearchParams(filters).toString();
      const response = await fetch(`${API_URL}/colleges?${query}`);

      if (!response.ok) {
        throw new Error("Failed to fetch colleges");
      }

      const data = await response.json();
      setColleges(data);
    } catch (error) {
      console.error("Error fetching colleges:", error);
    }
  };

  useEffect(() => {
    fetchColleges();
  }, [filters]);

  //  Add to favorites
  const addToFavorites = async (college) => {
    try {
      const response = await fetch(`${API_URL}/favorites`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ college_id: college.id }),
      });

      if (!response.ok) {
        throw new Error("Failed to add favorite");
      }

      const newFavorite = await response.json();
      setFavorites([...favorites, college]);
      alert(`${college.name} added to favorites!`);
    } catch (error) {
      console.error("Error adding favorite:", error);
    }
  };

  return (
    <div className="colleges-page">
      <h1>Colleges</h1>

      {/* Filters */}
      <div className="filters">
        <select
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
        >
          <option value="">All Locations</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Chennai">Chennai</option>
        </select>

        <select
          onChange={(e) => setFilters({ ...filters, course: e.target.value })}
        >
          <option value="">All Courses</option>
          <option value="Computer Science">CSE</option>
          <option value="Electronics">ECE</option>
          <option value="MBA">MBA</option>
          <option value="MBBS">MBBS</option>
        </select>

        <input
          type="number"
          placeholder="Min Fee"
          onChange={(e) => setFilters({ ...filters, minFee: e.target.value })}
        />
        <input
          type="number"
          placeholder="Max Fee"
          onChange={(e) => setFilters({ ...filters, maxFee: e.target.value })}
        />

        <input
          type="text"
          placeholder="Search by name"
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />

        <select
          onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
        >
          <option value="">Sort by Fee</option>
          <option value="asc">Low → High</option>
          <option value="desc">High → Low</option>
        </select>
      </div>

      {/* Colleges Grid */}
      <div className="colleges-grid">
        {colleges.length === 0 ? (
          <p>No colleges match your filters/search.</p>
        ) : (
          colleges.map((college) => (
            <div className="college-card" key={college.id}>
             <div className="label-background"><FaBookOpen/></div>
              
              <h3><FaUniversity /> {college.name}</h3>
               <p> <FaMapMarkerAlt/> {college.location}</p>
               <p> < FaGraduationCap/> {college.course}</p>
              <p> <FaMoneyBillWave/> ₹{college.fee}</p>
              <button onClick={() => addToFavorites(college)}><FaStar /> Favorite</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Colleges;





