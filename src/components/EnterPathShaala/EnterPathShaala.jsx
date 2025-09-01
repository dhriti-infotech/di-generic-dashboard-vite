import React, { useEffect, useState } from "react";
import loadingImage from "../../../public/pathShaala.png"; // Update with actual path
import "./EnterPathShaala.css";
import scienceBg from "../../../public/science-img-bg.jpg";
import mathsBg from "../../../public/math-bg.avif";
import ScienceTopics from "../Science/ScienceTopics";
import Chatbot from "../Chatbot/Chatbot";

const EnterPathShaala = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [showAuth, setShowAuth] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleGoogleSignIn = () => {
    // TODO: Integrate Google Sign-In logic here
    setShowAuth(false);
  };
  const handleGoogleSignUp = () => {
    // TODO: Integrate Google Sign-Up logic here
    setShowAuth(false);
  };

  if (showAuth) {
    return (
      <div className="enter-pathshaala-auth">
        <div className="auth-cards-container">
          <div className="auth-card">
            <h2>Sign In</h2>
            <button className="google-auth-btn" onClick={handleGoogleSignIn}>
              Sign in with Google
            </button>
          </div>
          <div className="auth-card">
            <h2>Sign Up</h2>
            <button className="google-auth-btn" onClick={handleGoogleSignUp}>
              Sign up with Google
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="enter-pathshaala">
        <div className="loading-screen">
          <img src={loadingImage} alt="Loading..." className="loading-image" />
        </div>
      </div>
    );
  }

  if (selectedSubject === "Science") {
    return <ScienceTopics />;
  }

  return (
    <div className="enter-pathshaala">
      <div className="main-content">
        <h2>Welcome to PathShaala!</h2>
        <div className="card-container">
          <div className="flip-card" onClick={() => setSelectedSubject("Science")}>
            <div className="flip-card-inner">
              <div
                className="flip-card-front"
                style={{ backgroundImage: `url(${scienceBg})` }}
              ></div>
              <div className="flip-card-back">
                <p>Explore physics, chemistry, biology and more.</p>
              </div>
            </div>
          </div>

          <div className="flip-card">
            <div className="flip-card-inner">
              <div
                className="flip-card-front"
                style={{ backgroundImage: `url(${mathsBg})` }}
              ></div>
              <div className="flip-card-back">
                <p>Dive into algebra, geometry, calculus and logic.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Chatbot Button */}
      <Chatbot />
    </div>
  );
};

export default EnterPathShaala;
