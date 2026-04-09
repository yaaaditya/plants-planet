/**
 * RectanglePage.jsx  –  Page 4
 *
 * React concepts used:
 *   • Functional component
 *   • Component composition
 *   • Props
 */

import React from "react";
import ShapePage from "../../components/ShapePage";
import { RectangleSVG } from "../../components/ShapeSVGs";

export default function RectanglePage() {
  return (
    <ShapePage
      title="Rectangle"
      icon="📐"
      description={
        <>
          A <strong>rectangle</strong> is a shape with <strong>4 sides</strong>{" "}
          where opposite sides are equal and all angles are <strong>90°</strong>.
          It has a <strong>length</strong> and a <strong>width</strong>.
        </>
      }
      DiagramSVG={RectangleSVG}
      formulaText="Area = length × width = l × w"
      formulaExplain={
        <>
          Where <strong>l</strong> is the length and <strong>w</strong> is the
          width of the rectangle.
        </>
      }
      plantConnection="Most farmlands and crop fields are rectangular in shape.
        Knowing the area helps farmers determine how many seeds to plant and
        how much fertilizer to use."
      example={{
        question: (
          <>
            A rectangular farm field is <strong>20 meters long</strong> and{" "}
            <strong>10 meters wide</strong>. What is its area?
          </>
        ),
        solution:   "Area = 20 × 10 = 200 square meters",
        conclusion: "The farmer has 200 m² of land to grow crops.",
      }}
    />
  );
}
