
import React, { useEffect, useState } from "react";
import API from "../api";

function Sessions() {

  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch All Sessions
  const fetchSessions = async () => {
    try {
      const response = await API.get("/sessions");
      setSessions(response.data);

    } catch (error) {
      console.log(
        "Error Fetching Sessions:",
        error.response?.data || error.message
      );

      alert("Unable to fetch sessions");

    } finally {
      setLoading(false);
    }
  };

  // Complete Session
  const completeSession = async (id) => {
    try {
      await API.patch(`/sessions/${id}`);

      alert("Session Completed Successfully!");

      fetchSessions();

    } catch (error) {
      console.log("Complete Error:", error.response?.data || error.message);
      alert("Unable to complete session");
    }
  };

  // Delete Session
  const deleteSession = async (id) => {

    if (window.confirm("Do you want to delete this session?")) {

      try {
        await API.delete(`/sessions/${id}`);

        alert("Session Deleted Successfully!");

        fetchSessions();

      } catch (error) {
        console.log("Delete Error:", error.response?.data || error.message);
        alert("Unable to delete session");
      }
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  if (loading) {
    return (
      <div className="container">
        <h2>Loading Sessions...</h2>
      </div>
    );
  }

  return (
    <div className="container">

      <h2>My Study Sessions</h2>

      {sessions.length === 0 ? (

        <p>No Study Sessions Available. Please Add a Session.</p>

      ) : (

        sessions.map((session) => (

          <div className="card" key={session._id}>

            <h3>{session.subject}</h3>

            <p>
              <strong>Topic:</strong> {session.topic}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {new Date(session.date).toLocaleString()}
            </p>

            <p>
              <strong>Duration:</strong> {session.duration} minutes
            </p>

            <p>
              <strong>Reminder:</strong>{" "}
              {session.reminder ? "Enabled" : "Disabled"}
            </p>

            <p>
              <strong>Status:</strong> {session.status}
            </p>

            {session.status !== "Completed" && (

              <button onClick={() => completeSession(session._id)}>
                Complete
              </button>

            )}

            <button onClick={() => deleteSession(session._id)}>
              Delete
            </button>

          </div>

        ))
      )}

    </div>
  );
}

export default Sessions;
