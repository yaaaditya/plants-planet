/* ─────────────────────────────────────────────────────────────────
   theme.js  –  Central design tokens for Plants & Geometry
   Import G (colours) and css (shared style objects) wherever needed.
───────────────────────────────────────────────────────────────── */

/** Colour palette */
export const G = {
  bg:            "#f0f7ee",
  card:          "#ffffff",
  nav:           "#3a7d44",
  navHover:      "#2d6234",
  primary:       "#3a7d44",
  primaryDark:   "#2d6234",
  accent:        "#f5a623",
  text:          "#1a2e1c",
  textMuted:     "#5a7a5c",
  border:        "#c8e6c9",
  exampleBg:     "#fffbeb",
  exampleBorder: "#f5a623",
  formulaBg:     "#e8f5e9",
  formulaBorder: "#3a7d44",
  danger:        "#e53935",
};

/** Shared inline-style objects */
export const css = {
  /* ── Layout ── */
  page: {
    minHeight: "100vh",
    background: G.bg,
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: G.text,
  },

  container: {
    maxWidth: "700px",
    margin: "0 auto",
    padding: "32px 16px",
  },

  /* ── Card ── */
  card: {
    background: G.card,
    borderRadius: "12px",
    padding: "32px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
  },

  /* ── Navigation ── */
  nav: {
    background: G.nav,
    display: "flex",
    alignItems: "center",
    gap: "2px",
    padding: "0 16px",
    flexWrap: "wrap",
  },

  /** navLink is a function because active state changes styles */
  navLink: (active) => ({
    color:          active ? "#fff" : "rgba(255,255,255,0.8)",
    background:     active ? G.navHover : "transparent",
    border:         "none",
    padding:        "12px 14px",
    cursor:         "pointer",
    fontSize:       "13px",
    fontWeight:     active ? "600" : "400",
    borderRadius:   "4px",
    transition:     "background 0.2s",
    textDecoration: "none",
  }),

  /* ── Typography ── */
  h1: {
    fontSize:     "28px",
    fontWeight:   "700",
    color:        G.primary,
    textAlign:    "center",
    marginBottom: "16px",
  },

  h2: {
    fontSize:   "20px",
    fontWeight: "700",
    color:      G.primary,
    margin:     "24px 0 10px",
  },

  p: {
    lineHeight:   "1.7",
    marginBottom: "12px",
    fontSize:     "14px",
  },

  /* ── Formula block ── */
  formula: {
    background:   G.formulaBg,
    borderLeft:   `4px solid ${G.formulaBorder}`,
    padding:      "12px 18px",
    borderRadius: "4px",
    fontWeight:   "600",
    color:        G.primary,
    fontSize:     "15px",
    margin:       "8px 0 12px",
  },

  /* ── Example / callout box ── */
  example: {
    background:   G.exampleBg,
    border:       `1px solid ${G.exampleBorder}`,
    borderRadius: "8px",
    padding:      "16px 20px",
    margin:       "16px 0",
    fontSize:     "14px",
  },

  /* ── Buttons ── */
  btn: {
    background:   G.primary,
    color:        "#fff",
    border:       "none",
    borderRadius: "6px",
    padding:      "11px 24px",
    fontSize:     "15px",
    fontWeight:   "600",
    cursor:       "pointer",
    width:        "100%",
    marginTop:    "8px",
    transition:   "background 0.2s",
  },

  btnSecondary: {
    background:   "#b0bec5",
    color:        "#fff",
    border:       "none",
    borderRadius: "6px",
    padding:      "11px 24px",
    fontSize:     "15px",
    fontWeight:   "600",
    cursor:       "pointer",
    width:        "100%",
    marginTop:    "8px",
  },

  /* ── Form elements ── */
  input: {
    width:        "100%",
    padding:      "10px 12px",
    border:       `1px solid ${G.border}`,
    borderRadius: "6px",
    fontSize:     "14px",
    outline:      "none",
    boxSizing:    "border-box",
    marginBottom: "10px",
    background:   "#fafff9",
  },

  label: {
    fontSize:     "13px",
    fontWeight:   "600",
    color:        G.textMuted,
    display:      "block",
    marginBottom: "4px",
  },
};
