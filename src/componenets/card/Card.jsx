import React from "react";
import nike from "/public/nike.png";
import "./Card.css";
export function Card({ btnColor, bgColor }) {
  return (
    <div style={{ backgroundColor: bgColor }} className="card">
      <img src={nike} alt="nike-image" />
      <h3>NIKE AIR FORCE 1 ‘07 (white/black)</h3>
      <p>
        <b>'$89.99</b>
      </p>
      <p>I lost left shoe, don’t need this one anymore. Please buy it.</p>
      <button style={{ backgroundColor: btnColor }}>
        <i></i>
        Add to cart
      </button>
    </div>
  );
}
