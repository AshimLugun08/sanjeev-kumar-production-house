"use client";
import React, { useState } from "react";

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([
    {
      name: "Aarav Sharma",
      course: "Acting & Performance",
      text: "The classes were practical and focused on camera performance. I gained confidence and built a strong portfolio.",
    },
    {
      name: "Priya Verma",
      course: "Film Direction",
      text: "Great mentors and helpful feedback. I directed my first short film with complete guidance from the team.",
    },
    {
      name: "Rahul Mehta",
      course: "Video Editing",
      text: "From basics to advanced editing, the training was solid. It helped me land freelance projects quickly.",
    },
  ]);

  const [form, setForm] = useState({
    name: "",
    course: "",
    text: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitReview = (e) => {
    e.preventDefault();

    if (!form.name || !form.course || !form.text) {
      alert("Please fill all fields!");
      return;
    }

    setReviews([{ ...form }, ...reviews]);
    alert("Thank you! Your review has been submitted.");

    setForm({ name: "", course: "", text: "" });
  };

  return (
    <div className="page">
      {/* ---------------- HEADER ---------------- */}
      <section className="card">
        <h1 className="section-title">Student Reviews</h1>
        <p className="section-subtitle">
          Real experiences from students who trained with us.
        </p>

        {/* ---------------- REVIEW CARDS ---------------- */}
        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <div className="review-card" key={index}>
              <p className="review-text">“{review.text}”</p>
              <p className="review-name">— {review.name}</p>
              <p className="review-course">{review.course}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- ADD REVIEW FORM ---------------- */}
      <section className="card">
        <h2 className="section-title">Share Your Review</h2>
        <form className="form" onSubmit={submitReview}>
          <div className="form-row">
            <label>Name *</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
            />
          </div>

          <div className="form-row">
            <label>Course *</label>
            <input
              type="text"
              name="course"
              value={form.course}
              onChange={handleChange}
              placeholder="Course you joined"
            />
          </div>

          <div className="form-row">
            <label>Your Review *</label>
            <textarea
              name="text"
              rows="4"
              value={form.text}
              onChange={handleChange}
              placeholder="Write your feedback"
            />
          </div>

          <button type="submit" className="primary-btn">
            Submit Review
          </button>
        </form>
      </section>
    </div>
  );
}
