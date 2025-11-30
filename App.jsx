import React, { useEffect, useState } from "react";

// === DATA (data.json inlined for a single-file demo) ===
const DATA = [
  {
    title: "Work",
    color: "linear-gradient(135deg,#ff8a65,#ff5c7a)",
    timeframes: {
      daily: { current: 5, previous: 7 },
      weekly: { current: 32, previous: 36 },
      monthly: { current: 103, previous: 128 },
    },
  },
  {
    title: "Play",
    color: "linear-gradient(135deg,#56ccf2,#2f80ed)",
    timeframes: {
      daily: { current: 1, previous: 2 },
      weekly: { current: 10, previous: 8 },
      monthly: { current: 23, previous: 29 },
    },
  },
  {
    title: "Study",
    color: "linear-gradient(135deg,#a18cd1,#fbc2eb)",
    timeframes: {
      daily: { current: 0, previous: 1 },
      weekly: { current: 4, previous: 7 },
      monthly: { current: 13, previous: 19 },
    },
  },
  {
    title: "Exercise",
    color: "linear-gradient(135deg,#42e695,#3bb2b8)",
    timeframes: {
      daily: { current: 1, previous: 1 },
      weekly: { current: 4, previous: 5 },
      monthly: { current: 11, previous: 18 },
    },
  },
  {
    title: "Social",
    color: "linear-gradient(135deg,#f6d365,#fda085)",
    timeframes: {
      daily: { current: 1, previous: 3 },
      weekly: { current: 5, previous: 10 },
      monthly: { current: 21, previous: 23 },
    },
  },
  {
    title: "Self Care",
    color: "linear-gradient(135deg,#ffd3a5,#fd6585)",
    timeframes: {
      daily: { current: 0, previous: 1 },
      weekly: { current: 2, previous: 2 },
      monthly: { current: 7, previous: 11 },
    },
  },
];

// === STYLES (inlined so you can paste this single file into src/App.jsx to demo) ===
const styles = `:root{
  --bg: #f5f7ff;
  --card-bg: #1f2a44;
  --soft-card: #ffffff;
  --primary: #5858ff;
  --muted: #94a3b8;
  --glass: rgba(255,255,255,0.06);
  --radius: 14px;
  --gap: 18px;
  --text-dark: #111827;
}
*{box-sizing:border-box}
html,body,#root{height:100%}
body{
  margin:0;
  font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
  background: var(--bg);
  color:var(--text-dark);
  -webkit-font-smoothing:antialiased;
  -moz-osx-font-smoothing:grayscale;
  padding:28px;
}
.container{
  max-width:1100px;
  margin:0 auto;
  display:grid;
  grid-template-columns: 260px 1fr;
  gap:var(--gap);
  align-items:start;
}
.profile-card{
  background: linear-gradient(180deg, var(--card-bg), #283447);
  color:white;
  padding:22px;
  border-radius:var(--radius);
  display:flex;
  flex-direction:column;
  gap:20px;
  min-height:220px;
  box-shadow: 0 10px 30px rgba(18,25,42,0.15);
}
.profile-top{
  display:flex;
  gap:16px;
  align-items:center;
}
.avatar{
  width:64px;
  height:64px;
  border-radius:50%;
  object-fit:cover;
  border:3px solid rgba(255,255,255,0.12);
}
.report-for{opacity:0.8;font-size:13px;margin:0}
.profile-name{font-size:20px;margin:0}
.periods{
  display:flex;
  flex-direction:column;
  gap:10px;
}
.period{
  background:transparent;
  color:rgba(255,255,255,0.85);
  border:none;
  text-align:left;
  padding:8px 10px;
  border-radius:10px;
  cursor:pointer;
  font-size:15px;
}
.period:hover{background:rgba(255,255,255,0.06)}
.period.active{
  background:var(--soft-card);
  color:var(--card-bg);
  font-weight:700;
}
.cards-grid{
  display:grid;
  grid-template-columns: repeat(3, 1fr);
  gap:var(--gap);
}
.card{
  background:var(--soft-card);
  border-radius:16px;
  padding:20px;
  position:relative;
  overflow:hidden;
  box-shadow: 0 6px 18px rgba(15,23,42,0.06);
  transition: transform .18s ease, box-shadow .18s ease;
  cursor:default;
}
.card:hover{
  transform: translateY(-6px);
  box-shadow: 0 18px 40px rgba(15,23,42,0.12);
}
.card .card-top{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
}
.card .title{
  font-size:15px;
  color:var(--muted);
  margin-bottom:8px;
}
.card .dots{
  opacity:0.5;
  font-size:18px;
  cursor:pointer;
}
.card .hours{
  font-size:28px;
  font-weight:700;
  margin-top:10px;
}
.card .previous{
  font-size:13px;
  color:var(--muted);
  margin-top:6px;
}
.card .accent{
  position:absolute;
  top:0;
  right:0;
  height:60px;
  width:120px;
  transform:translate(12px,-12px) rotate(8deg);
  opacity:0.95;
  filter:blur(.0px);
  border-radius:14px;
}
@media (max-width: 980px){
  .container{grid-template-columns: 1fr; padding:18px}
  .cards-grid{grid-template-columns: repeat(2, 1fr)}
}
@media (max-width: 560px){
  .cards-grid{grid-template-columns: 1fr}
  .profile-card{flex-direction:row; align-items:center; justify-content:space-between}
  .periods{flex-direction:row}
  .period{padding:6px 8px; font-size:13px}
}
button:focus{outline: 3px solid rgba(88,88,255,0.14)}
.card .dots:hover{opacity:1}
`;

