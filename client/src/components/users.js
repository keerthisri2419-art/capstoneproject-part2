
import React, { useEffect, useState } from "react";
import API from "../api";

function Users() {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Users
  const fetchUsers = async () => {
    try {
      const response = await API.get("/users");
      setUsers(response.data);

    } catch (error) {
      console.log(
        "Fetch Users Error:",
        error.response?.data || error.message
      );

      alert("Unable to fetch users");

    } finally {
      setLoading(false);
    }
  };

  // Delete User
  const deleteUser = async (id) => {

    if (window.confirm("Are you sure you want to delete this user?")) {

      try {
        await API.delete(`/users/${id}`);

        alert("User Deleted Successfully!");

        fetchUsers();

      } catch (error) {
        console.log(
          "Delete User Error:",
          error.response?.data || error.message
        );

        alert("Unable to delete user");
      }
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="container">

      <h2>Registered Users</h2>

      {loading ? (
        <p>Loading users...</p>
      ) : users.length === 0 ? (
        <p>No users found. Please register first.</p>
      ) : (

        users.map((user) => (
          <div className="card" key={user._id}>

            <h3>{user.name}</h3>

            <p>Email: {user.email}</p>

            <button onClick={() => deleteUser(user._id)}>
              Delete
            </button>

          </div>
        ))

      )}

    </div>
  );
}

export default Users;
