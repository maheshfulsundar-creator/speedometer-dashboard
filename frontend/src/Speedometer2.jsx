import React, { useEffect, useRef, useState } from "react";

const Speedometer2 = ({ speed }) => {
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
    <div style={{ background: "radial-gradient(circle, gray, white)", textAlign: "center", padding: 20, borderRadius: 20 }}>
      <svg width="320" height="220" viewBox="0 0 300 200">
        
        {/*  Glow filter */}
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Arc */}
        <path
          d="M 30 150 A 120 120 0 0 1 270 150"
          fill="none"
          stroke="#222"
          strokeWidth="18"
        />

        {/* Gradient arc */}
        <path
          d="M 30 150 A 120 120 0 0 1 270 150"
          fill="none"
          stroke="url(#grad)"
          strokeWidth="18"
          filter="url(#glow)"
        />

        <defs>
          <linearGradient id="grad">
            <stop offset="0%" stopColor="#00ffcc" />
            <stop offset="50%" stopColor="#ffaa00" />
            <stop offset="100%" stopColor="#ff0033" />
          </linearGradient>
        </defs>

        {/* Tick marks + Labels */}
        {/* {[...Array(10)].map((_, i) => { */}
        //   const tickAngle = -90 + (i * 180) / 10;
          {/* const tickAngle = -90 + (i * 180) / 10;
          const rad = (tickAngle * Math.PI) / 180;

          const x1 = 150 + Math.cos(rad) * 95;
          const y1 = 150 + Math.sin(rad) * 95;
          const x2 = 150 + Math.cos(rad) * 115;
          const y2 = 150 + Math.sin(rad) * 115;

          const labelX = 150 + Math.cos(rad) * 130;
          const labelY = 150 + Math.sin(rad) * 130;

          return (
            <g key={i}> */}
              {/* Tick */}
              {/* <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={i > 7 ? "#ff0033" : "#00ffcc"}
                strokeWidth={i % 5 === 0 ? 3 : 1.5}
                filter="url(#glow)"
              /> */}

              {/* Label */}
              {/* <text
                x={labelX}
                y={labelY}
                fill="#ccc"
                fontSize="10"
                textAnchor="middle"
                dominantBaseline="middle"
              >
                {i * 20}
              </text>
            </g>
          );
        })} */}
        {[...Array(10)].map((_, i) => {
  const value = i * 20; // 0, 20, 40...

  // FIXED angle mapping
  const tickAngle = -180 + (value / 180) * 180;
  // range: -180 → 0 (left → right)

  const rad = (tickAngle * Math.PI) / 180;

  const x1 = 150 + Math.cos(rad) * 95;
  const y1 = 150 + Math.sin(rad) * 95;
  const x2 = 150 + Math.cos(rad) * 115;
  const y2 = 150 + Math.sin(rad) * 115;

  const labelX = 150 + Math.cos(rad) * 130;
  const labelY = 150 + Math.sin(rad) * 130;
  const labelRadius = 125; // tweak 120–140
  return (
    <g key={i}>
      {/* Tick */}
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={value > 140 ? "#ff0033" : "#00ffcc"}
        strokeWidth={i % 5 === 0 ? 3 : 1.5}
      />

      {/* Label */}
      <text
        x={labelX}
        y={labelY}
        fill="#ccc"
        fontSize="12"
        textAnchor="middle"
        dominantBaseline="middle"
        // fontSize="11"
        fontWeight="bold"
      >
        {value}
      </text>
    </g>
  );
})}

        {/* Needle */}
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

        {/* Center */}
        <circle cx="150" cy="150" r="7" fill="#fff" />
      </svg>

      {/* Digital readout */}
      <h2 style={{ color: "#00ffcc", marginTop: 10 }}>
        {displaySpeed.toFixed(2)} km/h
      </h2>
    </div>
  );
};

export default Speedometer2;