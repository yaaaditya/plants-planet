/**
 * ShapePage.jsx
 *
 * Generic layout component shared by all five shape pages
 * (Square, Rectangle, Triangle, Parallelogram, Circle).
 *
 * Props:
 *   title        {string}    – shape name, e.g. "Square"
 *   icon         {string}    – emoji icon
 *   description  {JSX}      – intro paragraph (may contain <strong>)
 *   DiagramSVG   {component} – SVG diagram component to render
 *   formulaText  {string}    – formula text inside the green box
 *   formulaExplain {JSX}    – sentence explaining the variables
 *   plantConnection {string} – text for "Connection to Plants" section
 *   example      {object}   – { question, solution, conclusion }
 *
 * React concepts used:
 *   • Functional component with destructured props
 *   • JSX composition (DiagramSVG rendered as <DiagramSVG />)
 *   • Props for data-driven rendering
 */

import React from "react";
import { css, G } from "../styles/theme";

export default function ShapePage({
  title,
  icon,
  description,
  DiagramSVG,
  formulaText,
  formulaExplain,
  plantConnection,
  example,
}) {
  return (
    <div style={css.container}>
      <div style={css.card}>

        {/* ── Title ── */}
        <h1 style={css.h1}>{icon} {title}</h1>

        {/* ── Description ── */}
        <p style={css.p}>{description}</p>

        {/* ── SVG Diagram ── */}
        <div style={{
          background:   "#f9fdf9",
          border:       `1px solid ${G.border}`,
          borderRadius: "10px",
          padding:      "24px",
          margin:       "16px 0",
          textAlign:    "center",
        }}>
          <DiagramSVG />
        </div>

        {/* ── Area Formula ── */}
        <h2 style={css.h2}>Area Formula</h2>
        <div style={css.formula}>{formulaText}</div>
        <p style={css.p}>{formulaExplain}</p>

        {/* ── Connection to Plants ── */}
        <h2 style={css.h2}>🌱 Connection to Plants</h2>
        <p style={css.p}>{plantConnection}</p>

        {/* ── Example callout ── */}
        <div style={css.example}>
          <p style={{ fontWeight: "700", color: G.accent, margin: "0 0 8px" }}>Example:</p>
          <p style={{ margin: "0 0 6px" }}>{example.question}</p>
          <p style={{ margin: "0 0 6px", fontWeight: "600" }}>Solution:</p>
          <p style={{ margin: "0 0 6px", fontWeight: "700", color: G.primary }}>
            {example.solution}
          </p>
          <p style={{ margin: 0 }}>{example.conclusion}</p>
        </div>

      </div>
    </div>
  );
}
