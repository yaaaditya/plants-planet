/**
 * SquarePage.jsx  –  Page 3
 *
 * Teaches the Square shape using the reusable ShapePage template.
 *
 * React concepts used:
 *   • Functional component
 *   • Component composition  (ShapePage + SquareSVG as props)
 *   • Props passing
 */

import React from "react";
import ShapePage from "../../components/ShapePage";
import { SquareSVG } from "../../components/ShapeSVGs";

export default function SquarePage() {
  return (
    <ShapePage
      title="Square"
      icon="⬜"
      description={
        <>
          A <strong>square</strong> is a shape with{" "}
          <strong>4 equal sides</strong> and{" "}
          <strong>4 right angles (90°)</strong>. It is one of the most
          common shapes found in nature and daily life.
        </>
      }
      DiagramSVG={SquareSVG}
      formulaText="Area = side × side = s²"
      formulaExplain={
        <>
          Where <strong>s</strong> is the length of one side of the square.
        </>
      }
      plantConnection="Many garden beds are planned in square shapes. Farmers often divide
        their land into square plots for easier management and equal distribution of crops."
      example={{
        question: (
          <>
            A garden bed has sides of <strong>5 meters</strong> each.
            What is its area?
          </>
        ),
        solution:    "Area = 5 × 5 = 25 square meters",
        conclusion:  "So the garden bed covers 25 m² of land.",
      }}
    />
  );
}
