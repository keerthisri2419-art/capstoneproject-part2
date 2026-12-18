
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function AddSession() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [saving, setSaving] = useState(false);

  const [session, setSession] = useState({
    userId: "",
    subject: "",
    topic: "",
    date: "",
    duration: "",
    reminder: false
  });

  // Fetch Registered Users
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await API.get("/users");
      setUsers(response.data);
    } catch (error) {
      console.log("Users Error:", error.response?.data || error.message);
      alert("Unable to load users. Check backend server.");
    } finally {
      setLoadingUsers(false);
    }
  };

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSession((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  // Add Session
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!session.userId) {
      alert("Please select a user");
      return;
    }

    if (Number(session.duration) <= 0) {
      alert("Duration must be greater than zero");
      return;
    }

    try {
      setSaving(true);

      const response = await API.post("/sessions", {
        ...session,
        duration: Number(session.duration),
        date: new Date(session.date)
      });

      console.log("Session Added:", response.data);

      alert("Study Session Added Successfully!");

      setSession({
        userId: "",
        subject: "",
        topic: "",
        date: "",
        duration: "",
        reminder: false
      });

      navigate("/sessions");

    } catch (error) {
      console.log(
        "Session Error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.error ||
        error.response?.data?.message ||
        error.message
      );

    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={containerStyle}>

      <h2>Add Study Session</h2>

      <form onSubmit={handleSubmit}>

        <label>Select User</label>

        <select
          name="userId"
          value={session.userId}
          onChange={handleChange}
          required
          disabled={loadingUsers || users.length === 0}
          style={inputStyle}
        >
          <option value="">
            {loadingUsers ? "Loading users..." : "-- Select User --"}
          </option>

          {users.map((user) => (
            <option key={user._id} value={user._id}>
              {user.name} ({user.email})
            </option>
          ))}
        </select>

        <label>Subject</label>

        <input
          type="text"
          name="subject"
          placeholder="Enter Subject"
          value={session.subject}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <label>Topic</label>

        <input
          type="text"
          name="topic"
          placeholder="Enter Topic"
          value={session.topic}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <label>Date and Time</label>

        <input
          type="datetime-local"
          name="date"
          value={session.date}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <label>Duration (Minutes)</label>

        <input
          type="number"
          name="duration"
          placeholder="Enter Duration"
          min="1"
          value={session.duration}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <label style={{ display: "block", marginTop: "15px" }}>
          <input
            type="checkbox"
            name="reminder"
            checked={session.reminder}
            onChange={handleChange}
          />
          {" "}Enable Reminder
        </label>

        <button
          type="submit"
          disabled={saving || loadingUsers || users.length === 0}
          style={buttonStyle}
        >
          {saving ? "Adding Session..." : "Add Session"}
        </button>

      </form>
    </div>
  );
}

const containerStyle = {
  maxWidth: "500px",
  margin: "40px auto",
  padding: "25px",
  border: "1px solid #ddd",
  borderRadius: "10px"
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "8px 0 15px",
  boxSizing: "border-box"
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "20px",
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer"
};

export default AddSession;
