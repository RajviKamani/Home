import React, { useState } from "react";
import { useSupabaseTable } from "../hooks/useSupabase";
import { getPairForRoommate, getSchedule } from "../utils/scheduleUtils";

export default function NotificationBell({ currentUser }) {
  const [open, setOpen] = useState(false);

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split("T")[0];

  const { data: announcements } = useSupabaseTable("tiffin_announcements");
  const { tomorrow: tomorrowSchedule } = getSchedule();
  const myPair  = getPairForRoommate(currentUser.id);
  const myTasks = tomorrowSchedule.filter((s) => s.pair.id === myPair?.id);

  const notifs = [];
  myTasks.forEach((t) => {
    notifs.push({ id: `t-${t.task.id}`, icon: t.task.icon, type: "task",
      text: `Tomorrow it's your turn: ${t.task.label.replace(/^.\s/, "")}` });
  });
  ["breakfast", "tiffin"].forEach((mt) => {
    const a = announcements?.find((x) => x.date === tomorrowStr && x.meal_type === mt);
    if (a) notifs.push({ id: `m-${mt}`, icon: mt === "breakfast" ? "🌅" : "🍱", type: "menu",
      text: `${mt === "breakfast" ? "Breakfast" : "Tiffin"} tomorrow: ${a.menu}` });
  });

  return (
    <div className="bell-wrap">
      <button className="bell-btn" onClick={() => setOpen(true)} aria-label="Notifications">
        🔔
        {notifs.length > 0 && <span className="bell-dot" />}
      </button>

      {open && (
        <>
          <div className="notif-overlay" onClick={() => setOpen(false)} />
          <div className="notif-sheet">
            <div className="notif-handle" />
            <div className="notif-sheet-header">
              <span className="notif-sheet-title">Notifications</span>
              <button className="notif-close-btn" onClick={() => setOpen(false)}>✕</button>
            </div>
            <div className="notif-list">
              {notifs.length === 0 ? (
                <div className="notif-empty">
                  <span>🎉</span>
                  <span>All caught up!</span>
                </div>
              ) : notifs.map((n) => (
                <div key={n.id} className={`notif-item notif-${n.type}`}>
                  <div className="notif-icon-wrap">{n.icon}</div>
                  <span className="notif-text">{n.text}</span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
