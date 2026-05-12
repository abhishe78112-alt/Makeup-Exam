import { useState, useEffect } from "react";

import EventCard from "../components/EventCard";

function Events() {

  const [events, setEvents] =
    useState(() => {
      return JSON.parse(
        localStorage.getItem("events")
      ) || [];
    });

  const [eventName, setEventName] =
    useState("");

  const [date, setDate] =
    useState("");

  const [venue, setVenue] =
    useState("");

  const [organizer, setOrganizer] =
    useState("");

  const [search, setSearch] =
    useState("");

  useEffect(() => {

    localStorage.setItem(
      "events",
      JSON.stringify(events)
    );

  }, [events]);

  // Add Event

  const addEvent = () => {

    if (
      !eventName.trim() ||
      !date ||
      !venue.trim() ||
      !organizer.trim()
    ) {
      alert("Please fill all fields");
      return;
    }

    const newEvent = {
      eventName,
      date,
      venue,
      organizer,
      status: "Upcoming"
    };

    setEvents([
      ...events,
      newEvent
    ]);

    setEventName("");
    setDate("");
    setVenue("");
    setOrganizer("");
  };

  // Delete Event

  const deleteEvent = (index) => {

    const confirmDelete =
      window.confirm(
        "Delete this event?"
      );

    if (!confirmDelete) return;

    const updatedEvents =
      events.filter(
        (_, i) => i !== index
      );

    setEvents(updatedEvents);
  };

  // Complete Event

  const completeEvent = (index) => {

    const updatedEvents = [...events];

    updatedEvents[index].status =
      "Completed";

    setEvents(updatedEvents);
  };

  return (
    <div className="container">

      <h1>Events</h1>

      {/* Form */}

      <div className="form">

        <input
          type="text"
          placeholder="Event Name"
          value={eventName}
          onChange={(e) =>
            setEventName(e.target.value)
          }
        />

        <input
          type="date"
          value={date}
          onChange={(e) =>
            setDate(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Venue"
          value={venue}
          onChange={(e) =>
            setVenue(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Organizer Name"
          value={organizer}
          onChange={(e) =>
            setOrganizer(e.target.value)
          }
        />

        <button onClick={addEvent}>
          Add Event
        </button>

      </div>

      {/* Search */}

      <input
        type="text"
        placeholder="Search Event"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        style={{
          marginBottom:"20px",
          width:"350px"
        }}
      />

      {/* Empty Message */}

      {
        events.length === 0 && (
          <p>No Events Available</p>
        )
      }

      {/* Event Cards */}

      <div className="task-list">

        {
          events
          .filter((event) =>
            event.eventName
            .toLowerCase()
            .includes(search.toLowerCase())
          )
          .map((event, index) => (

            <EventCard
              key={index}
              event={event}
              deleteEvent={() =>
                deleteEvent(index)
              }
              completeEvent={() =>
                completeEvent(index)
              }
            />

          ))
        }

      </div>

    </div>
  );
}

export default Events;