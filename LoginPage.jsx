/**
 * LoginPage.jsx  –  Page 1
 *
 * Handles user login AND registration in one view.
 * Uses a CLASS component to demonstrate React class fundamentals.
 *
 * React concepts used:
 *   • Class component   (extends React.Component)
 *   • Constructor / this.state
 *   • setState()
 *   • Arrow-function class methods (bound automatically)
 *   • Conditional rendering  (error / success messages, mode toggle)
 *   • Form events        (onChange, onClick)
 *   • Props              (onLogin callback passed from App)
 */

import React from "react";
import { PlantIcon } from "../components/ShapeSVGs";
import { css, G } from "../styles/theme";
import { registerUser, validateUser } from "../context/AuthContext";

/* ─────────────────────────────────────────────────────────────────
   VALIDATION RULES
   Each rule returns null (pass) or an error string (fail).
───────────────────────────────────────────────────────────────── */
const USERNAME_RULES = [
  { label: "At least 4 characters",           test: (v) => v.length >= 4 },
  { label: "Max 20 characters",               test: (v) => v.length <= 20 },
  { label: "Only letters, numbers, _ or -",   test: (v) => /^[a-zA-Z0-9_-]+$/.test(v) },
  { label: "Must start with a letter",        test: (v) => /^[a-zA-Z]/.test(v) },
];

const PASSWORD_RULES = [
  { label: "At least 8 characters",           test: (v) => v.length >= 8 },
  { label: "At least one UPPERCASE letter",   test: (v) => /[A-Z]/.test(v) },
  { label: "At least one lowercase letter",   test: (v) => /[a-z]/.test(v) },
  { label: "At least one number (0–9)",       test: (v) => /[0-9]/.test(v) },
  { label: "At least one special char (!@#$%^&*)", test: (v) => /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(v) },
  { label: "No spaces allowed",               test: (v) => !/\s/.test(v) },
];

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* Returns an object { username?, email?, password? } with error strings */
function validateRegistration(username, email, password) {
  const errors = {};

  // Username checks
  for (const rule of USERNAME_RULES) {
    if (!rule.test(username)) {
      errors.username = rule.label;
      break;
    }
  }

  // Email check
  if (!validateEmail(email)) {
    errors.email = "Enter a valid email address (e.g. user@example.com)";
  }

  // Password checks
  for (const rule of PASSWORD_RULES) {
    if (!rule.test(password)) {
      errors.password = rule.label;
      break;
    }
  }

  return errors;
}

/* ─────────────────────────────────────────────────────────────────
   PASSWORD STRENGTH  (weak / medium / strong)
───────────────────────────────────────────────────────────────── */
function getPasswordStrength(password) {
  if (!password) return null;
  const passed = PASSWORD_RULES.filter((r) => r.test(password)).length;
  if (passed <= 2) return { label: "Weak",   color: G.danger,  width: "33%" };
  if (passed <= 4) return { label: "Medium", color: G.accent,  width: "66%" };
  return              { label: "Strong",  color: G.primary, width: "100%" };
}

