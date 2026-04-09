/**
 * AuthContext.jsx
 *
 * Provides:
 *  – AuthContext              (the context object)
 *  – AuthProvider             (wraps the whole app)
 *  – useAuth()                (convenience hook)
 *
 * React concepts used:
 *  • createContext            – creates the context
 *  • useContext               – consumed by useAuth hook
 *  • useState                 – holds current user
 *  • localStorage             – simple persistence layer
 */

import React, { createContext, useContext, useState } from "react";

/* ── localStorage helpers ──────────────────────────────────────── */
const USERS_KEY = "pg_users";

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || {};
  } catch {
    return {};
  }
}

export function registerUser(username, email, password) {
  const users = getUsers();
  users[username] = { email, password };
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function validateUser(username, email, password) {
  const users = getUsers();
  const u = users[username];
  return u && u.email === email && u.password === password;
}

/* ── Context creation ──────────────────────────────────────────── */
export const AuthContext = createContext(null);

/* ── Custom hook ───────────────────────────────────────────────── */
export function useAuth() {
  return useContext(AuthContext);
}

/* ── Provider component ────────────────────────────────────────── */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login  = (username) => setUser(username);
  const logout = ()         => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
