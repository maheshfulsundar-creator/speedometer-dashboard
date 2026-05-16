// import React, { useEffect, useState } from "react";
// import Speedometer from "./Speedometer";

// function App() {
//   const [speed, setSpeed] = useState(0);

//   useEffect(() => {
//     const ws = new WebSocket("ws://localhost:5000");

//     ws.onmessage = (event) => {
//       const data = JSON.parse(event.data);
//       setSpeed(data.speed);
//     };

//     return () => ws.close();
//   }, []);

//   return (
//     <div style={{ textAlign: "center" }}>
//       <h1>Real-Time Speedometer (Vite)</h1>
//       <Speedometer speed={speed} />
//       <h2>{speed.toFixed(2)} km/h</h2>
//     </div>
//   );
// }

// export default App;

import React, { useEffect, useState } from "react";
import Speedometer from "./Speedometer";
import SpeedChart from "./SpeedChart";
import toast, { Toaster } from "react-hot-toast";
import Speedometer1 from "./Speedometer1";
import Speedometer2 from "./Speedometer2";
import Speedometer3 from "./Speedometer3";

function App() {
  const [speed, setSpeed] = useState(0);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    // Load history
    fetch("http://localhost:5000/history")
      .then(res => res.json())
      .then(data => setHistory(data));

    // WebSocket live updates
    const ws = new WebSocket("ws://127.0.0.1:5000");
    // const ws = new WebSocket("ws://localhost:5000");

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      setSpeed(data.speed);
      if (data.speed > 100) {
        toast.error(`Data Inserted => Overspeed: ${data.speed.toFixed(2)} km/h`);
      } else {
        toast.success(`Data Inserted => Speed: ${data.speed.toFixed(2)} km/h`);
      }
      setHistory(prev => [
        ...prev.slice(-50), // keep last 50 points
        { speed: data.speed, time: new Date().toLocaleTimeString() }
      ]);
    };

    return () => ws.close();
  }, []);

  return (
    // <div style={{
      // background: "radial-gradient(circle, blue, red)",
      // padding: 30,
      // borderRadius: 20
    // }}>
    <div style={{ textAlign: "center" }}>
      <h1>Speedometer</h1>
      <Speedometer2 speed={speed} />
      <Speedometer3 speed={speed} />
      {/* <Spe/edometer speed={speed} /> */}

      <h2>{speed.toFixed(2)} km/h</h2>
      <Toaster />
      <SpeedChart data={history} />
      <Speedometer1 speed={speed} />
      
    </div>
  );
}

export default App;