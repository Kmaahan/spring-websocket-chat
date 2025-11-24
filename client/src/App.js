import React, { useEffect, useRef, useState } from "react";

function App() {
  const [connected, setConnected] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const wsRef = useRef(null);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080/chat");
    wsRef.current = ws;

    ws.onopen = () => {
      setConnected(true);
      setMessages(prev => [...prev, "SYSTEM: connected"]);
    };

    ws.onmessage = (event) => {
      setMessages(prev => [...prev, event.data]);
    };

    ws.onclose = () => {
      setConnected(false);
      setMessages(prev => [...prev, "SYSTEM: disconnected"]);
    };

    ws.onerror = (err) => {
      console.error("WebSocket error", err);
    };

    return () => {
      ws.close();
    };
  }, []);

  const send = () => {
    if (!input) return;
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(input);
      setInput("");
    } else {
      setMessages(prev => [...prev, "SYSTEM: cannot send, not connected"]);
    }
  };

  const onKey = (e) => { if (e.key === "Enter") send(); };

  return (
    <div style={{ maxWidth: 600, margin: "2rem auto", fontFamily: "Arial, sans-serif" }}>
      <h2>Simple WebSocket Chat</h2>
      <div>Status: {connected ? "🟢 Connected" : "🔴 Disconnected"}</div>

      <div style={{ border: "1px solid #ccc", height: 300, overflowY: "auto", padding: 8, marginTop: 12 }}>
        {messages.map((m, i) => <div key={i} style={{ padding: "4px 0" }}>{m}</div>)}
      </div>

      <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={onKey}
          placeholder="Type a message and press Enter"
          style={{ flex: 1, padding: 8 }}
        />
        <button onClick={send} style={{ padding: "8px 16px" }}>Send</button>
      </div>
    </div>
  );
}

export default App;
