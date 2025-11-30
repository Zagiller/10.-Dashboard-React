const labels = {
  daily: "Yesterday",
  weekly: "Last Week",
  monthly: "Last Month",
};

function ActivityCard({ item, period }) {
  const t = item.timeframes[period];

  return (
    <article className="card">
      <div className="accent" style={{ background: item.color }}></div>

      <div className="card-top">
        <div className="title">{item.title}</div>
        <div className="dots">⋯</div>
      </div>

      <div className="hours">{t.current}hrs</div>
      <div className="previous">{labels[period]} — {t.previous}hrs</div>
    </article>
  );
}

export default ActivityCard;
