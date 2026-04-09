/**
 * ApplicationsPage.jsx  –  Page 8
 *
 * Shows real-life applications of area calculation.
 *
 * React concepts used:
 *   • Functional component
 *   • List rendering   (.map() over SECTIONS and items)
 *   • Conditional rendering  (bold text only when item.bold is set)
 *   • Props            (data-driven via SECTIONS constant)
 */

import React from "react";
import { FarmFieldSVG } from "../components/ShapeSVGs";
import { css, G } from "../styles/theme";

const SECTIONS = [
  {
    icon:  "🌾",
    title: "In Agriculture & Farming",
    color: "#e8f5e9",
    items: [
      { bold: "Calculating field size:",  text: " Farmers use area formulas to measure how much land they have for planting crops." },
      { bold: "Seed planning:",           text: " Knowing the area helps determine how many seeds are needed." },
      { bold: "Fertilizer usage:",        text: " The amount of fertilizer depends on the area of the field." },
      { bold: "Irrigation planning:",     text: " Circular and rectangular irrigation systems use area calculations." },
    ],
  },
  {
    icon:  "🌻",
    title: "In Gardening",
    color: "#fffbeb",
    items: [
      { bold: "", text: "Planning the layout of flower beds and vegetable patches." },
      { bold: "", text: "Calculating how much soil or mulch to buy." },
      { bold: "", text: "Designing paths and borders around garden areas." },
    ],
  },
  {
    icon:  "🏗️",
    title: "In Construction",
    color: "#e3f2fd",
    items: [
      { bold: "", text: "Calculating floor area for tiling or carpeting." },
      { bold: "", text: "Measuring wall area for painting." },
      { bold: "", text: "Planning room sizes in building design." },
    ],
  },
  {
    icon:  "🍀",
    title: "In Nature",
    color: "#f3e5f5",
    items: [
      { bold: "Leaf surface area:", text: " Scientists measure leaf area to study photosynthesis." },
      { bold: "Petal patterns:",    text: " Flower petals often follow geometric patterns." },
      { bold: "Tree rings:",        text: " The cross-section of a tree trunk is circular." },
    ],
  },
];

/* ── Single application section card ── */
function SectionCard({ icon, title, color, items }) {
  return (
    <div style={{
      background:   color,
      borderRadius: "8px",
      padding:      "16px 20px",
      marginBottom: "16px",
    }}>
      <h3 style={{ ...css.h2, margin: "0 0 10px", fontSize: "16px" }}>
        {icon} {title}
      </h3>
      <ul style={{ margin: 0, paddingLeft: "18px" }}>
        {items.map((item, i) => (
          <li key={i} style={{ ...css.p, margin: "0 0 6px" }}>
            {item.bold && <strong>{item.bold}</strong>}
            {item.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ApplicationsPage() {
  return (
    <div style={css.container}>
      <div style={css.card}>

        <h1 style={css.h1}>🌾 Real-Life Applications of Area</h1>
        <p style={css.p}>
          Understanding how to calculate area is very useful in everyday life,
          especially in farming, gardening, and construction.
        </p>

        {/* ── Farm field illustration ── */}
        <FarmFieldSVG />

        {/* ── Sections rendered via .map() ── */}
        {SECTIONS.map((s) => (
          <SectionCard
            key={s.title}
            icon={s.icon}
            title={s.title}
            color={s.color}
            items={s.items}
          />
        ))}

      </div>
    </div>
  );
}