/* ─────────────────────────────────────────────────────────────────
   RULE CHECKLIST  – shown only during registration
───────────────────────────────────────────────────────────────── */
function RuleChecklist({ rules, value, title }) {
  if (!value) return null;
  return (
    <div style={{ textAlign: "left", marginBottom: "10px" }}>
      <p style={{ fontSize: "11px", color: G.textMuted, margin: "0 0 4px", fontWeight: "600" }}>
        {title}
      </p>
      {rules.map((rule) => {
        const ok = rule.test(value);
        return (
          <p key={rule.label} style={{
            fontSize: "11px",
            margin: "2px 0",
            color: ok ? G.primary : G.danger,
            display: "flex",
            alignItems: "center",
            gap: "5px",
          }}>
            <span style={{ fontSize: "13px" }}>{ok ? "✅" : "❌"}</span>
            {rule.label}
          </p>
        );
      })}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────
   CLASS COMPONENT
───────────────────────────────────────────────────────────────── */
export default class LoginPage extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      mode:            "login",   // "login" | "register"
      username:        "",
      email:           "",
      password:        "",
      confirmPassword: "",
      showPassword:    false,
      fieldErrors:     {},        // per-field validation errors
      error:           "",        // general error message
      success:         "",        // general success message
    };
  }

  /* ── Input change handler ── */
  handleChange = (field) => (e) => {
    this.setState({
      [field]:     e.target.value,
      error:       "",
      success:     "",
      fieldErrors: { ...this.state.fieldErrors, [field]: "" },
    });
  };

  /* ── Toggle login / register mode ── */
  switchMode = (mode) => {
    this.setState({
      mode,
      error:           "",
      success:         "",
      fieldErrors:     {},
      password:        "",
      confirmPassword: "",
    });
  };

  /* ── Toggle password visibility ── */
  toggleShowPassword = () => {
    this.setState((prev) => ({ showPassword: !prev.showPassword }));
  };

  /* ── Form submit ── */
  handleSubmit = () => {
    const { mode, username, email, password, confirmPassword } = this.state;

    // Empty field check
    if (!username || !email || !password) {
      this.setState({ error: "All fields are required.", success: "" });
      return;
    }

    if (mode === "register") {
      // ── Registration: full validation ──
      const errors = validateRegistration(username, email, password);

      // Confirm password check
      if (password !== confirmPassword) {
        errors.confirmPassword = "Passwords do not match.";
      }

      if (Object.keys(errors).length > 0) {
        this.setState({ fieldErrors: errors, error: "", success: "" });
        return;
      }

      registerUser(username, email, password);
      this.setState({
        success:         "✅ Registered successfully! You can now log in.",
        error:           "",
        fieldErrors:     {},
        mode:            "login",
        password:        "",
        confirmPassword: "",
      });

    } else {
      // ── Login: just check credentials ──
      if (validateUser(username, email, password)) {
        this.props.onLogin(username);
      } else {
        this.setState({ error: "❌ Invalid credentials. Please register first.", success: "" });
      }
    }
  };

  /* ── Guest login ── */
  handleGuest = () => {
    this.props.onLogin("Guest");
  };

  /* ── Render a labelled input with optional error ── */
  renderField(label, field, type, placeholder) {
    const { fieldErrors, showPassword } = this.state;
    const value = this.state[field];
    const isPassword = type === "password";
    const resolvedType = isPassword && showPassword ? "text" : type;

    return (
      <div style={{ marginBottom: "4px" }}>
        <label style={css.label}>{label}</label>
        <div style={{ position: "relative" }}>
          <input
            style={{ ...css.input, paddingRight: isPassword ? "44px" : "12px" }}
            type={resolvedType}
            placeholder={placeholder}
            value={value}
            onChange={this.handleChange(field)}
          />
          {/* Show/hide toggle for password fields */}
          {isPassword && (
            <button
              type="button"
              onClick={this.toggleShowPassword}
              style={{
                position:   "absolute",
                right:      "10px",
                top:        "50%",
                transform:  "translateY(-60%)",
                background: "none",
                border:     "none",
                cursor:     "pointer",
                fontSize:   "16px",
                color:      G.textMuted,
              }}
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          )}
        </div>
        {/* Per-field error */}
        {fieldErrors[field] && (
          <p style={{ color: G.danger, fontSize: "12px", margin: "0 0 8px" }}>
            ❌ {fieldErrors[field]}
          </p>
        )}
      </div>
    );
  }

  render() {
    const {
      mode, username, email, password,
      confirmPassword, fieldErrors, error, success,
    } = this.state;

    const isRegister = mode === "register";
    const strength   = isRegister ? getPasswordStrength(password) : null;

    return (
      <div style={{
        ...css.page,
        display:        "flex",
        alignItems:     "center",
        justifyContent: "center",
        minHeight:      "100vh",
        padding:        "24px 16px",
      }}>
        <div style={{ ...css.card, width: "100%", maxWidth: "420px", textAlign: "center" }}>

          {/* ── Branding ── */}
          <PlantIcon size={56} />
          <h1 style={{ ...css.h1, fontSize: "22px" }}>🌿 Plants &amp; Geometry</h1>
          <p style={{ ...css.p, textAlign: "center", color: G.textMuted, marginBottom: "20px" }}>
            Learn about Geometric Shapes &amp; Their Area
          </p>

          {/* ── Mode toggle ── */}
          <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
            {["login", "register"].map((m) => (
              <button
                key={m}
                onClick={() => this.switchMode(m)}
                style={{
                  flex:          1,
                  padding:       "9px",
                  border:        `2px solid ${mode === m ? G.primary : G.border}`,
                  borderRadius:  "6px",
                  background:    mode === m ? G.formulaBg : "#fff",
                  color:         mode === m ? G.primary : G.textMuted,
                  fontWeight:    mode === m ? "700" : "400",
                  cursor:        "pointer",
                  fontSize:      "14px",
                  textTransform: "capitalize",
                  transition:    "all 0.2s",
                }}
              >
                {m === "login" ? "Login" : "Register"}
              </button>
            ))}
          </div>

          {/* ── Form fields ── */}
          <div style={{ textAlign: "left" }}>

            {this.renderField("Username", "username", "text", "e.g. john_doe")}

            {/* Username checklist during registration */}
            {isRegister && (
              <RuleChecklist
                rules={USERNAME_RULES}
                value={username}
                title="Username requirements:"
              />
            )}

            {this.renderField("Email", "email", "email", "e.g. user@example.com")}

            {this.renderField("Password", "password", "password",
              isRegister ? "Min 8 chars, A-Z, a-z, 0-9, !@#..." : "Enter password")}

            {/* Password strength bar – register only */}
            {isRegister && password && strength && (
              <div style={{ marginBottom: "10px" }}>
                <div style={{
                  height:       "5px",
                  background:   G.border,
                  borderRadius: "4px",
                  overflow:     "hidden",
                  marginBottom: "3px",
                }}>
                  <div style={{
                    height:     "100%",
                    width:      strength.width,
                    background: strength.color,
                    borderRadius: "4px",
                    transition: "width 0.3s",
                  }} />
                </div>
                <p style={{ fontSize: "11px", color: strength.color, margin: 0, fontWeight: "600" }}>
                  Password strength: {strength.label}
                </p>
              </div>
            )}

            {/* Password rules checklist – register only */}
            {isRegister && (
              <RuleChecklist
                rules={PASSWORD_RULES}
                value={password}
                title="Password requirements:"
              />
            )}

            {/* Confirm password – register only */}
            {isRegister && (
              <div>
                {this.renderField(
                  "Confirm Password",
                  "confirmPassword",
                  "password",
                  "Re-enter your password"
                )}
                {/* Match indicator */}
                {confirmPassword && (
                  <p style={{
                    fontSize: "12px",
                    color:    confirmPassword === password ? G.primary : G.danger,
                    margin:   "0 0 8px",
                  }}>
                    {confirmPassword === password ? "✅ Passwords match" : "❌ Passwords do not match"}
                  </p>
                )}
              </div>
            )}

          </div>{/* end text-left wrapper */}

          {/* ── General messages ── */}
          {error   && <p style={{ color: G.danger,  fontSize: "13px", margin: "4px 0 10px" }}>{error}</p>}
          {success && <p style={{ color: G.primary, fontSize: "13px", margin: "4px 0 10px" }}>{success}</p>}

          {/* ── Action buttons ── */}
          <button style={css.btn} onClick={this.handleSubmit}>
            {isRegister ? "Create Account" : "Login"}
          </button>
          <button style={css.btnSecondary} onClick={this.handleGuest}>
            Continue as Guest
          </button>

        </div>
      </div>
    );
  }
}
