import React, { useState } from "react";

const AdmissionForm = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    course: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can integrate API / backend later
    console.log("Admission form submitted:", form);
    setSubmitted(true);
  };

  return (
    <section className="card">
      <h2 className="section-title">Book Your Admission</h2>
      <p className="section-subtitle">
        Fill in your details and we’ll get in touch with you for the next steps.
      </p>

      {submitted && (
        <div className="success-message">
          Your admission request has been submitted. We’ll contact you soon.
        </div>
      )}

      <form className="form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            placeholder="Enter your full name"
            value={form.fullName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <label>Phone</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            value={form.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <label>Course / Program</label>
          <select
            name="course"
            value={form.course}
            onChange={handleChange}
            required
          >
            <option value="">Select a course</option>
            <option value="acting">Acting & Performance</option>
            <option value="direction">Film Direction</option>
            <option value="editing">Video Editing</option>
            <option value="music">Music & Sound Production</option>
          </select>
        </div>

        <div className="form-row">
          <label>Message (Optional)</label>
          <textarea
            name="message"
            rows="4"
            placeholder="Share your goals or questions..."
            value={form.message}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="primary-btn">
          Submit Admission Request
        </button>
      </form>
    </section>
  );
};

export default AdmissionForm;
