/**
 * ShapeSVGs.jsx
 *
 * Pure functional SVG diagram components – one per shape.
 * Each diagram is labelled with dimensions and the area formula.
 *
 * Exported components:
 *   SquareSVG, RectangleSVG, TriangleSVG,
 *   ParallelogramSVG, CircleSVG, PlantIcon, LeafClusterSVG
 */

import React from "react";
import { G } from "../styles/theme";

/* ── Shared arrow defs (used inside SquareSVG) ─────────────────── */
function ArrowDefs() {
  return (
    <defs>
      <marker id="arrow"  markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
        <path d="M0,0 L0,6 L6,3 z" fill={G.primary} />
      </marker>
      <marker id="arrowB" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto-start-reverse">
        <path d="M0,0 L0,6 L6,3 z" fill={G.primary} />
      </marker>
    </defs>
  );
}

const svgStyle = { width: "100%", maxWidth: "260px", display: "block", margin: "0 auto" };

/* ── Square ────────────────────────────────────────────────────── */
export function SquareSVG() {
  return (
    <svg viewBox="0 0 200 160" style={svgStyle}>
      <ArrowDefs />
      <rect x="50" y="20" width="100" height="100"
        fill={G.formulaBg} stroke={G.primary} strokeWidth="2" />
      {/* bottom dimension line */}
      <line x1="50" y1="135" x2="150" y2="135"
        stroke={G.primary} strokeWidth="1.5"
        markerEnd="url(#arrow)" markerStart="url(#arrowB)" />
      <text x="100" y="150" textAnchor="middle" fontSize="12" fill={G.primary} fontStyle="italic">s</text>
      {/* right dimension line */}
      <line x1="158" y1="20" x2="158" y2="120"
        stroke={G.primary} strokeWidth="1.5"
        markerEnd="url(#arrow)" markerStart="url(#arrowB)" />
      <text x="172" y="75" textAnchor="middle" fontSize="12" fill={G.primary} fontStyle="italic">s</text>
      {/* label */}
      <text x="100" y="78" textAnchor="middle" fontSize="13" fill={G.textMuted}>A = s²</text>
    </svg>
  );
}

/* ── Rectangle ─────────────────────────────────────────────────── */
export function RectangleSVG() {
  return (
    <svg viewBox="0 0 230 175" style={svgStyle}>
      <rect x="25" y="30" width="160" height="90"
        fill={G.formulaBg} stroke={G.primary} strokeWidth="2" />
      {/* bottom dimension */}
      <line x1="25" y1="136" x2="185" y2="136" stroke={G.primary} strokeWidth="1.5" />
      <text x="105" y="152" textAnchor="middle" fontSize="12" fill={G.primary} fontStyle="italic">l  (length)</text>
      {/* right dimension */}
      <line x1="193" y1="30" x2="193" y2="120" stroke={G.primary} strokeWidth="1.5" />
      <text x="210" y="80" textAnchor="middle" fontSize="12" fill={G.primary} fontStyle="italic">w</text>
      {/* label */}
      <text x="105" y="82" textAnchor="middle" fontSize="13" fill={G.textMuted}>A = l × w</text>
    </svg>
  );
}

/* ── Triangle ──────────────────────────────────────────────────── */
export function TriangleSVG() {
  return (
    <svg viewBox="0 0 220 185" style={svgStyle}>
      <polygon points="110,20 20,155 200,155"
        fill={G.formulaBg} stroke={G.primary} strokeWidth="2" />
      {/* height dashed line */}
      <line x1="110" y1="20" x2="110" y2="155"
        stroke={G.primary} strokeWidth="1.5" strokeDasharray="5,3" />
      <text x="120" y="98" fontSize="12" fill={G.primary} fontStyle="italic">h</text>
      {/* base label */}
      <text x="110" y="175" textAnchor="middle" fontSize="12" fill={G.primary} fontStyle="italic">b (base)</text>
      {/* formula */}
      <text x="110" y="105" textAnchor="middle" fontSize="11" fill={G.textMuted}>A = ½ b·h</text>
    </svg>
  );
}

