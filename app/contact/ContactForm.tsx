"use client";

import React, { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("Industrial RO Plant");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    const mailSubject = encodeURIComponent(`New Inquiry: ${subject}`);
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\nSubject: ${subject}\n\nMessage:\n${message}`
    );

    if (typeof window !== "undefined") {
      window.location.href = `mailto:aquashakti99@gmail.com?subject=${mailSubject}&body=${mailBody}`;
    }

    setSuccess(
      "Thank you! Your inquiry has been prepared. Our engineering team will contact you shortly."
    );
  };

  return (
    <form onSubmit={handleSubmit} className="tmx-contact-form">
      <div className="tmx-form-grid">
        <div className="tmx-form-group">
          <label htmlFor="contact-name">Full Name *</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="tmx-form-control"
          />
        </div>

        <div className="tmx-form-group">
          <label htmlFor="contact-email">Email Address *</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="tmx-form-control"
          />
        </div>

        <div className="tmx-form-group">
          <label htmlFor="contact-phone">Phone Number</label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="tmx-form-control"
          />
        </div>

        <div className="tmx-form-group">
          <label htmlFor="contact-subject">Subject / Requirement</label>
          <select
            id="contact-subject"
            name="subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="tmx-form-control"
          >
            <option value="Industrial RO Plant">Industrial RO Plant</option>
            <option value="STP / ETP Wastewater Plant">STP / ETP Wastewater Plant</option>
            <option value="Water Softener / DM Plant">Water Softener / DM Plant</option>
            <option value="Water Treatment Chemicals">Water Treatment Chemicals</option>
            <option value="AMC & Spare Parts">AMC &amp; Spare Parts</option>
            <option value="General Inquiry">General Inquiry</option>
          </select>
        </div>

        <div className="tmx-form-group tmx-form-full">
          <label htmlFor="contact-message">Enquiry Details *</label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your feed water TDS, flow capacity (LPH/KLD), or chemical requirement..."
            className="tmx-form-control tmx-form-textarea"
          />
        </div>
      </div>

      {error && <p className="tmx-form-error">{error}</p>}
      {success && <p className="tmx-form-success">{success}</p>}

      <button type="submit" className="tmx-submit-btn">
        Submit
      </button>
    </form>
  );
}
