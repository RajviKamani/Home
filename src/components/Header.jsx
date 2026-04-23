import React from "react";
import NotificationBell from "./NotificationBell";

export default function Header({ currentUser, onLogout }) {
  return (
    <header className="app-header">
      <div className="header-brand">
        <span className="brand-logo">🏠</span>
        <span className="brand-name">GharSaathi</span>
      </div>
      <div className="header-right">
        <NotificationBell currentUser={currentUser} />
        <div className="header-user-chip">
          <div className="h-avatar" style={{ background: currentUser.color || "#7C3AED" }}>
            {currentUser.avatar}
          </div>
          <span className="h-name">{currentUser.name}</span>
        </div>
        <button className="switch-btn" onClick={onLogout}>Switch</button>
      </div>
    </header>
  );
}
