"use client";

import React, { useState, useEffect } from "react";

interface ConsultationOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const COUNTRIES = [
  "India",
  "Romania",
  "United States",
  "United Kingdom",
  "United Arab Emirates",
  "Germany",
  "Singapore",
  "Australia",
  "Canada",
  "Other",
];

export default function ConsultationOverlay({
  isOpen,
  onClose,
}: ConsultationOverlayProps) {
  const [companyName, setCompanyName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [street1, setStreet1] = useState("");
  const [street2, setStreet2] = useState("");
  const [city, setCity] = useState("");
  const [region, setRegion] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("India");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setCompanyName("");
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setStreet1("");
    setStreet2("");
    setCity("");
    setRegion("");
    setPostalCode("");
    setCountry("India");
    onClose();
  };

  return (
    <div
      className="aq-consult-flat-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="aq-consult-heading"
    >
      <button
        type="button"
        className="aq-consult-close-btn"
        onClick={onClose}
        aria-label="Close consultation form"
      >
        ✕
      </button>

      <div className="aq-consult-flat-container">
        <h1 id="aq-consult-heading" className="aq-consult-title">
          Request Free Consultation
        </h1>

        {submitted ? (
          <div className="aq-consult-success">
            <h2>Thank you for your request!</h2>
            <p>
              Our engineering team at Aqua Shakti Industries Pvt. Ltd. has
              received your consultation details and will contact you shortly.
            </p>
            <button
              type="button"
              className="aq-consult-submit-btn"
              onClick={handleResetAndClose}
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="aq-consult-form">
            <div className="aq-consult-field">
              <label htmlFor="consult-company">Company name:</label>
              <input
                id="consult-company"
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
                className="aq-consult-input"
              />
            </div>

            <div className="aq-consult-field">
              <label htmlFor="consult-first">Contact name:</label>
              <div className="aq-consult-row-2">
                <input
                  id="consult-first"
                  type="text"
                  placeholder="First"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                  className="aq-consult-input"
                />
                <input
                  id="consult-last"
                  type="text"
                  placeholder="Last"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                  className="aq-consult-input"
                  aria-label="Last name"
                />
              </div>
            </div>

            <div className="aq-consult-field">
              <label htmlFor="consult-email">Email address:</label>
              <input
                id="consult-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="aq-consult-input"
              />
            </div>

            <div className="aq-consult-field">
              <label htmlFor="consult-phone">Phone number:</label>
              <input
                id="consult-phone"
                type="tel"
                placeholder="### ### ####"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="aq-consult-input"
              />
            </div>

            <div className="aq-consult-field">
              <label htmlFor="consult-street1">Postal address:</label>
              <input
                id="consult-street1"
                type="text"
                placeholder="Street Address"
                value={street1}
                onChange={(e) => setStreet1(e.target.value)}
                className="aq-consult-input"
              />
              <input
                id="consult-street2"
                type="text"
                placeholder="Street Address Line 2"
                value={street2}
                onChange={(e) => setStreet2(e.target.value)}
                className="aq-consult-input"
                aria-label="Street Address Line 2"
              />
              <div className="aq-consult-row-2">
                <input
                  id="consult-city"
                  type="text"
                  placeholder="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="aq-consult-input"
                  aria-label="City"
                />
                <input
                  id="consult-region"
                  type="text"
                  placeholder="Region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="aq-consult-input"
                  aria-label="Region"
                />
              </div>
              <div className="aq-consult-row-2">
                <input
                  id="consult-zip"
                  type="text"
                  placeholder="Postal / Zip Code"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="aq-consult-input"
                  aria-label="Postal / Zip Code"
                />
                <select
                  id="consult-country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="aq-consult-input aq-consult-select"
                  aria-label="Country"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="aq-consult-actions">
              <button type="submit" className="aq-consult-submit-btn">
                Submit Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

