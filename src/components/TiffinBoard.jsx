import React, { useState } from "react";
import { useSupabaseTable, upsertRow } from "../hooks/useSupabase";
import { getTomorrowCookingPair } from "../utils/scheduleUtils";
import { ROOMMATES } from "../data/initialData";

export default function TiffinBoard({ currentUser }) {
  const [menuInput, setMenuInput] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split("T")[0];

  const { data: announcements, loading } = useSupabaseTable("tiffin_announcements");
  const { data: votes } = useSupabaseTable("tiffin_votes");

  const todayAnnouncement = announcements?.find((a) => a.date === tomorrowStr);
  const { pair, members } = getTomorrowCookingPair();
  const isCookingPair = members.some((m) => m.id === currentUser.id);

  const myVote = votes?.find(
    (v) => v.date === tomorrowStr && v.roommate_id === currentUser.id
  );

  async function postMenu() {
    if (!menuInput.trim()) return;
    setSubmitting(true);
    try {
      await upsertRow(
        "tiffin_announcements",
        {
          date: tomorrowStr,
          menu: menuInput.trim(),
          posted_by: currentUser.id,
          pair_id: pair.id,
        },
        "date"
      );
      setMenuInput("");
    } catch (e) {
      alert("Error posting menu: " + e.message);
    }
    setSubmitting(false);
  }

  async function castVote(wantsIt) {
    try {
      await upsertRow(
        "tiffin_votes",
        {
          date: tomorrowStr,
          roommate_id: currentUser.id,
          wants_tiffin: wantsIt,
        },
        "date,roommate_id"
      );
    } catch (e) {
      alert("Error voting: " + e.message);
    }
  }

  const yesVotes = votes?.filter((v) => v.date === tomorrowStr && v.wants_tiffin) || [];
  const noVotes = votes?.filter((v) => v.date === tomorrowStr && !v.wants_tiffin) || [];

  return (
    <div className="tiffin-board">
      <h2 className="section-title">🍱 Tomorrow's Tiffin</h2>

      <div className="cooking-pair-info">
        <span className="label">Cooking tomorrow:</span>
        <div className="member-chips">
          {members.map((m) => (
            <span key={m.id} className={`member-chip ${m.id === currentUser.id ? "me" : ""}`}>
              {m.name} {m.id === currentUser.id ? "(you)" : ""}
            </span>
          ))}
        </div>
      </div>

      {/* Cooking pair posts the menu */}
      {isCookingPair && (
        <div className="post-menu-box">
          <p className="post-menu-label">It's your turn to cook! What are you making?</p>
          <div className="post-menu-row">
            <input
              className="menu-input"
              type="text"
              placeholder="e.g. Dal Rice + Sabzi"
              value={menuInput}
              onChange={(e) => setMenuInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && postMenu()}
            />
            <button className="btn btn-primary" onClick={postMenu} disabled={submitting}>
              {submitting ? "Posting..." : todayAnnouncement ? "Update" : "Post"}
            </button>
          </div>
        </div>
      )}

      {/* Show the announced menu */}
      {loading ? (
        <div className="loading-text">Loading...</div>
      ) : todayAnnouncement ? (
        <div className="menu-announcement">
          <div className="menu-label">Tomorrow's menu:</div>
          <div className="menu-text">🍽️ {todayAnnouncement.menu}</div>
          <div className="posted-by">
            Posted by {ROOMMATES.find((r) => r.id === todayAnnouncement.posted_by)?.name}
          </div>

          {/* Vote section — everyone except cooking pair */}
          {!isCookingPair && (
            <div className="vote-section">
              <p className="vote-question">Do you want this tiffin?</p>
              <div className="vote-buttons">
                <button
                  className={`btn vote-btn yes ${myVote?.wants_tiffin === true ? "active" : ""}`}
                  onClick={() => castVote(true)}
                >
                  ✅ Yes, I want it!
                </button>
                <button
                  className={`btn vote-btn no ${myVote?.wants_tiffin === false ? "active" : ""}`}
                  onClick={() => castVote(false)}
                >
                  ❌ No thanks
                </button>
              </div>
              {myVote && (
                <p className="vote-status">
                  Your response: <strong>{myVote.wants_tiffin ? "✅ Yes" : "❌ No"}</strong>
                </p>
              )}
            </div>
          )}

          {/* Vote summary — visible to all */}
          <div className="vote-summary">
            <div className="vote-count yes-count">
              ✅ {yesVotes.length} want it
              <span className="vote-names">
                {yesVotes.map((v) => ROOMMATES.find((r) => r.id === v.roommate_id)?.name).join(", ")}
              </span>
            </div>
            <div className="vote-count no-count">
              ❌ {noVotes.length} skipping
              <span className="vote-names">
                {noVotes.map((v) => ROOMMATES.find((r) => r.id === v.roommate_id)?.name).join(", ")}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="no-menu">
          {isCookingPair
            ? "Post your menu above so others can vote!"
            : "Waiting for the cooking pair to post tomorrow's menu..."}
        </div>
      )}
    </div>
  );
}
