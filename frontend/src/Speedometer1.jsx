import React from "react";

const Speedometer1 = ({ speed }) => {
  const maxSpeed = 200;

  // Convert speed → angle (-90° to +90°)
  const angle = (speed / maxSpeed) * 180 - 90;

  return (
    <div style={{ textAlign: "center" }}>
     <svg width="300" height="200" viewBox="0 0 300 200">
  
  {/* Arc */}
  <path
    d="M 30 150 A 120 120 0 0 1 270 150"
    fill="none"
    stroke="#ddd"
    strokeWidth="15"
  />

  {/* ✅ ADD TICK MARKS HERE */}
  {[...Array(10)].map((_, i) => {
    // const angle = -90 + (i * 180) / 10;
    const angle = -180 + (i*20 / 180) * 180;
    const rad = (angle * Math.PI) / 180;

    const x1 = 150 + Math.cos(rad) * 100;
    const y1 = 150 + Math.sin(rad) * 100;
    const x2 = 150 + Math.cos(rad) * 115;
    const y2 = 150 + Math.sin(rad) * 115;

    return (
      <line
        key={i}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="black"
        // strokeWidth="2"
        strokeWidth={i % 2 === 0 ? 3 : 1}
      />
    );
  })}

  {/* Needle */}
  <g
    transform={`rotate(${angle} 150 150)`}
    style={{ transition: "transform 0.5s ease-out" }}
  >
    <line
      x1="150"
      y1="150"
      x2="150"
      y2="50"
      stroke="black"
      strokeWidth="4"
    />
  </g>

  {/* Center */}
  <circle cx="150" cy="150" r="6" fill="black" />
</svg>

      <h2>{speed.toFixed(2)} km/h</h2>
    </div>
  );
};

export default Speedometer1;