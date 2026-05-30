"use client";

import { useState } from "react";
import { apiRequest } from "../lib/api.js";
import { showErrorAlert, showSuccessAlert } from "../lib/alerts.js";

const initialState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: "",
  message: ""
};

export default function ContactForm({ services = [], settings }) {
  const [form, setForm] = useState(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      await apiRequest("/api/inquiries", {
        method: "POST",
        body: JSON.stringify(form)
      });
      setForm(initialState);
      await showSuccessAlert("Inquiry sent", "Thanks. We will contact you shortly.");
    } catch (error) {
      await showErrorAlert("Could not send inquiry", error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="contact-form panel" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          <span>Name</span>
          <input
            required
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            placeholder="Your name"
          />
        </label>
        <label>
          <span>Email</span>
          <input
            required
            type="email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            placeholder="you@example.com"
          />
        </label>
        <label>
          <span>Phone</span>
          <input
            value={form.phone}
            onChange={(event) => setForm({ ...form, phone: event.target.value })}
            placeholder="+91..."
          />
        </label>
        <label>
          <span>Company</span>
          <input
            value={form.company}
            onChange={(event) => setForm({ ...form, company: event.target.value })}
            placeholder="Company name"
          />
        </label>
        <label>
          <span>Service</span>
          <select
            value={form.service}
            onChange={(event) => setForm({ ...form, service: event.target.value })}
          >
            <option value="">Choose a service</option>
            {services.map((service) => (
              <option key={service.slug || service.title} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Budget</span>
          <input
            value={form.budget}
            onChange={(event) => setForm({ ...form, budget: event.target.value })}
            placeholder="Rs 25k - Rs 50k"
          />
        </label>
      </div>

      <label>
        <span>Project details</span>
        <textarea
          required
          rows={6}
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
          placeholder="Tell us what you need, timelines, features, and any reference links."
        />
      </label>

      <div className="form-actions">
        <button className="button" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : settings?.primaryCta || "Get a Quote"}
        </button>
      </div>
    </form>
  );
}
