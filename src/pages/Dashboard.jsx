function Dashboard() {

  const events =
    JSON.parse(localStorage.getItem("events")) || [];

  const participants =
    JSON.parse(localStorage.getItem("participants")) || [];

  const upcoming =
    events.filter(
      (event) =>
      event.status === "Upcoming"
    ).length;

  const completed =
    events.filter(
      (event) =>
      event.status === "Completed"
    ).length;

  return (
    <div className="container">

      <h1>Dashboard</h1>

      <div className="dashboard">

        <div className="card">
          <h2>Total Events</h2>

          <p className="count">
            {events.length}
          </p>
        </div>

        <div className="card">
          <h2>Upcoming Events</h2>

          <p className="count">
            {upcoming}
          </p>
        </div>

        <div className="card">
          <h2>Completed Events</h2>

          <p className="count">
            {completed}
          </p>
        </div>

        <div className="card">
          <h2>Total Participants</h2>

          <p className="count">
            {participants.length}
          </p>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;