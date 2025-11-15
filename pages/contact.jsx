"use client";
import React, { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const WHATSAPP_NUMBER = "7479807021"; // your WhatsApp number

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendMessage = () => {
    if (!form.name || !form.phone || !form.message) {
      alert("Please fill all required fields.");
      return;
    }

    const text =
      `New Inquiry From Website:%0a` +
      `Name: ${form.name}%0a` +
      `Email: ${form.email}%0a` +
      `Phone: ${form.phone}%0a` +
      `Message: ${form.message}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
    window.open(url, "_blank");
  };

  return (
    <div className="contact-wrapper">

      {/* CONTACT FORM CARD */}
      <div className="contact-card">
        <h2>Contact Us</h2>
        <p className="contact-subtext">
          Feel free to reach out for admissions, inquiries or support.
        </p>

        <div className="form-row">
          <label>Name *</label>
          <input type="text" name="name" onChange={handleChange} value={form.name} />
        </div>

        <div className="form-row">
          <label>Email</label>
          <input type="email" name="email" onChange={handleChange} value={form.email} />
        </div>

        <div className="form-row">
          <label>Phone *</label>
          <input type="text" name="phone" onChange={handleChange} value={form.phone} />
        </div>

        <div className="form-row">
          <label>Message *</label>
          <textarea
            name="message"
            rows="4"
            onChange={handleChange}
            value={form.message}
          />
        </div>

        <button className="primary-btn" onClick={sendMessage}>
          Send Message
        </button>
      </div>

      {/* PAYMENT SCANNER QR */}
      <div className="scanner-card">
        <h3>Scan & Pay</h3>
        <p>For admission booking, scan the QR below:</p>

        <img src="/qr.png" alt="Payment QR" className="qr-image" />

        <p className="scanner-note">
          Accepted: PhonePe, Google Pay, Paytm
        </p>
      </div>

    </div>
  );
}
