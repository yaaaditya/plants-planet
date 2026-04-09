/**
 * Footer.jsx
 *
 * Simple shared footer rendered at the bottom of every page.
 *
 * React concepts used:
 *   • Functional component (no props needed)
 */

import React from "react";
import { G } from "../styles/theme";

export default function Footer() {
  return (
    <p style={{
      textAlign:  "center",
      color:      G.textMuted,
      fontSize:   "12px",
      padding:    "20px 16px",
      borderTop:  `1px solid ${G.border}`,
      marginTop:  "8px",
    }}>
      © 2026 Plants &amp; Geometry · Educational Project
    </p>
  );
}
