
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <h1>Smart Study Planner</h1>

      <p>Plan your studies and manage your time effectively.</p>

      <Link to="/register">
        <button>Register</button>
      </Link>

      <Link to="/dashboard">
        <button>Dashboard</button>
      </Link>
    </div>
  );
}

export default Home;
