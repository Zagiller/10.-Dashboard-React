function ProfileCard({ period, setPeriod }) {
  return (
    <aside className="profile-card">
      <div className="profile-top">
        <img
          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format"
          alt="avatar"
          className="avatar"
        />
        <div>
          <p className="report-for">Report for</p>
          <h1 className="profile-name">Jeremy Robson</h1>
        </div>
      </div>

      <nav className="periods">
        {["daily", "weekly", "monthly"].map(p => (
          <button
            key={p}
            className={`period ${period === p ? "active" : ""}`}
            onClick={() => setPeriod(p)}
          >
            {p[0].toUpperCase() + p.slice(1)}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default ProfileCard;
