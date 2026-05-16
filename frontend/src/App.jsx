import { useEffect, useState } from "react";
// import toast, { Toaster } from "react-hot-toast";    
import Speedometer from "./Speedometer";
import toast, { Toaster } from "react-hot-toast";
import SpeedChart from "./SpeedChart";
import Speedometer2 from "./Speedometer2";
import Speedometer3 from "./Speedometer3";

function App() {
  const [speed, setSpeed] = useState(0);
  const [history, setHistory] = useState([]);
  const [alertdb, setAlerts] = useState([]);
  

  useEffect(() => {
    // Load history
    fetch("http://localhost:5000/history")
      .then(res => res.json())
      .then(data => setHistory(data));

      fetch("http://localhost:5000/alerts")
      .then(res1 => res1.json())
    //   .then(data1 => setAlerts(data1));
    .then(data1 => setAlerts(
        data1.map(d => ({
          speed: d.speed,
          time: new Date(d.created_at).toLocaleTimeString()
        }))
      ));
    // WebSocket
    const ws = new WebSocket("ws://127.0.0.1:5000");

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      setSpeed(data.speed);
      if (data.speed > 100) {
        toast.error(`Data Inserted => Overspeed: ${data.speed.toFixed(2)} km/h`);
      } else {
        toast.success(`Data Inserted => Speed: ${data.speed.toFixed(2)} km/h`);
      }
      setHistory(prev => [
        ...prev.slice(-50),
        { speed: data.speed, time: new Date().toLocaleTimeString() }
      ]);

      if (data.speed > 100) {
        setAlerts(prev => [
          ...prev.slice(-50),
          { speed: data.speed, time: new Date().toLocaleTimeString() }
        ]);
      }
    };

    return () => ws.close();
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      <h1> Speed Dashboard</h1>
      <Toaster />
      <Speedometer2 speed={speed} />
      <Speedometer3 speed={speed} />
      {/* <Speedometer speed={speed} /> */}
      <h2> Speed Chart</h2>
      <SpeedChart data={history} />
      <h2>Overspeed Chart</h2>
      <SpeedChart data={alertdb} />
    </div>
  );
}

export default App;