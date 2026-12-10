"use client";

import React, { useActionState, useState } from "react";
import { Turnstile } from "@marsidev/react-turnstile";
import { sendEmail, type EmailFormState } from "../actions/sendEmail";

const initialState: EmailFormState = {
  success: false,
  message: "",
  error: "",
};

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(sendEmail, initialState);
  const [turnstileToken, setTurnstileToken] = useState<string>("");

  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

  return (
    <form action={formAction} className="tmx-contact-form">
      <input type="hidden" name="cf-turnstile-response" value={turnstileToken} />

      <div className="tmx-form-grid">
        <div className="tmx-form-group">
          <label htmlFor="contact-name">Full Name *</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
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
            placeholder="+91 98765 43210"
            className="tmx-form-control"
          />
        </div>

        <div className="tmx-form-group">
          <label htmlFor="contact-subject">Subject / Requirement</label>
          <select id="contact-subject" name="subject" className="tmx-form-control">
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
            placeholder="Share your feed water TDS, flow capacity (LPH/KLD), or chemical requirement..."
            className="tmx-form-control tmx-form-textarea"
          />
        </div>
      </div>

      {siteKey && (
        <div className="tmx-turnstile-wrap">
          <Turnstile
            siteKey={siteKey}
            onSuccess={(token) => setTurnstileToken(token)}
            onExpire={() => setTurnstileToken("")}
          />
        </div>
      )}

      {state.error && <p className="tmx-form-error">{state.error}</p>}
      {state.success && <p className="tmx-form-success">{state.message}</p>}

      <button type="submit" disabled={isPending} className="tmx-submit-btn">
        {isPending ? "Sending..." : "Submit"}
      </button>
    </form>
  );
}

