import React, { useEffect, useRef, useState } from "react";

const Speedometer3 = ({ speed }) => {
  const maxSpeed = 180;

  // 
  const [displaySpeed, setDisplaySpeed] = useState(0);

const speedRef = useRef(speed);
const displayRef = useRef(0);
const velocity = useRef(0);

useEffect(() => {
  speedRef.current = speed;
}, [speed]);

useEffect(() => {
  let animationFrame;

  const animate = () => {
    // const stiffness = 0.08;   // spring force
    // const damping = 0.9;      // friction
    
    const stiffness = 0.06;
    const damping = 0.92;

    const force = (speedRef.current - displayRef.current) * stiffness;
    velocity.current = (velocity.current + force) * damping;

    displayRef.current += velocity.current;

    setDisplaySpeed(displayRef.current);

    animationFrame = requestAnimationFrame(animate);
  };

  animate();

  return () => cancelAnimationFrame(animationFrame);
}, []);

  // Convert speed → angle
//   const angle = (displaySpeed / maxSpeed) * 180 - 90;
  const angle = (displaySpeed / 180) * 180 - 90;
//   const angle = -180 + (displaySpeed / 180) * 180;
  return (
    <div style={{ textAlign: "center", background: "radial-gradient(circle, white,gray)", padding: 20, borderRadius: 20 }}>
     <svg width="320" height="220" viewBox="0 0 300 200">

{/* 🌌 Glow filter */}
<defs>
  <filter id="glow">
    <feGaussianBlur stdDeviation="2.5" result="blur"/>
    <feMerge>
      <feMergeNode in="blur"/>
      <feMergeNode in="SourceGraphic"/>
    </feMerge>
  </filter>

  {/* 🔄 Animated glow */}
  <linearGradient id="tickGlow" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stopColor="#00ffcc">
      <animate attributeName="offset" values="0;1;0" dur="2s" repeatCount="indefinite" />
    </stop>
    <stop offset="100%" stopColor="#ff0033" />
  </linearGradient>

  {/* 🌀 Arc path for curved text */}
  <path
    id="arcPath"
    d="M 30 150 A 120 120 0 0 1 270 150"
    fill="none"
  />
</defs>

{/* 🌑 Background arc */}
<path
  d="M 30 150 A 120 120 0 0 1 270 150"
  fill="none"
  stroke="#111"
  strokeWidth="20"
/>

{/* 🌈 Gradient arc */}
<path
  d="M 30 150 A 120 120 0 0 1 270 150"
  fill="none"
  stroke="url(#tickGlow)"
  strokeWidth="16"
  filter="url(#glow)"
/>

{/* 🔥 Animated ticks */}
{[...Array(10)].map((_, i) => {
  const value = i * 20;
  const angle = -180 + (value / 180) * 180;
  const rad = (angle * Math.PI) / 180;

  const x1 = 150 + Math.cos(rad) * 95;
  const y1 = 150 + Math.sin(rad) * 95;
  const x2 = 150 + Math.cos(rad) * 115;
  const y2 = 150 + Math.sin(rad) * 115;

  return (
    <line
      key={i}
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke="url(#tickGlow)"
      strokeWidth={i % 5 === 0 ? 3 : 1.5}
      filter="url(#glow)"
    />
  );
})}

{/* 🌀 Curved labels */}
{[...Array(10)].map((_, i) => {
  const value = i * 20;

  return (
    <text key={i} fill="#aaa" fontSize="10">
      <textPath
        href="#arcPath"
        startOffset={`${(i / 10) * 100}%`}
        textAnchor="middle"
      >
        {value}
      </textPath>
    </text>
  );
})}

{/* 🧭 Needle */}
{/* <g
  transform={`rotate(${angle} 150 150)`}
  style={{ transition: "transform 0.1s linear" }}
>
  <line
    x1="150"
    y1="150"
    x2="150"
    y2="55"
    stroke="#ff0033"
    strokeWidth="4"
    filter="url(#glow)"
  />
</g> */}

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
{/* ⚫ Center */}
<circle cx="150" cy="150" r="7" fill="#fff" />
</svg>

      {/* Digital readout */}
      <h2>{speed.toFixed(2)} km/h</h2>
    </div>
  );
};

export default Speedometer3;