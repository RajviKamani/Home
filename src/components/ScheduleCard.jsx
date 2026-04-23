import React from "react";
import { getPairForRoommate } from "../utils/scheduleUtils";

const TASK_STYLE = {
  cooking:  { bg: "#FEF3C7", color: "#D97706" },
  utensils: { bg: "#DBEAFE", color: "#2563EB" },
  cleaning: { bg: "#F3E8FF", color: "#7C3AED" },
};

function formatDate(date) {
  return date.toLocaleDateString("en-IN", {
    weekday: "long", day: "numeric", month: "short",
  });
}

// Weekend placeholder — shown when today is Sat/Sun
function WeekendCard() {
  return (
    <div className="schedule-page">
      <div className="page-hero" style={{ background: "linear-gradient(135deg,#0F172A,#1E3A5F)" }}>
        <div className="hero-eyebrow">Today</div>
        <div className="hero-title">Weekend 🎉</div>
        <div className="hero-date">{formatDate(new Date())}</div>
      </div>
      <div className="weekend-card">
        <span className="weekend-emoji">😴</span>
        <p className="weekend-title">No duties today!</p>
        <p className="weekend-sub">Enjoy your weekend. Schedule resumes on Monday.</p>
      </div>
    </div>
  );
}

export default function ScheduleCard({ schedule, isToday, currentUser, date, isWeekend }) {
  // Show weekend card when today is Sat/Sun and we're on the "Today" tab
  if (isToday && isWeekend) return <WeekendCard />;

  const myPairId = getPairForRoommate(currentUser?.id)?.id;
  const myTasks  = schedule.filter((s) => s.pair.id === myPairId);

  const heroLabel = isToday ? "Today" : "Next Weekday";
  const heroTitle = isToday ? "Today's Duties" : "Upcoming Duties";
  const heroStyle = isToday
    ? { background: "linear-gradient(135deg,#7C3AED,#9333EA)" }
    : { background: "linear-gradient(135deg,#0F172A,#1E3A5F)" };

  return (
    <div className="schedule-page">
      {/* Hero */}
      <div className="page-hero" style={heroStyle}>
        <div className="hero-eyebrow">{heroLabel}</div>
        <div className="hero-title">{heroTitle}</div>
        <div className="hero-date">{formatDate(date)}</div>
        {myTasks.length > 0 && (
          <div className="hero-banner">
            ⚡ Your turn: {myTasks.map((t) => t.task.label.replace(/^.\s/, "")).join(" & ")}
          </div>
        )}
      </div>

      {/* Task cards */}
      <div className="task-list">
        {schedule.map(({ task, pair, members }) => {
          const s      = TASK_STYLE[task.id] || TASK_STYLE.cooking;
          const isMine = pair.id === myPairId;
          return (
            <div
              key={task.id}
              className={`task-card ${isMine ? "task-card-mine" : ""}`}
              style={{ "--tc": s.color, "--tc-bg": s.bg }}
            >
              <div className="task-card-icon-wrap" style={{ background: s.bg }}>
                <span className="task-card-icon">{task.icon}</span>
              </div>
              <div className="task-card-body">
                <div className="task-card-name">{task.label.replace(/^.\s/, "")}</div>
                <div className="task-card-pair">{pair.name}</div>
                <div className="task-card-members">
                  {members.map((m) => (
                    <span
                      key={m.id}
                      className={`mpill ${m.id === currentUser?.id ? "mpill-me" : ""}`}
                      style={m.id === currentUser?.id ? { background: s.color } : {}}
                    >
                      {m.name}
                    </span>
                  ))}
                </div>
              </div>
              {isMine && <span className="task-mine-badge">Your turn</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
