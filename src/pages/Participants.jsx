import { useState, useEffect } from "react";

import ParticipantCard from "../components/ParticipantCard";

function Participants() {

  const [participants, setParticipants] =
    useState(() => {
      return JSON.parse(
        localStorage.getItem("participants")
      ) || [];
    });

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [eventName, setEventName] =
    useState("");

  useEffect(() => {

    localStorage.setItem(
      "participants",
      JSON.stringify(participants)
    );

  }, [participants]);

  // Add Participant

  const addParticipant = () => {

    if (
      !name.trim() ||
      !email.trim() ||
      !eventName.trim()
    ) {
      alert("Please fill all fields");
      return;
    }

    // Email Validation

    if(!email.includes("@")){
      alert("Invalid Email");
      return;
    }

    const newParticipant = {
      name,
      email,
      eventName
    };

    setParticipants([
      ...participants,
      newParticipant
    ]);

    setName("");
    setEmail("");
    setEventName("");
  };

  // Delete Participant

  const deleteParticipant = (index) => {

    const confirmDelete =
      window.confirm(
        "Delete participant?"
      );

    if (!confirmDelete) return;

    const updatedParticipants =
      participants.filter(
        (_, i) => i !== index
      );

    setParticipants(updatedParticipants);
  };

  return (
    <div className="container">

      <h1>Participants</h1>

      {/* Form */}

      <div className="form">

        <input
          type="text"
          placeholder="Participant Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          type="email"
          placeholder="Email ID"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Event Name"
          value={eventName}
          onChange={(e) =>
            setEventName(e.target.value)
          }
        />

        <button
          onClick={addParticipant}
        >
          Add Participant
        </button>

      </div>

      {/* Empty Message */}

      {
        participants.length === 0 && (
          <p>No Participants Available</p>
        )
      }

      {/* Participant Cards */}

      <div className="task-list">

        {
          participants.map(
            (participant, index) => (

            <ParticipantCard
              key={index}
              participant={participant}
              deleteParticipant={() =>
                deleteParticipant(index)
              }
            />

          ))
        }

      </div>

    </div>
  );
}

export default Participants;