// === Helper labels ===
const LABELS = {
  daily: "Yesterday",
  weekly: "Last Week",
  monthly: "Last Month",
};

// === ProfileCard ===
function ProfileCard({ period, setPeriod }) {
  return (
    <aside className="profile-card" aria-label="Profile card">
      <div className="profile-top">
        <img
          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.0.3&s=6b1f0ec1b6f145e1b6f1f0d6f9eafc1d"
          alt="avatar"
          className="avatar"
        />
        <div className="profile-text">
          <p className="report-for">Report for</p>
          <h1 className="profile-name">Jeremy Robson</h1>
        </div>
      </div>

      <nav className="periods" aria-label="Time periods">
        {["daily", "weekly", "monthly"].map((p) => (
          <button
            key={p}
            className={`period ${period === p ? "active" : ""}`}
            onClick={() => setPeriod(p)}
            aria-pressed={period === p}
          >
            {p[0].toUpperCase() + p.slice(1)}
          </button>
        ))}
      </nav>
    </aside>
  );
}

// === ActivityCard ===
function ActivityCard({ item, period }) {
  const tf = item.timeframes && item.timeframes[period];
  const current = tf ? tf.current : 0;
  const previous = tf ? tf.previous : 0;

  return (
    <article className="card" aria-label={`${item.title} card`}>
      <div className="accent" style={{ background: item.color }} aria-hidden />

      <div className="card-top">
        <div>
          <div className="title">{item.title}</div>
        </div>
        <div className="dots" aria-hidden>
          ⋯
        </div>
      </div>

      <div className="hours">{current}hrs</div>
      <div className="previous">{LABELS[period]} — {previous}hrs</div>
    </article>
  );
}

// === App ===
export default function App() {
  const [period, setPeriod] = useState("weekly");
  const [data] = useState(DATA);

  useEffect(() => {
    function onKey(e) {
      const periods = ["daily", "weekly", "monthly"];
      const idx = periods.indexOf(period);
      if (e.key === "ArrowLeft") {
        const newIdx = (idx - 1 + periods.length) % periods.length;
        setPeriod(periods[newIdx]);
      } else if (e.key === "ArrowRight") {
        const newIdx = (idx + 1) % periods.length;
        setPeriod(periods[newIdx]);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [period]);

  return (
    <main className="container">
      <style>{styles}</style>

      <ProfileCard period={period} setPeriod={setPeriod} />

      <section className="cards-grid" aria-live="polite">
        {data.map((item) => (
          <ActivityCard key={item.title} item={item} period={period} />
        ))}
      </section>
    </main>
  );
}
