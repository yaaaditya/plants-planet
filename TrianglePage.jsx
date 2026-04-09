/**
 * TrianglePage.jsx  –  Page 5
 *
 * React concepts used:
 *   • Functional component
 *   • Component composition
 *   • Props
 */

import React from "react";
import ShapePage from "../../components/ShapePage";
import { TriangleSVG } from "../../components/ShapeSVGs";

export default function TrianglePage() {
  return (
    <ShapePage
      title="Triangle"
      icon="🔺"
      description={
        <>
          A <strong>triangle</strong> is a shape with <strong>3 sides</strong>{" "}
          and <strong>3 angles</strong>. It is one of the basic shapes in
          geometry. Many natural forms like leaves and petals have triangular
          patterns.
        </>
      }
      DiagramSVG={TriangleSVG}
      formulaText="Area = ½ × base × height = ½ × b × h"
      formulaExplain={
        <>
          Where <strong>b</strong> is the base and <strong>h</strong> is the
          height of the triangle.
        </>
      }
      plantConnection="Some plant leaves are triangular in shape. Triangular plots
        of land are also common near road intersections and river bends where
        farming takes place."
      example={{
        question: (
          <>
            A triangular flower bed has a base of <strong>8 meters</strong> and
            a height of <strong>6 meters</strong>. What is its area?
          </>
        ),
        solution:   "Area = ½ × 8 × 6 = 24 square meters",
        conclusion: "The flower bed covers 24 m².",
      }}
    />
  );
}
