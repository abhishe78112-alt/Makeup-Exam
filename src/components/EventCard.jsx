function EventCard({
  event,
  deleteEvent,
  completeEvent
}) {

  return (
    <div className="card">

      <h3>{event.eventName}</h3>

      <p>
        Date: {event.date}
      </p>

      <p>
        Venue: {event.venue}
      </p>

      <p>
        Organizer: {event.organizer}
      </p>

      <p
        style={{
          color:
            event.status === "Completed"
            ? "green"
            : "red",

          fontWeight:"bold"
        }}
      >
        Status: {event.status}
      </p>

      {
        event.status !== "Completed" && (

          <button
            onClick={completeEvent}
          >
            Complete
          </button>

        )
      }

      <button
        onClick={deleteEvent}
        style={{
          background:"crimson"
        }}
      >
        Delete
      </button>

    </div>
  );
}

export default EventCard;