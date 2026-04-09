/**
 * QuizPage.jsx  –  Page 9
 *
 * 10-question multiple-choice quiz with live scoring.
 *
 * React concepts used:
 *   • Functional component
 *   • useState hook         – answers map and submitted flag
 *   • List rendering        – questions and options via .map()
 *   • Conditional rendering – score feedback / submit vs retry button
 *   • React event handling  – onChange on radio inputs
 *   • Computed state        – score derived from answers + QUESTIONS
 */

import React, { useState } from "react";
import QUESTIONS from "../data/quizData";
import { css, G } from "../styles/theme";

/* ── Single question card ── */
function QuestionCard({ question, index, selectedOption, submitted, onSelect }) {
  return (
    <div style={{ borderBottom: `1px solid ${G.border}`, padding: "18px 0" }}>

      {/* Question text */}
      <p style={{ fontWeight: "600", margin: "0 0 12px", fontSize: "14px", color: G.text }}>
        {index + 1}. {question.q}
      </p>

      {/* Options list */}
      {question.opts.map((opt, oi) => {
        /* Determine background colour after submission */
        let bg     = "#fff";
        let border = G.border;

        if (submitted) {
          if (oi === question.ans) {
            bg = "#e8f5e9"; border = G.primary;           // correct answer always green
          } else if (selectedOption === oi) {
            bg = "#ffebee"; border = G.danger;            // wrong choice red
          }
        } else if (selectedOption === oi) {
          bg = G.formulaBg; border = G.primary;           // selected (pre-submit) green tint
        }

        return (
          <label
            key={oi}
            style={{
              display:      "flex",
              alignItems:   "center",
              gap:          "10px",
              padding:      "9px 14px",
              margin:       "5px 0",
              background:   bg,
              border:       `1px solid ${border}`,
              borderRadius: "6px",
              cursor:       submitted ? "default" : "pointer",
              fontSize:     "13px",
              transition:   "background 0.15s",
            }}
          >
            <input
              type="radio"
              name={`q${index}`}
              checked={selectedOption === oi}
              onChange={() => onSelect(index, oi)}
              disabled={submitted}
              style={{ accentColor: G.primary }}
            />
            {opt}
            {/* Show tick / cross icon after submission */}
            {submitted && oi === question.ans && (
              <span style={{ marginLeft: "auto", color: G.primary, fontWeight: "700" }}>✓</span>
            )}
            {submitted && selectedOption === oi && oi !== question.ans && (
              <span style={{ marginLeft: "auto", color: G.danger, fontWeight: "700" }}>✗</span>
            )}
          </label>
        );
      })}
    </div>
  );
}

/* ── Score result banner ── */
function ScoreResult({ score, total, onReset }) {
  const pct   = Math.round((score / total) * 100);
  const emoji = pct >= 80 ? "🎉" : pct >= 60 ? "👍" : "📚";
  const msg   = pct >= 80 ? "Excellent work!" : pct >= 60 ? "Good job! Keep learning!" : "Keep practising!";
  const color = pct >= 60 ? G.primary : G.accent;

  return (
    <div style={{ textAlign: "center", padding: "24px 0 8px" }}>
      <div style={{ fontSize: "48px", marginBottom: "8px" }}>{emoji}</div>
      <p style={{ fontSize: "22px", fontWeight: "700", color, margin: "0 0 6px" }}>
        {score} / {total}
      </p>
      <p style={{ color: G.textMuted, marginBottom: "20px" }}>{msg}</p>
      <button
        style={{ ...css.btn, width: "auto", padding: "10px 32px" }}
        onClick={onReset}
      >
        Try Again
      </button>
    </div>
  );
}

/* ── Main quiz page ── */
export default function QuizPage() {
  const [answers,   setAnswers]   = useState({});   // { questionIndex: optionIndex }
  const [submitted, setSubmitted] = useState(false);

  const score = QUESTIONS.reduce(
    (acc, q, i) => acc + (answers[i] === q.ans ? 1 : 0),
    0
  );

  const handleSelect = (qi, oi) => {
    if (!submitted) setAnswers((prev) => ({ ...prev, [qi]: oi }));
  };

  const handleSubmit = () => {
    if (Object.keys(answers).length < QUESTIONS.length) {
      alert("Please answer all questions before submitting!");
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div style={css.container}>
      <div style={css.card}>

        <h1 style={css.h1}>📝 Quiz – Test Your Knowledge</h1>
        <p style={{ ...css.p, color: G.textMuted }}>
          Answer all {QUESTIONS.length} questions, then click <strong>Submit Quiz</strong>.
        </p>

        {/* ── Questions ── */}
        {QUESTIONS.map((q, qi) => (
          <QuestionCard
            key={qi}
            question={q}
            index={qi}
            selectedOption={answers[qi]}
            submitted={submitted}
            onSelect={handleSelect}
          />
        ))}

        {/* ── Conditional: submit button OR score result ── */}
        {submitted ? (
          <ScoreResult score={score} total={QUESTIONS.length} onReset={handleReset} />
        ) : (
          <div style={{ textAlign: "center", paddingTop: "20px" }}>
            <button
              style={{ ...css.btn, width: "auto", padding: "12px 40px", fontSize: "16px" }}
              onClick={handleSubmit}
            >
              Submit Quiz
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
