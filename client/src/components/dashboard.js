
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

function Dashboard() {

  const [users, setUsers] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      const [userResponse, sessionResponse] = await Promise.all([
        API.get("/users"),
        API.get("/sessions")
      ]);

      setUsers(userResponse.data);
      setSessions(sessionResponse.data);

    } catch (error) {
      console.log(
        "Dashboard Error:",
        error.response?.data || error.message
      );

      alert("Unable to load dashboard data");

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const completedSessions = sessions.filter(
    (session) => session.status === "Completed"
  ).length;

  const pendingSessions = sessions.filter(
    (session) => session.status === "Pending"
  ).length;

  if (loading) {
    return <div className="container"><h2>Loading Dashboard...</h2></div>;
  }

  return (
    <div className="container">

      <h1>Smart Study Planner Dashboard</h1>

      <div className="dashboard">

        <div className="card">
          <h3>Total Users</h3>
          <h2>{users.length}</h2>
        </div>

        <div className="card">
          <h3>Total Sessions</h3>
          <h2>{sessions.length}</h2>
        </div>

        <div className="card">
          <h3>Completed Sessions</h3>
          <h2>{completedSessions}</h2>
        </div>

        <div className="card">
          <h3>Pending Sessions</h3>
          <h2>{pendingSessions}</h2>
        </div>

      </div>

      <div className="dashboard">

        <Link to="/users">
          <button>View Users</button>
        </Link>

        <Link to="/register">
          <button>Register User</button>
        </Link>

        <Link to="/add-session">
          <button>Add Study Session</button>
        </Link>

        <Link to="/sessions">
          <button>View Study Sessions</button>
        </Link>

      </div>

    </div>
  );
}

export default Dashboard;
