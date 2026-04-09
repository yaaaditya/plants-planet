/**
 * ParallelogramPage.jsx  –  Page 6
 *
 * React concepts used:
 *   • Functional component
 *   • Component composition
 *   • Props
 */

import React from "react";
import ShapePage from "../../components/ShapePage";
import { ParallelogramSVG } from "../../components/ShapeSVGs";

export default function ParallelogramPage() {
  return (
    <ShapePage
      title="Parallelogram"
      icon="⬡"
      description={
        <>
          A <strong>parallelogram</strong> is a four-sided shape where{" "}
          <strong>opposite sides are parallel and equal</strong>. Unlike a
          rectangle, its angles are not necessarily 90°.
        </>
      }
      DiagramSVG={ParallelogramSVG}
      formulaText="Area = base × height = b × h"
      formulaExplain={
        <>
          Where <strong>b</strong> is the base and <strong>h</strong> is the
          perpendicular height.
        </>
      }
      plantConnection="Some farm plots on sloped terrain take the shape of a
        parallelogram. Understanding this shape helps in calculating the usable
        area of such fields."
      example={{
        question: (
          <>
            A parallelogram-shaped garden has a base of{" "}
            <strong>12 meters</strong> and a height of{" "}
            <strong>7 meters</strong>. What is its area?
          </>
        ),
        solution:   "Area = 12 × 7 = 84 square meters",
        conclusion: "The garden covers 84 m² of land.",
      }}
    />
  );
}
