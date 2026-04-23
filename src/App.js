import React, { useState, useEffect } from "react";
import LoginScreen from "./components/LoginScreen";
import Header from "./components/Header";
import ScheduleCard from "./components/ScheduleCard";
import MealBoard from "./components/MealBoard";
import { getSchedule } from "./utils/scheduleUtils";
import "./App.css";

const TABS = [
  { id: "today",    label: "Today",    icon: "📅" },
  { id: "tomorrow", label: "Next Day",  icon: "🗓️" },
  { id: "meals",    label: "Meals",    icon: "🍽️" },
];



export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab]     = useState("today");

  useEffect(() => {
    const saved = localStorage.getItem("rm_user");
    if (saved) setCurrentUser(JSON.parse(saved));
  }, []);

  function handleLogin(user) {
    setCurrentUser(user);
    localStorage.setItem("rm_user", JSON.stringify(user));
  }

  function handleLogout() {
    setCurrentUser(null);
    localStorage.removeItem("rm_user");
  }

  if (!currentUser) return <LoginScreen onLogin={handleLogin} />;

  const today                              = new Date();
  const { today: todaySchedule, tomorrow: tomorrowSchedule, nextWDDate, isWeekend } = getSchedule(today);

  return (
    <div className="app">
      <Header currentUser={currentUser} onLogout={handleLogout} />

      <main className="main-content">
        {activeTab === "today" && (
          <ScheduleCard
            schedule={todaySchedule || []}
            isToday={true}
            isWeekend={isWeekend}
            date={today}
            currentUser={currentUser}
          />
        )}
        {activeTab === "tomorrow" && (
          <ScheduleCard
            schedule={tomorrowSchedule}
            isToday={false}
            isWeekend={false}
            date={nextWDDate}
            currentUser={currentUser}
          />
        )}
        {activeTab === "meals" && (
          <MealBoard currentUser={currentUser} />
        )}
      </main>

      <nav className="bottom-nav" role="navigation" aria-label="Main navigation">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`bottom-tab ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
            aria-current={activeTab === tab.id ? "page" : undefined}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-label">{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
