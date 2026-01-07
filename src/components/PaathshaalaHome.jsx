import React from "react";
import './PaathshaalaHome.css';
import logoBg from '../assets/images/logo-bg.png';
import logoD from '../assets/images/dhriti-infotech-D-white.png';

function PaathshaalaHome({ setShowCard, setShowBlank }) {
  return (
    <div className="hero">
      <div
        className="bg"
        style={{ backgroundImage: `url(${logoBg})` }}
        aria-hidden="true"
      />
      <div
        className="drift"
        style={{ backgroundImage: `url(${logoD})` }}
        aria-hidden="true"
      />
      {/* <div className="center">
        <div
          className="logo"
          style={{ backgroundImage: `url(${logoD})` }}
          aria-hidden="true"
        />
        <div className="title">Dhriti Infotech</div>
        <div className="subtitle">Access DhriAI — an AI assistance for Kids</div>
      </div> */}
      <div className="content-area">
        <div
          className="card"
          onClick={() => setShowCard(false)}
        >
          <h3>Paathshaala</h3>
          <p>Access DhriAI, an AI assistance for Kids</p>
        </div>
        <div
          className="card"
          onClick={() => {
            setShowBlank(true);
            setShowCard(false);
          }}
        >
          <h3>Blank Component</h3>
          <p>Create or view a blank page</p>
        </div>
      </div>
    </div>
  );
}

export default PaathshaalaHome;
