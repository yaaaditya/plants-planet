/**
 * App.jsx  –  Root component
 *
 * Handles:
 *  • Authentication gate   (show LoginPage until user logs in)
 *  • Client-side routing   (useState-based page switching)
 *  • AuthContext provider  (passes user to entire tree)
 *  • Navbar + Footer       (shared across all inner pages)
 *
 * React concepts used:
 *   • Functional component
 *   • useState hook            – current user, current page
 *   • useContext / AuthContext  – consumed by child components
 *   • Conditional rendering    – login gate
 *   • Component composition    – Navbar, Footer, page components
 *   • Props drilling           – setPage, user passed down
 */

import React, { useState } from "react";
import { AuthProvider } from "./context/AuthContext";

import Navbar   from "./components/Navbar";
import Footer   from "./components/Footer";

import LoginPage          from "./pages/LoginPage";
import HomePage           from "./pages/HomePage";
import SquarePage         from "./pages/shapes/SquarePage";
import RectanglePage      from "./pages/shapes/RectanglePage";
import TrianglePage       from "./pages/shapes/TrianglePage";
import ParallelogramPage  from "./pages/shapes/ParallelogramPage";
import CirclePage         from "./pages/shapes/CirclePage";
import ApplicationsPage   from "./pages/ApplicationsPage";
import QuizPage           from "./pages/QuizPage";
import FeedbackPage       from "./pages/FeedbackPage";

import { css } from "./styles/theme";

/* ── Page registry ──────────────────────────────────────────────── */
/*
  Each key maps a page id → the component to render.
  setPage and user are injected as props where needed.
*/
function getPageComponent(page, setPage, user) {
  const registry = {
    home:          <HomePage          setPage={setPage} />,
    square:        <SquarePage        />,
    rectangle:     <RectanglePage     />,
    triangle:      <TrianglePage      />,
    parallelogram: <ParallelogramPage />,
    circle:        <CirclePage        />,
    applications:  <ApplicationsPage />,
    quiz:          <QuizPage          />,
    feedback:      <FeedbackPage      user={user} />,
  };
  return registry[page] ?? registry["home"];
}

/* ── Root App ───────────────────────────────────────────────────── */
export default function App() {
  const [user,    setUser]    = useState(null);
  const [page,    setPage]    = useState("home");

  const handleLogin  = (username) => { setUser(username); setPage("home"); };
  const handleLogout = ()         => { setUser(null);     setPage("home"); };

  /* ── Auth gate: show login until user is set ── */
  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <AuthProvider>
      <div style={css.page}>

        {/* ── Shared navigation ── */}
        <Navbar
          page={page}
          setPage={setPage}
          user={user}
          onLogout={handleLogout}
        />

        {/* ── Active page content ── */}
        <main>
          {getPageComponent(page, setPage, user)}
        </main>

        {/* ── Shared footer ── */}
        <Footer />

      </div>
    </AuthProvider>
  );
}
