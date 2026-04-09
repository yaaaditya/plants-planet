/**
 * CirclePage.jsx  –  Page 7
 *
 * React concepts used:
 *   • Functional component
 *   • Component composition
 *   • Props
 */

import React from "react";
import ShapePage from "../../components/ShapePage";
import { CircleSVG } from "../../components/ShapeSVGs";

export default function CirclePage() {
  return (
    <ShapePage
      title="Circle"
      icon="🔴"
      description={
        <>
          A <strong>circle</strong> is a round shape where every point on the
          edge is the <strong>same distance from the center</strong>. This
          distance is called the <strong>radius</strong>.
        </>
      }
      DiagramSVG={CircleSVG}
      formulaText="Area = π × r²  (where π ≈ 3.14)"
      formulaExplain={
        <>
          Where <strong>r</strong> is the radius of the circle.
        </>
      }
      plantConnection="Many plants grow in circular patterns. Circular irrigation
        systems (center pivot) are widely used in agriculture. Fruits like
        oranges and watermelons have circular cross-sections."
      example={{
        question: (
          <>
            A circular flower garden has a radius of{" "}
            <strong>7 meters</strong>. What is its approximate area?
          </>
        ),
        solution:   "Area = 3.14 × 7 × 7 = 153.86 square meters",
        conclusion: "The garden covers approximately 153.86 m².",
      }}
    />
  );
}
