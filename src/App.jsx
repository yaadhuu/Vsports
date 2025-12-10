import React, { useState } from "react";
import ReactModal from "react-modal";
import "./App.css";

// Components
import LightPillar from "./components/LightPillar";
import Game from "./game/Game"; // flappy game

ReactModal.setAppElement("#root");

function App() {
  const [modeModalOpen, setModeModalOpen] = useState(false);
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [selectedMode, setSelectedMode] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    uid: "",
  });

  const openModeModal = () => setModeModalOpen(true);

  const openRazorpayPayment = () => {
    const options = {
      key: "rzp_test_123456",
      amount: 900,
      currency: "INR",
      name: "VSports Tournament",
      description: `${selectedMode} Registration`,
      handler: function () {
        alert("Payment successful! Slot booked 🎉");
        setFormModalOpen(false);
      },
      prefill: {
        name: formData.name,
        email: formData.email,
        contact: formData.phone,
      },
      theme: { color: "#00d4ff" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div className="page-root">

      {/* 🔥 FULL WEBSITE LIGHT PILLAR BACKGROUND */}
      <div className="pillar-bg">
        <LightPillar
          topColor="#5227FF"
          bottomColor="#FF9FFC"
          intensity={1.0}
          rotationSpeed={0.3}
          glowAmount={0.008}
          pillarWidth={3}
          pillarHeight={1}
          noiseIntensity={0.4}
        />
      </div>

      {/* NAVBAR */}
      <header className="top-nav">
        <div className="logo">
          V<span>SPORTS</span>
        </div>
        <nav className="nav-links">
          <button className="nav-link">Rules</button>
          <button className="nav-link">Schedule</button>
          <button className="nav-link">Leaderboard</button>
        </nav>
        <button className="nav-cta" onClick={openModeModal}>
          Register ₹9
        </button>
      </header>

      {/* HERO SECTION */}
      <main className="hero">

        {/* LEFT SIDE TEXT */}
        <section className="hero-content">
          <p className="hero-tag">
            Official Campus Esports • Free Fire / BGMI / Valorant (LAN / Online)
          </p>

          <h1 className="hero-title">
            Your Campus.
            <br />
            <span>Your Arena.</span>
          </h1>

          <p className="hero-subtitle">
            VSports hosts the most intense college battle royale. ₹9 entry.  
            Every registration is securely verified — no screenshots.
          </p>

          <div className="hero-actions">
            <button className="primary-btn" onClick={openModeModal}>
              Join Tournament for ₹9
            </button>
            <button className="ghost-btn">View Format & Rules</button>
          </div>

          <div className="hero-meta">
            <div>
              <span className="meta-label">Entry</span>
              <span className="meta-value">₹9 / player</span>
            </div>
            <div>
              <span className="meta-label">Games</span>
              <span className="meta-value">Free Fire • BGMI • More</span>
            </div>
            <div>
              <span className="meta-label">Mode</span>
              <span className="meta-value">Solo / Duo / Squad</span>
            </div>
            <div>
              <span className="meta-label">Location</span>
              <span className="meta-value">On-Campus Tournament</span>
            </div>
          </div>
        </section>

        {/* RIGHT SIDE — GAME */}
        <section className="hero-game">
          <Game />
        </section>
      </main>

      {/* RULES SECTION */}
      <section id="rules" className="rules-section">
        <h2>Format & Rules</h2>
        <p className="rules-subtitle">
          Fair, competitive and student-friendly. No cheating, no excuses.
        </p>

        <div className="rules-grid">

          <div className="rule-card">
            <h3>Match Format</h3>
            <ul>
              <li>Custom room lobbies</li>
              <li>Placement + kills = points</li>
              <li>Leaderboard decides winners</li>
            </ul>
          </div>

          <div className="rule-card">
            <h3>Fair Play</h3>
            <ul>
              <li>No emulator or scripts</li>
              <li>Strict anti-cheat</li>
              <li>Outsider teaming = DQ</li>
            </ul>
          </div>

          <div className="rule-card">
            <h3>Payments & Slots</h3>
            <ul>
              <li>Secure ₹9 online payment</li>
              <li>Instant verification</li>
              <li>Limited entries</li>
            </ul>
          </div>

          <div className="rule-card">
            <h3>Communication</h3>
            <ul>
              <li>Room ID via WhatsApp / Email</li>
              <li>Join 10 minutes early</li>
              <li>Follow coordinators strictly</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>VSports • Campus Esports Hub</p>
        <p className="footer-sub">
          Built for competitive gamers who grind hard.
        </p>
      </footer>

      {/* MODE SELECT MODAL */}
      <ReactModal
        isOpen={modeModalOpen}
        onRequestClose={() => setModeModalOpen(false)}
        className="modal-content"
        overlayClassName="modal-overlay"
      >
        <h2>Select Mode</h2>
        <div className="mode-buttons">
          {["Solo", "Duo", "Squad"].map((mode) => (
            <button
              key={mode}
              onClick={() => {
                setSelectedMode(mode);
                setModeModalOpen(false);
                setFormModalOpen(true);
              }}
            >
              {mode}
            </button>
          ))}
        </div>
      </ReactModal>

      {/* REGISTRATION FORM MODAL */}
      <ReactModal
        isOpen={formModalOpen}
        onRequestClose={() => setFormModalOpen(false)}
        className="modal-content"
        overlayClassName="modal-overlay"
      >
        <h2>{selectedMode} Registration</h2>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            openRazorpayPayment();
          }}
        >
          <input
            required
            placeholder="Full Name"
            onChange={(e) =>
              setFormData((d) => ({ ...d, name: e.target.value }))
            }
          />
          <input
            required
            placeholder="Phone Number"
            onChange={(e) =>
              setFormData((d) => ({ ...d, phone: e.target.value }))
            }
          />
          <input
            required
            type="email"
            placeholder="Email"
            onChange={(e) =>
              setFormData((d) => ({ ...d, email: e.target.value }))
            }
          />
          <input
            required
            placeholder="Game UID"
            onChange={(e) =>
              setFormData((d) => ({ ...d, uid: e.target.value }))
            }
          />

          <button type="submit" className="pay-btn">
            Pay ₹9 & Book Slot
          </button>
        </form>
      </ReactModal>
    </div>
  );
}

export default App;
