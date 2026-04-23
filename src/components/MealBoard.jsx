import React, { useState } from "react";
import { useSupabaseTable, upsertRow } from "../hooks/useSupabase";
import { getTomorrowCookingPair } from "../utils/scheduleUtils";
import { ROOMMATES } from "../data/initialData";

const MEALS = [
  { id: "breakfast", label: "Breakfast", icon: "🌅", placeholder: "e.g. Poha, Upma, Paratha..." },
  { id: "tiffin",    label: "Tiffin",    icon: "🍱", placeholder: "e.g. Dal Rice + Sabzi..."   },
];

// Non-cooking roommates count (total - 2 cooks)
const VOTER_COUNT = ROOMMATES.length - 2;

function MealCard({ meal, tomorrowStr, currentUser, isCookingPair, announcements, votes }) {
  const [input, setInput]       = useState("");
  const [saving, setSaving]     = useState(false);

  const ann    = announcements?.find((a) => a.date === tomorrowStr && a.meal_type === meal.id);
  const myVote = votes?.find((v) => v.date === tomorrowStr && v.meal_type === meal.id && v.roommate_id === currentUser.id);
  const yesVotes = votes?.filter((v) => v.date === tomorrowStr && v.meal_type === meal.id &&  v.wants_tiffin) || [];
  const noVotes  = votes?.filter((v) => v.date === tomorrowStr && v.meal_type === meal.id && !v.wants_tiffin) || [];
  const pct = VOTER_COUNT > 0 ? Math.round((yesVotes.length / VOTER_COUNT) * 100) : 0;

  async function post() {
    if (!input.trim()) return;
    setSaving(true);
    try {
      await upsertRow("tiffin_announcements",
        { date: tomorrowStr, meal_type: meal.id, menu: input.trim(), posted_by: currentUser.id },
        "date,meal_type");
      setInput("");
    } catch (e) { alert(e.message); }
    setSaving(false);
  }

  async function vote(val) {
    try {
      await upsertRow("tiffin_votes",
        { date: tomorrowStr, meal_type: meal.id, roommate_id: currentUser.id, wants_tiffin: val },
        "date,meal_type,roommate_id");
    } catch (e) { alert(e.message); }
  }

  return (
    <div className="meal-card">
      {/* Card header */}
      <div className="meal-card-head">
        <span className="meal-card-icon">{meal.icon}</span>
        <span className="meal-card-title">{meal.label}</span>
        {ann && <span className="meal-posted-pill">✓ Posted</span>}
      </div>

      {/* Cook: post / update form */}
      {isCookingPair && (
        <div className="post-box">
          <p className="post-hint">
            {ann ? `Update ${meal.label.toLowerCase()} menu:` : `What's for ${meal.label.toLowerCase()} tomorrow?`}
          </p>
          <div className="post-row">
            <input
              className="post-input"
              type="text"
              placeholder={meal.placeholder}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && post()}
            />
            <button className="post-btn" onClick={post} disabled={saving}>
              {saving ? "…" : ann ? "Update" : "Post"}
            </button>
          </div>
          {ann && <p className="post-current">Now: <strong>{ann.menu}</strong></p>}
        </div>
      )}

      {/* Menu + voting */}
      {ann ? (
        <div className="meal-body">
          <div className="meal-dish">{ann.menu}</div>
          <div className="meal-by">
            posted by {ROOMMATES.find((r) => r.id === ann.posted_by)?.name}
          </div>

          {/* Vote buttons — only non-cooks */}
          {!isCookingPair && (
            <div className="vote-row">
              <button
                className={`vbtn vbtn-yes ${myVote?.wants_tiffin === true ? "vbtn-active" : ""}`}
                onClick={() => vote(true)}
              >
                👍 &nbsp;Yes!
              </button>
              <button
                className={`vbtn vbtn-no ${myVote?.wants_tiffin === false ? "vbtn-active" : ""}`}
                onClick={() => vote(false)}
              >
                👎 &nbsp;Skip
              </button>
            </div>
          )}

          {/* Results */}
          {(yesVotes.length + noVotes.length) > 0 && (
            <div className="vote-results">
              <div className="vote-track">
                <div className="vote-fill" style={{ width: `${pct}%` }} />
              </div>
              <div className="vote-labels">
                <span className="vlabel-yes">
                  👍 {yesVotes.length} — {yesVotes.map((v) => ROOMMATES.find((r) => r.id === v.roommate_id)?.name).join(", ")}
                </span>
                {noVotes.length > 0 && (
                  <span className="vlabel-no">
                    👎 {noVotes.length} — {noVotes.map((v) => ROOMMATES.find((r) => r.id === v.roommate_id)?.name).join(", ")}
                  </span>
                )}
              </div>
            </div>
          )}

          {!isCookingPair && !myVote && (
            <p className="vote-nudge">Tap to cast your vote ☝️</p>
          )}
        </div>
      ) : (
        <div className="meal-empty">
          {isCookingPair
            ? `Fill in the form above to post your ${meal.label.toLowerCase()} menu.`
            : `Waiting for the cooking pair to post ${meal.label.toLowerCase()}…`}
        </div>
      )}
    </div>
  );
}

export default function MealBoard({ currentUser }) {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr     = tomorrow.toISOString().split("T")[0];
  const tomorrowDisplay = tomorrow.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short" });

  const { data: announcements, loading } = useSupabaseTable("tiffin_announcements");
  const { data: votes }                  = useSupabaseTable("tiffin_votes");
  const { members }                      = getTomorrowCookingPair();
  const isCookingPair                    = members.some((m) => m.id === currentUser.id);

  return (
    <div className="meal-board">
      {/* Hero */}
      <div className="meal-hero">
        <div className="meal-hero-left">
          <div className="hero-eyebrow">Tomorrow's Menu</div>
          <div className="hero-title">What's cooking? 🍳</div>
          <div className="hero-date">{tomorrowDisplay}</div>
        </div>
        <div className="cook-badge">
          <span className="cook-badge-label">Cooking pair</span>
          <div className="cook-names">
            {members.map((m) => (
              <span key={m.id} className={`cook-chip ${m.id === currentUser.id ? "cook-chip-me" : ""}`}>
                {m.name}{m.id === currentUser.id ? " 👩‍🍳" : ""}
              </span>
            ))}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spin" />
          <span>Loading…</span>
        </div>
      ) : (
        <div className="meals-list">
          {MEALS.map((meal) => (
            <MealCard
              key={meal.id}
              meal={meal}
              tomorrowStr={tomorrowStr}
              currentUser={currentUser}
              isCookingPair={isCookingPair}
              announcements={announcements}
              votes={votes}
            />
          ))}
        </div>
      )}
    </div>
  );
}
