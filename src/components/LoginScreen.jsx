import React from "react";
import { ROOMMATES } from "../data/initialData";

const COLORS = ["#7C3AED", "#DB2777", "#2563EB", "#059669", "#D97706", "#DC2626"];

export default function LoginScreen({ onLogin }) {
  return (
    <div className="login-screen">
      <div className="login-card">
        <div className="login-top">
          <span className="login-emoji">🏠</span>
          <h1>GharSaathi</h1>
          <p>Roommate duty manager</p>
        </div>
        <p className="login-label">Tap your name to continue</p>
        <div className="roommate-grid">
          {ROOMMATES.map((r, i) => (
            <button
              key={r.id}
              className="roommate-btn"
              onClick={() => onLogin({ ...r, color: COLORS[i] })}
              style={{ "--accent": COLORS[i] }}
            >
              <div className="rm-avatar" style={{ background: COLORS[i] }}>
                {r.avatar}
              </div>
              <span className="rm-name">{r.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
