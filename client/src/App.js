import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";

// Connect to backend server (running on port 4000)
const socket = io("http://localhost:4000");

function App() {
  const [user, setUser] = useState("");
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("connect", () => {
      console.log("Connected to backend");
    });

    socket.on("history", (hist) => {
      setMessages(hist);
    });

    socket.on("message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.off("connect");
      socket.off("history");
      socket.off("message");
    };
  }, []);

  const send = () => {
    if (!user.trim()) {
      alert("Please enter your name first!");
      return;
    }
    if (!msg.trim()) return;
    socket.emit("message", { user, text: msg });
    setMsg("");
  };

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", fontFamily: "Arial" }}>
      <h2>💬 Real-Time Chat</h2>
      {!user ? (
        <div>
          <input
            type="text"
            placeholder="Enter your name..."
            onChange={(e) => setUser(e.target.value)}
            style={{
              padding: "10px",
              width: "80%",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          />
          <p style={{ color: "gray" }}>Enter your name to start chatting.</p>
        </div>
      ) : (
        <>
          <div
            style={{
              border: "1px solid #ddd",
              height: "300px",
              borderRadius: "8px",
              padding: "10px",
              overflowY: "auto",
              textAlign: "left",
            }}
          >
            {messages.map((m, i) => (
              <div key={i} style={{ marginBottom: "10px" }}>
                <b>{m.user}:</b> {m.text}
              </div>
            ))}
          </div>

          <div style={{ marginTop: "10px" }}>
            <input
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Type your message..."
              style={{
                padding: "10px",
                width: "75%",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />
            <button
              onClick={send}
              style={{
                padding: "10px 15px",
                marginLeft: "5px",
                borderRadius: "8px",
                background: "#007bff",
                color: "white",
                border: "none",
                cursor: "pointer",
              }}
            >
              Send
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
