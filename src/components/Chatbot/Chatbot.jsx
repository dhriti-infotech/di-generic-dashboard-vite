import React, { useState } from "react";
import "./Chatbot.css";

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [userInput, setUserInput] = useState("");
  const [messages, setMessages] = useState([
    { sender: "ai", text: "Hello! How can I help you today?" }
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!userInput.trim()) return;
    const userMsg = { sender: "user", text: userInput };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);
    setUserInput("");
    try {
      // Use Gemini 2.0 Flash model and correct header for API key
      const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-goog-api-key": "AIzaSyADq3ioyOV0f_NRQtpsOIxkt41ofAGcYbw",
        },
        body: JSON.stringify({
          contents: [
            { parts: [{ text: userInput }] }
          ]
        }),
      });
      if (!response.ok) {
        let errorMsg = `Error: ${response.status} ${response.statusText}`;
        if (response.status === 404) {
          errorMsg = "Error: Gemini API endpoint or model not found. Check your API key and endpoint.";
        }
        setMessages((prev) => [...prev, { sender: "ai", text: errorMsg }]);
        setLoading(false);
        return;
      }
      const data = await response.json();
      const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't get a response.";
      setMessages((prev) => [...prev, { sender: "ai", text: aiText }]);
    } catch (err) {
      setMessages((prev) => [...prev, { sender: "ai", text: "Error: Unable to fetch response." }]);
    }
    setLoading(false);
  };

  return (
    <div
      className={`chatbot-container ${open ? "open" : ""}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div className="chatbot-button">💬</div>
      {open && (
        <div className="chat-window" style={{ position: "relative", paddingBottom: "56px" }}>
          <div className="chat-header">AI ChatBot</div>
          <div className="chat-body" style={{ maxHeight: "220px", overflowY: "auto" }}>
            {messages.map((msg, idx) => (
              <div key={idx} className={msg.sender === "ai" ? "ai-msg" : "user-msg"}>
                {msg.text}
              </div>
            ))}
            {loading && <div className="ai-msg">Thinking...</div>}
          </div>
          <div className="chat-input" style={{ position: "absolute", bottom: 0, left: 0, width: "100%", background: "#fff", padding: "8px", display: "flex", gap: "8px" }}>
            <textarea
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Type your query..."
              rows={2}
              style={{ width: "80%", resize: "none" }}
              onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
            />
            <button onClick={sendMessage} disabled={loading || !userInput.trim()} style={{ width: "30%" }}>
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
