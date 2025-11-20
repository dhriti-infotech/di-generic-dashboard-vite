import React, { useState } from "react";
import Header from "./components/Header/Header.jsx";
import CodeDiff from "./components/CodeDiff/CodeDiff.jsx";
import DhriAI from "./components/Dashboard/DhriAI.jsx";
import EnterPathShaala from "./components/EnterPathShaala/EnterPathShaala.jsx";
import BlankComponent from "./components/BlankComponent.jsx";

function App() {
  const [activeTab, setActiveTab] = useState("tab1");
  const [showCard, setShowCard] = useState(true);
  const [showBlank, setShowBlank] = useState(false);

  if (showCard) {
    return (
      <div
        style={{
          width: "100%",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#f7f7fa",
        }}
      >
{/*         <Header /> */}
        <div style={{ display: "flex", gap: "40px", marginTop: "60px" }}>
          <div
            style={{
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              borderRadius: 12,
              background: "#fff",
              padding: 32,
              minWidth: 260,
              cursor: "pointer",
              textAlign: "center",
            }}
            onClick={() => setShowCard(false)}
          >
            <h2 style={{ marginBottom: 12 }}>Paathshaala</h2>
            <p>Access DhriAI, an AI assistance for Kids</p>
          </div>
          <div
            style={{
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              borderRadius: 12,
              background: "#fff",
              padding: 32,
              minWidth: 260,
              cursor: "pointer",
              textAlign: "center",
            }}
            onClick={() => {
              setShowBlank(true);
              setShowCard(false);
            }}
          >
            <h2 style={{ marginBottom: 12 }}>ATS DS</h2>
            <p>Automated Technical Support Drafting System</p>
          </div>
        </div>
      </div>
    );
  }

  if (showBlank) {
    return (
      <>
        <button
          style={{
            position: "absolute",
            top: 20,
            left: 20,
            zIndex: 1000,
            padding: "8px 16px",
            borderRadius: 6,
            border: "none",
            background: "#1976d2",
            color: "#fff",
            cursor: "pointer",
          }}
          onClick={() => {
            setShowBlank(false);
            setShowCard(true);
          }}
        >
          ← Back
        </button>
        <BlankComponent />
      </>
    );
  }

  return (
    <div style={{ width: "100%", minHeight: "100vh" }}>
      <Header />
      <main style={{ padding: "24px" }}>
        {/* Tab Navigation with Back Button */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            marginBottom: "20px",
            alignItems: "center",
          }}
        >
          <button
            style={{
              padding: "8px 16px",
              borderRadius: 6,
              border: "none",
              background: "#1976d2",
              color: "#fff",
              cursor: "pointer",
              marginRight: "16px",
            }}
            onClick={() => setShowCard(true)}
          >
            ← Back
          </button>
          <button
            className={`tab-button ${activeTab === "tab1" ? "active" : ""}`}
            onClick={() => setActiveTab("tab1")}
          >
            Kid's Tools
          </button>

          <button
            className={`tab-button ${activeTab === "tab2" ? "active" : ""}`}
            onClick={() => setActiveTab("tab2")}
          >
            DhriAI
          </button>

          <button
            className={`tab-button ${activeTab === "tab3" ? "active" : ""}`}
            onClick={() => setActiveTab("tab3")}
          >
            Enter PathShaala
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {activeTab === "tab1" && <CodeDiff />}
          {activeTab === "tab2" && <DhriAI />}
          {activeTab === "tab3" && <EnterPathShaala />}
        </div>
      </main>
    </div>
  );
}

export default App;
