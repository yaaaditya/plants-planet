/**
 * FeedbackPage.jsx  –  Page 10
 *
 * Contact / feedback form with client-side validation.
 *
 * React concepts used:
 *   • Functional component
 *   • useState hook         – form values, errors, submission state
 *   • React forms           – controlled inputs (value + onChange)
 *   • React events          – onClick (Submit / Reset)
 *   • Conditional rendering – success screen vs. form
 *   • Props                 – user prop to pre-fill Name field
 */

import React, { useState } from "react";
import { css, G } from "../styles/theme";

/* ── Reusable form field ── */
function FormField({ label, fieldKey, value, type, multiline, error, onChange }) {
  return (
    <div style={{ marginBottom: "16px" }}>
      <label style={{ ...css.label, color: G.primary }}>{label}:</label>

      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(fieldKey, e.target.value)}
          rows={4}
          placeholder={`Enter ${label.toLowerCase()}`}
          style={{ ...css.input, resize: "vertical", fontFamily: "inherit" }}
        />
      ) : (
        <input
          type={type || "text"}
          value={value}
          onChange={(e) => onChange(fieldKey, e.target.value)}
          placeholder={`Enter ${label.toLowerCase()}`}
          style={css.input}
        />
      )}

      {/* Inline error – conditional rendering */}
      {error && (
        <p style={{ color: G.danger, fontSize: "12px", margin: "-6px 0 0" }}>
          {error}
        </p>
      )}
    </div>
  );
}

/* ── Success screen ── */
function SuccessScreen({ name, onReset }) {
  return (
    <div style={{ ...css.container }}>
      <div style={{ ...css.card, textAlign: "center" }}>
        <div style={{ fontSize: "56px", marginBottom: "12px" }}>✅</div>
        <h2 style={{ color: G.primary, marginBottom: "10px" }}>
          Thank you for your feedback!
        </h2>
        <p style={css.p}>
          We appreciate your thoughts, <strong>{name}</strong>.
          Your feedback helps us improve this website.
        </p>
        <button
          style={{ ...css.btn, width: "auto", padding: "10px 32px", marginTop: "16px" }}
          onClick={onReset}
        >
          Submit Another Response
        </button>
      </div>
    </div>
  );
}

/* ── Validate form fields ── */
function validate(form) {
  const errors = {};
  if (!form.name.trim())    errors.name    = "Name is required.";
  if (!form.cls.trim())     errors.cls     = "Class is required.";
  if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
    errors.email = "A valid email address is required.";
  if (!form.message.trim()) errors.message = "Please enter your feedback message.";
  return errors;
}

/* ── Main page ── */
export default function FeedbackPage({ user }) {
  const [form, setForm] = useState({
    name:    user && user !== "Guest" ? user : "",
    cls:     "",
    email:   "",
    message: "",
  });
  const [errors,    setErrors]    = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));   // clear field error on edit
  };

  const handleSubmit = () => {
    const errs = validate(form);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({ name: "", cls: "", email: "", message: "" });
    setErrors({});
    setSubmitted(false);
  };

  /* ── Conditional: show success screen after submission ── */
  if (submitted) {
    return <SuccessScreen name={form.name} onReset={handleReset} />;
  }

  return (
    <div style={css.container}>
      <div style={css.card}>

        <h1 style={css.h1}>💬 Feedback</h1>
        <p style={{ ...css.p, color: G.textMuted }}>
          We would love to hear your thoughts about this website.
          Please fill in the form below:
        </p>

        <FormField
          label="Name"      fieldKey="name"
          value={form.name} error={errors.name}
          onChange={handleChange}
        />
        <FormField
          label="Class"     fieldKey="cls"
          value={form.cls}  error={errors.cls}
          onChange={handleChange}
        />
        <FormField
          label="Email"       fieldKey="email"
          value={form.email}  error={errors.email}
          type="email"
          onChange={handleChange}
        />
        <FormField
          label="Feedback Message" fieldKey="message"
          value={form.message}     error={errors.message}
          multiline
          onChange={handleChange}
        />

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <button style={{ ...css.btn, flex: 1 }} onClick={handleSubmit}>
            Submit
          </button>
          <button style={{ ...css.btnSecondary, flex: 1 }} onClick={handleReset}>
            Reset
          </button>
        </div>

      </div>
    </div>
  );
}
