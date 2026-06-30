import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import EditUser from "./EditUser";
import "./Contact.css";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const { data } = await axios.get("http://localhost:8080/api/users");

      setUsers(data);
    } catch (error) {
      console.error(error);

      toast.error(error.response?.data?.message || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:8080/api/users/${id}`);

      toast.success("User Deleted Successfully");

      fetchUsers();
    } catch (error) {
      console.error(error);

      toast.error(error.response?.data?.message || "Error deleting user");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) =>
    user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="user-list-container">
        <div className="loading-spinner">Loading Users...</div>
      </div>
    );
  }

  return (
    <div className="user-list-container">
      <div className="user-list-header">
        <h2 className="user-list-title">User Directory</h2>
        <p className="user-list-subtitle">{filteredUsers.length} user{filteredUsers.length !== 1 ? 's' : ''} found</p>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search by username or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {filteredUsers.length === 0 ? (
        <div className="empty-state">
          <h3>No Users Found</h3>
          <p>{searchTerm ? "Try adjusting your search." : "Add your first user to get started."}</p>
        </div>
      ) : (
        <div className="user-cards-grid">
          {filteredUsers.map((user) => (
            <div key={user._id} className="user-card">
              <div className="user-card-header">
                <h3 className="user-card-name">{user.username}</h3>
                <span className={`terms-badge ${user.agreeTerms ? 'accepted' : 'pending'}`}>
                  {user.agreeTerms ? '✓ Terms Accepted' : '⊘ Pending'}
                </span>
              </div>

              <div className="user-card-content">
                <div className="user-info-row">
                  <span className="info-label">Email:</span>
                  <span className="info-value">{user.email}</span>
                </div>
              </div>

              <div className="user-card-actions">
                <EditUser user={user} fetchUsers={fetchUsers} />
                <button
                  onClick={() => handleDelete(user._id)}
                  className="delete-btn"
                  title="Delete user"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserList;