/**
 * HomePage.jsx  –  Page 2
 *
 * Landing page shown after login.
 * Lists all topics as clickable cards.
 *
 * React concepts used:
 *   • Functional component
 *   • Props  (setPage to navigate)
 *   • List rendering  (.map() over TOPICS array)
 *   • Event handling  (onClick on topic cards)
 *   • Hover state with onMouseEnter / onMouseLeave
 */

import React, { useState } from "react";
import { LeafClusterSVG, PlantIcon } from "../components/ShapeSVGs";
import { css, G } from "../styles/theme";

const TOPICS = [
  { id: "square",        label: "⬜ Square" },
  { id: "rectangle",     label: "📐 Rectangle" },
  { id: "triangle",      label: "🔺 Triangle" },
  { id: "parallelogram", label: "⬡ Parallelogram" },
  { id: "circle",        label: "🔴 Circle" },
  { id: "applications",  label: "🌾 Applications" },
  { id: "quiz",          label: "📝 Quiz" },
  { id: "feedback",      label: "💬 Feedback" },
];

/* ── Individual topic card with hover ── */
function TopicCard({ id, label, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={() => onClick(id)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background:   hovered ? G.border : G.formulaBg,
        border:       `1px solid ${G.border}`,
        borderRadius: "10px",
        padding:      "18px 10px",
        cursor:       "pointer",
        fontSize:     "14px",
        fontWeight:   "600",
        color:        G.primary,
        textAlign:    "center",
        transition:   "background 0.2s, transform 0.15s",
        transform:    hovered ? "translateY(-2px)" : "none",
      }}
    >
      {label}
    </button>
  );
}

export default function HomePage({ setPage }) {
  return (
    <div style={css.container}>
      <div style={css.card}>

        {/* ── Title ── */}
        <h1 style={css.h1}>🌿 Plants – Geometric Shapes, Their Area &amp; Applications</h1>

        {/* ── Banner illustration ── */}
        <LeafClusterSVG />

        {/* ── Intro text ── */}
        <p style={css.p}>
          Welcome to our educational website! Here you will learn about different geometric shapes,
          how to calculate their area, and how these concepts are used in real life —
          especially in farming, gardening, and nature.
        </p>
        <p style={css.p}>
          Plants grow in different shapes and patterns. Understanding geometry helps farmers plan
          their fields, gardeners design their gardens, and scientists study leaf patterns.
        </p>

        {/* ── Topic grid ── */}
        <h2 style={css.h2}>📚 Topics Covered</h2>
        <p style={{ ...css.p, color: G.textMuted }}>
          Click on any card below to start learning:
        </p>

        <div style={{
          display:             "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
          gap:                 "12px",
          marginTop:           "8px",
        }}>
          {TOPICS.map((t) => (
            <TopicCard key={t.id} id={t.id} label={t.label} onClick={setPage} />
          ))}
        </div>

      </div>
    </div>
  );
}
