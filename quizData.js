/**
 * quizData.js
 *
 * All 10 quiz questions in one place.
 * Each entry: { q: string, opts: string[], ans: number (0-indexed) }
 */

const QUESTIONS = [
  {
    q:    "What is the area formula for a square with side s?",
    opts: ["s + s", "s²", "2s", "4s"],
    ans:  1,
  },
  {
    q:    "A rectangle has length 8 m and width 5 m. What is its area?",
    opts: ["13 m²", "26 m²", "40 m²", "45 m²"],
    ans:  2,
  },
  {
    q:    "What is the area formula for a triangle?",
    opts: ["b × h", "½ × b × h", "2 × b × h", "b + h"],
    ans:  1,
  },
  {
    q:    "A square has sides of 6 cm. What is its area?",
    opts: ["12 cm²", "24 cm²", "36 cm²", "48 cm²"],
    ans:  2,
  },
  {
    q:    "Which shape has all sides equal and all angles 90°?",
    opts: ["Rectangle", "Square", "Parallelogram", "Triangle"],
    ans:  1,
  },
  {
    q:    "A triangle has base 10 m and height 4 m. What is its area?",
    opts: ["40 m²", "14 m²", "20 m²", "10 m²"],
    ans:  2,
  },
  {
    q:    "The area of a parallelogram is calculated as:",
    opts: ["base × height", "½ × base × height", "side × side", "π × r²"],
    ans:  0,
  },
  {
    q:    "If a circle has a radius of 5 cm, what is its approximate area? (π ≈ 3.14)",
    opts: ["31.4 cm²", "78.5 cm²", "50 cm²", "25 cm²"],
    ans:  1,
  },
  {
    q:    "A rectangular field is 15 m long and 8 m wide. What is its area?",
    opts: ["23 m²", "46 m²", "120 m²", "130 m²"],
    ans:  2,
  },
  {
    q:    "Which of these is a real-life use of area calculation?",
    opts: ["Counting stars", "Reading a book", "Planning a farm field", "Riding a bicycle"],
    ans:  2,
  },
];

export default QUESTIONS;
