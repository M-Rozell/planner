import { useEffect, useState } from "react";

interface HeaderProps {
  wsUrl: string;
}

export default function Header({ wsUrl }: HeaderProps) {
  const [status, setStatus] = useState("Disconnected");

  useEffect(() => {
    const ws = new WebSocket(wsUrl);

    ws.onopen = () => {
      console.log("WebSocket connected");
      setStatus("Connected");
    };

    ws.onclose = () => {
      console.log("WebSocket disconnected");
      setStatus("Disconnected");
    };

    ws.onerror = (err) => {
      console.error("WebSocket error", err);
      setStatus("Error");
    };

    // Optional: listen for messages
    ws.onmessage = (event) => {
      console.log("WebSocket message:", event.data);
    };

    // Cleanup on unmount
    return () => ws.close();
  }, [wsUrl]);

  return (
    <header style={{ padding: "1rem", background: "#eee" }}>
      <h1>Planner App</h1>
      <p>Status: {status}</p>
    </header>
  );
}