/* ── Parallelogram ─────────────────────────────────────────────── */
export function ParallelogramSVG() {
  return (
    <svg viewBox="0 0 250 170" style={svgStyle}>
      <polygon points="65,30 205,30 175,130 35,130"
        fill={G.formulaBg} stroke={G.primary} strokeWidth="2" />
      {/* height dashed line */}
      <line x1="120" y1="30" x2="120" y2="130"
        stroke={G.primary} strokeWidth="1.5" strokeDasharray="5,3" />
      <text x="130" y="88" fontSize="12" fill={G.primary} fontStyle="italic">h</text>
      {/* base label */}
      <text x="105" y="155" textAnchor="middle" fontSize="12" fill={G.primary} fontStyle="italic">b (base)</text>
      {/* formula */}
      <text x="105" y="90" textAnchor="middle" fontSize="11" fill={G.textMuted}>A = b × h</text>
    </svg>
  );
}

/* ── Circle ────────────────────────────────────────────────────── */
export function CircleSVG() {
  return (
    <svg viewBox="0 0 210 210" style={svgStyle}>
      <circle cx="105" cy="105" r="75"
        fill={G.formulaBg} stroke={G.primary} strokeWidth="2" />
      {/* radius line */}
      <line x1="105" y1="105" x2="180" y2="105" stroke={G.primary} strokeWidth="1.5" />
      <text x="145" y="98" fontSize="12" fill={G.primary} fontStyle="italic">r</text>
      <circle cx="105" cy="105" r="3.5" fill={G.primary} />
      {/* formula */}
      <text x="105" y="112" textAnchor="middle" fontSize="12" fill={G.textMuted}>A = π r²</text>
    </svg>
  );
}

/* ── Plant icon (Login + Home pages) ───────────────────────────── */
export function PlantIcon({ size = 52 }) {
  return (
    <svg viewBox="0 0 60 60" width={size} height={size}
      style={{ display: "block", margin: "0 auto 8px" }}>
      <ellipse cx="30" cy="20" rx="16" ry="20"
        fill={G.primary} opacity="0.7" transform="rotate(-25,30,20)" />
      <ellipse cx="30" cy="18" rx="12" ry="16"
        fill={G.primary} opacity="0.9" transform="rotate(20,30,18)" />
      <rect x="27" y="32" width="6" height="16" fill="#7a5c2e" rx="2" />
      <ellipse cx="22" cy="25" rx="8" ry="11"
        fill={G.primary} opacity="0.6" transform="rotate(-10,22,25)" />
    </svg>
  );
}

/* ── Leaf cluster illustration (Home page banner) ──────────────── */
export function LeafClusterSVG() {
  const leaves = [
    [60,  80, 38, 50, G.primary,   -18],
    [110, 70, 30, 42, "#5a9e6a",    12],
    [160, 85, 42, 55, "#2d8a47",    -5],
    [215, 72, 28, 38, "#7ab87a",    25],
    [265, 80, 35, 46, "#3a7d44",   -15],
    [80, 110, 20, 28, "#88c488",    30],
    [190,105, 24, 32, "#4daa65",   -20],
    [240,108, 18, 26, G.primary,    10],
  ];
  return (
    <svg viewBox="0 0 320 160"
      style={{ width: "100%", maxWidth: "340px", display: "block", margin: "0 auto" }}>
      {leaves.map(([cx, cy, rx, ry, fill, rot], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry}
          fill={fill} opacity="0.75"
          transform={`rotate(${rot},${cx},${cy})`} />
      ))}
    </svg>
  );
}

/* ── Farm field illustration (Applications page) ───────────────── */
export function FarmFieldSVG() {
  const plots  = [[0,0,80,130,"#4caf50"],[85,0,80,130,"#66bb6a"],[170,0,80,130,"#388e3c"],[255,0,65,130,"#2e7d32"]];
  const plants = [[40,30],[125,45],[210,25],[287,38]];
  return (
    <svg viewBox="0 0 320 130"
      style={{ width: "100%", maxWidth: "360px", display: "block", margin: "12px auto 24px" }}>
      {plots.map(([x,y,w,h,fill],i) => (
        <rect key={i} x={x} y={y} width={w} height={h} fill={fill} opacity="0.85" />
      ))}
      {plants.map(([cx,cy],i) => (
        <ellipse key={i} cx={cx} cy={cy} rx="22" ry="15" fill="#a5d6a7" opacity="0.7" />
      ))}
    </svg>
  );
}
