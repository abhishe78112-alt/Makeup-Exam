function ParticipantCard({
  participant,
  deleteParticipant
}) {

  return (
    <div className="card">

      <h3>{participant.name}</h3>

      <p>
        {participant.email}
      </p>

      <p>
        Event: {participant.eventName}
      </p>

      <button
        onClick={deleteParticipant}
        style={{
          background:"crimson"
        }}
      >
        Delete
      </button>

    </div>
  );
}

export default ParticipantCard;