import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "./Contact.css";

const EditUser = ({ user, fetchUsers }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [username, setUsername] = useState(user.username);
  const [email, setEmail] = useState(user.email);
  const [isUpdating, setIsUpdating] = useState(false);

  const updateUser = async () => {
    if (!username.trim() || !email.trim()) {
      toast.error("Username and email are required");
      return;
    }

    try {
      setIsUpdating(true);
      await axios.put(`http://localhost:8080/api/users/${user._id}`, {
        username: username.trim(),
        email: email.trim(),
      });

      toast.success("User Updated Successfully");
      fetchUsers();
      setIsOpen(false);
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Error Updating User");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleClose = () => {
    setUsername(user.username);
    setEmail(user.email);
    setIsOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="edit-btn"
        title="Edit user"
      >
        Edit
      </button>

      {isOpen && (
        <div className="modal-overlay" onClick={handleClose}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Edit User</h3>
              <button
                className="modal-close-btn"
                onClick={handleClose}
                title="Close"
              >
                ✕
              </button>
            </div>

            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email"
                  className="form-input"
                />
              </div>
            </div>

            <div className="modal-footer">
              <button
                onClick={handleClose}
                className="cancel-btn"
                disabled={isUpdating}
              >
                Cancel
              </button>
              <button
                onClick={updateUser}
                className="update-btn"
                disabled={isUpdating}
              >
                {isUpdating ? "Updating..." : "Update"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EditUser;