import React, { useState, useEffect, useRef } from "react";
import "./DhriAI.css";
import { FaMicrophone } from "react-icons/fa";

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
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);
  const [currentAudio, setCurrentAudio] = useState(null);
  const [currentSubtitle, setCurrentSubtitle] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [voiceInput, setVoiceInput] = useState("");
  const [wakeWordActive, setWakeWordActive] = useState(false);
  const [wakeListening, setWakeListening] = useState(false);
  const recognitionRef = useRef(null);

  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Function to speak AI text
  const speakText = (text) => {
    if (!window.speechSynthesis) return;

    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.pitch = 1;
    utterance.rate = 1;

    // Select a female voice if available
    const voices = window.speechSynthesis.getVoices();
    const femaleVoice = voices.find(v => v.lang.startsWith("en") && v.gender === "female") ||
      voices.find(v => v.lang.startsWith("en") && v.name.toLowerCase().includes("female")) ||
      voices.find(v => v.lang.startsWith("en") && v.name.toLowerCase().includes("woman")) ||
      voices.find(v => v.lang.startsWith("en") && v.name.toLowerCase().includes("samantha")) ||
      voices.find(v => v.lang.startsWith("en") && v.name.toLowerCase().includes("zira"));
    if (femaleVoice) utterance.voice = femaleVoice;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  // Voice recognition setup
  useEffect(() => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setVoiceInput(transcript);
      setIsListening(false);
    };
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognitionRef.current = recognition;
  }, []);

  // Wake word continuous listening
  useEffect(() => {
    if (!wakeWordActive) return;
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const transcript = event.results[i][0].transcript.trim().toLowerCase();
        if (transcript.includes("hey dhri")) {
          setWakeWordActive(false);
          setWakeListening(false);
          setTimeout(() => handleMicClick(), 500); // Activate mic after wake word
          break;
        }
      }
    };
    recognition.onstart = () => setWakeListening(true);
    recognition.onend = () => setWakeListening(false);
    recognition.onerror = () => setWakeListening(false);
    recognition.start();
    return () => recognition.stop();
  }, [wakeWordActive]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);
    setInput("");

    try {
      const backendUrl = `http://localhost:8080/api/moderator/query`;
      const response = await fetch(backendUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: userMsg.text })
      });

      if (!response.ok) {
        let errorMsg = `Error: ${response.status} ${response.statusText}`;
        setMessages((prev) => [...prev, { sender: "ai", text: errorMsg }]);
        setLoading(false);
        return;
      }

      const aiText = await response.text();
      const finalText = aiText || "Sorry, I couldn't get a response.";

      setMessages((prev) => [...prev, { sender: "ai", text: finalText }]);

      // 🔊 Speak the response
      speakText(finalText);

    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "Error: Unable to fetch response." }
      ]);
    }
    setLoading(false);
  };

  const handleNewChat = () => {
    const newId = chatHistory.length + 1;
    setChatHistory([...chatHistory, { id: newId, title: `Chat ${newId}` }]);
    setActiveChatId(newId);
    setMessages([{ sender: "ai", text: "New chat started! 🚀" }]);
  };

  const handleMicClick = () => {
    if (recognitionRef.current) {
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  const handleVoiceSend = () => {
    setInput(voiceInput);
    setVoiceInput("");
  };

  const handleVoiceCancel = () => {
    setVoiceInput("");
  };

  return (
    <div className="dhriAI-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <button className="new-chat-btn" onClick={handleNewChat}>
          + New Chat
        </button>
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
            <div key={index} className={`message ${msg.sender}`}>
              {msg.text}
              {/* 🔹 Play button just below AI messages */}
              {msg.sender === "ai" && (
                <button
                  className="play-btn"
                  onClick={() => {
                    setCurrentSubtitle(msg.text);
                    setShowPlayer(true);
                    speakText(msg.text);
                  }}
                >
                  ▶ Play
                </button>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="input-bar">
          <input
            type="text"
            placeholder="Ask DhriAI..."
            value={voiceInput || input}
            onChange={(e) => {
              setInput(e.target.value);
              setVoiceInput("");
            }}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            aria-label="Type your question or use the mic"
          />
          <button
            className="mic-btn"
            onClick={handleMicClick}
            disabled={isListening}
            title="Speak your query"
            aria-label="Speak your query"
          >
            <FaMicrophone style={{ color: isListening ? '#007bff' : '#333' }} />
          </button>
          <button onClick={() => setWakeWordActive(!wakeWordActive)} className="wake-btn" title="Enable 'Hey Dhri' activation">
            {wakeWordActive ? "Disable Wake Word" : "Enable Wake Word"}
          </button>
          <button onClick={handleSend} disabled={loading || !(input.trim() || voiceInput.trim())}>
            {loading ? "..." : "Send"}
          </button>
        </div>
        {wakeListening && (
          <div className="wake-listening-bar">Listening for "Hey Dhri"...</div>
        )}
        {/* Voice confirmation dialog */}
        {voiceInput && !input && (
          <div className="voice-confirm-bar">
            <span>Send this query? "{voiceInput}"</span>
            <button onClick={handleVoiceSend}>Send</button>
            <button onClick={handleVoiceCancel}>Cancel</button>
          </div>
        )}
      </div>

      {/* Animated Avatar Section */}
      <div className="avatar-section">
        <div className={`dhriAI-avatar ${isSpeaking ? "talking" : ""}`}>
          😊
        </div>
        <p>{isSpeaking ? "Speaking..." : "Idle"}</p>
      </div>

      {/* 🔹 Modal for Audio + Subtitles */}
      {showPlayer && (
        <div className="modal-overlay" onClick={() => setShowPlayer(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h3>Audio Player</h3>
            <div className="subtitle">{currentSubtitle}</div>
            <button className="close-btn" onClick={() => setShowPlayer(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );

};


export default DhriAI;
