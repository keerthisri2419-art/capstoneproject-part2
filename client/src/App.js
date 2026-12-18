
import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./components/home";
import Register from "./components/register";
import Users from "./components/users";
import AddSession from "./components/addsession";
import Sessions from "./components/sessions";
import Dashboard from "./components/dashboard";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <nav className="navbar">
        <h2>Smart Study Planner</h2>

        <div>
          <Link to="/">Home</Link>
          <Link to="/register">Register</Link>
          <Link to="/users">Users</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/add-session">Add Session</Link>
          <Link to="/sessions">Sessions</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/users" element={<Users />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-session" element={<AddSession />} />
        <Route path="/sessions" element={<Sessions />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
