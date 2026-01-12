export default function MoodSelector({ onSelect }) {

  const moods = [
    "💼 Work",
    "💖 Date",
    "🍔 Quick Bite",
    "💸 Budget"
  ];

  return (
    <div className="mood-wrapper">
      {/* Floating Particles */}
      <div className="floating-bg">
        <span></span><span></span><span></span><span></span><span></span>
      </div>

      <h1 className="title">Find the best place for your mood 😄</h1>
      <p className="subtitle">Select one to get smart suggestions near you</p>

      <div className="mood-grid">
        {moods.map((m) => (
          <button
            key={m}
            className="mood-btn bounce"
            onClick={() => onSelect(m.replace(/[^A-Za-z ]/g, "").trim())}
          >
            {m}
          </button>
        ))}
      </div>
    </div>
  );
}
