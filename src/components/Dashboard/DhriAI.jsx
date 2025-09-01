import React, { useState } from "react";
import "./DhriAI.css";

const DhriAI = () => {
  const [messages, setMessages] = useState([
    { sender: "ai", text: "Hello! How can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState([
    { id: 1, title: "Welcome Chat" }
  ]);
  const [activeChatId, setActiveChatId] = useState(1);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);
    setInput("");
    try {
      const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-goog-api-key": "AIzaSyADq3ioyOV0f_NRQtpsOIxkt41ofAGcYbw",
        },
        body: JSON.stringify({
          contents: [
            { parts: [{ text: userMsg.text }] }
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

  const handleNewChat = () => {
    const newId = chatHistory.length + 1;
    setChatHistory([...chatHistory, { id: newId, title: `Chat ${newId}` }]);
    setActiveChatId(newId);
    setMessages([{ sender: "ai", text: "New chat started! 🚀" }]);
  };

  return (
    <div className="dhriAI-container">
      {/* Sidebar */}
      <aside className="sidebar">
{/*         <h2>DhriAI</h2> */}
        <button className="new-chat-btn" onClick={handleNewChat}>+ New Chat</button>
        <div className="chat-history">
          {chatHistory.map((chat) => (
            <div
              key={chat.id}
              className={`chat-item ${chat.id === activeChatId ? "active" : ""}`}
              onClick={() => setActiveChatId(chat.id)}
            >
              {chat.title}
            </div>
          ))}
        </div>
      </aside>

      {/* Chat Section */}
      <div className="chat-section">
        <div className="messages">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`message ${msg.sender === "user" ? "user" : "ai"}`}
            >
              {msg.text}
            </div>
          ))}
        </div>

        {/* Input Section */}
        <div className="input-bar">
          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button onClick={handleSend} disabled={loading || !input.trim()}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default DhriAI;
