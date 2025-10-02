import { useEffect, useState } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:5000"); // backend URL

function App() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    socket.on("alert", (data) => {
      setAlerts((prev) => [data, ...prev]);
    });

    return () => {
      socket.off("alert");
    };
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🚨 Real-Time IDS Dashboard</h1>
      <ul>
        {alerts.map((a, i) => (
          <li key={i}>
            ⚠️ {a.alert} | Src: {a.src} → Dst: {a.dst} (Proto: {a.proto})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
