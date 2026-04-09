/**
 * Navbar.jsx
 *
 * Renders the green top navigation bar.
 *
 * Props:
 *   page     {string}   – currently active page key
 *   setPage  {function} – navigate to a page
 *   user     {string}   – logged-in username (or null)
 *   onLogout {function} – called when Logout is clicked
 *
 * React concepts used:
 *   • Functional component
 *   • Props
 *   • Conditional rendering  (logout button only when user exists)
 *   • List rendering         (nav links via .map())
 *   • Event handling         (onClick)
 */

import React from "react";
import { css } from "../styles/theme";

const NAV_ITEMS = [
  { id: "home",          label: "Home" },
  { id: "square",        label: "Square" },
  { id: "rectangle",     label: "Rectangle" },
  { id: "triangle",      label: "Triangle" },
  { id: "parallelogram", label: "Parallelogram" },
  { id: "circle",        label: "Circle" },
  { id: "applications",  label: "Applications" },
  { id: "quiz",          label: "Quiz" },
  { id: "feedback",      label: "Feedback" },
];

export default function Navbar({ page, setPage, user, onLogout }) {
  return (
    <nav style={css.nav}>
      {/* ── Page links – rendered as a list ── */}
      {NAV_ITEMS.map(({ id, label }) => (
        <button
          key={id}
          style={css.navLink(page === id)}
          onClick={() => setPage(id)}
        >
          {label}
        </button>
      ))}

      {/* ── Logout button – conditional rendering ── */}
      {user && (
        <button
          style={{
            ...css.navLink(false),
            marginLeft: "auto",
            color: "#ffcdd2",
            fontSize: "12px",
          }}
          onClick={onLogout}
        >
          Logout ({user})
        </button>
      )}
    </nav>
  );
}
