import React, { useEffect, useState } from "react";
import { FaUniversity } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import "./Reviews.css";

const API_URL = "http://localhost:5000";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({ college_id: "", college_name: "", rating: "", comment: "" });

  const fetchReviews = async () => {
    try {
      const response = await fetch(`${API_URL}/reviews`);
      if (!response.ok) throw new Error("Failed to fetch reviews");
      const data = await response.json();
      setReviews(data);
    } catch (error) {
      console.error(error);
    }
  };

  const addReview = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error("Failed to add review");
      const newReview = await response.json();
      setReviews([newReview, ...reviews]);
      setForm({ college_id: "", college_name: "", rating: "", comment: "" });
      alert("Review added successfully!");
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => { fetchReviews(); }, []);

  return (
    <div className="reviews-page">
      <h1>Reviews</h1>
      <form className="review-form" onSubmit={addReview}>
        <input type="text" placeholder="College ID" value={form.college_id} onChange={(e) => setForm({ ...form, college_id: e.target.value })} required />
        <input type="text" placeholder="College Name" value={form.college_name} onChange={(e) => setForm({ ...form, college_name: e.target.value })} required />
        <input type="number" placeholder="Rating" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} min="1" max="5" required />
        <textarea placeholder="Comment" rows={5} value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} />
        <button type="submit"><FaStar /> Submit Review</button>
      </form>
      <div className="reviews-list">
        {reviews.length === 0 ? <p>No reviews yet.</p> :
          reviews.map(r => (
            <div className="review-card" key={r.id}>
              <h3><FaUniversity /> {r.college_name}</h3>
              <p><FaStar /> {r.rating}</p>
              <p>{r.comment}</p>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Reviews;



