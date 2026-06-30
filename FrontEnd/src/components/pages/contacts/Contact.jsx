import React from "react";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "./Contact.css";

const embeddedStyles = `
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Dark theme for contact form */
body {
  background: linear-gradient(180deg, #0f1724 0%, #071026 100%);
  color: #e6eef8;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.formdiv {
  max-width: 520px;
  margin: 48px auto;
  padding: 40px;
  background: linear-gradient(180deg, rgba(15,23,36,0.95) 0%, rgba(7,16,38,0.98) 100%);
  border-radius: 16px;
  border: 1px solid rgba(99,102,241,0.2);
  box-shadow: 0 20px 50px rgba(2,6,23,0.8), inset 0 1px 0 rgba(255,255,255,0.05);
  animation: slideInUp 0.6s ease-out;
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.formdiv h2 {
  text-align: center;
  margin-bottom: 32px;
  color: #f1f5f9;
  font-weight: 700;
  font-size: 28px;
  letter-spacing: -0.5px;
}

form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.field-label {
  font-size: 14px;
  color: #cbd5e1;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.text-input {
  width: 100%;
  padding: 14px 16px;
  background: rgba(30,41,59,0.6);
  border: 1.5px solid rgba(71,85,105,0.4);
  color: #e6eef8;
  border-radius: 10px;
  outline: none;
  font-size: 15px;
  transition: all 0.3s ease;
}

.text-input::placeholder {
  color: rgba(148,163,184,0.6);
}

.text-input:hover {
  border-color: rgba(99,102,241,0.4);
  background: rgba(30,41,59,0.8);
}

.text-input:focus {
  border-color: rgba(79,70,229,0.8);
  background: rgba(30,41,59,0.95);
  box-shadow: 0 0 0 3px rgba(79,70,229,0.1), inset 0 0 0 1px rgba(79,70,229,0.2);
}

.checkbox-field {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #cbd5e1;
  padding: 12px;
  border-radius: 8px;
  background: rgba(99,102,241,0.05);
  transition: all 0.2s ease;
}

.checkbox-field:hover {
  background: rgba(99,102,241,0.1);
}

.checkbox-field input[type="checkbox"] {
  width: 18px;
  height: 18px;
  accent-color: #4f46e5;
  cursor: pointer;
}

.error {
  color: #fca5a5;
  font-size: 13px;
  margin-top: 4px;
  font-weight: 500;
}

button {
  width: 100%;
  padding: 14px;
  margin-top: 8px;
  background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
  color: #fff;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  transition: transform 0.12s ease, box-shadow 0.12s ease;
}

button:hover {
  transform: translateY(-1px);
  box-shadow: 0 8px 18px rgba(79,70,229,0.18);
}

@media (max-width: 600px) {
  .formdiv {
    margin: 20px;
    padding: 18px;
  }
}
`;

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });

    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const errs = {};

    if (!formData.username.trim()) errs.username = "Username is required";
    else if (formData.username.trim().length < 3)
      errs.username = "Username must be at least 3 characters";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) errs.email = "Email is required";
    else if (!emailRegex.test(formData.email)) errs.email = "Enter a valid email";

    if (!formData.password) errs.password = "Password is required";
    else if (formData.password.length < 6)
      errs.password = "Password must be at least 6 characters";

    if (!formData.confirmPassword)
      errs.confirmPassword = "Please confirm your password";
    else if (formData.password !== formData.confirmPassword)
      errs.confirmPassword = "Passwords do not match";

    if (!formData.agreeTerms) errs.agreeTerms = "You must accept terms";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const response = await axios.post(
        "http://localhost:8080/api/users",
        formData,
      );

      toast.success("User Created Successfully");

      console.log(response.data);

      setFormData({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        agreeTerms: false,
      });

      setErrors({});
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Error Creating User");
    }
  };

  return (
    <>
      <style>{embeddedStyles}</style>
      <div className="formdiv">
        <h2>Register User</h2>

        <form onSubmit={handleSubmit} noValidate>
          <label className="field">
            <span className="field-label">Username</span>
            <input
              className="text-input"
              type="text"
              name="username"
              placeholder="Enter Username"
              value={formData.username}
              onChange={handleChange}
            />
            {errors.username && <div className="error">{errors.username}</div>}
          </label>

          <label className="field">
            <span className="field-label">Email</span>
            <input
              className="text-input"
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <div className="error">{errors.email}</div>}
          </label>

          <label className="field">
            <span className="field-label">Password</span>
            <input
              className="text-input"
              type="password"
              name="password"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && <div className="error">{errors.password}</div>}
          </label>

          <label className="field">
            <span className="field-label">Confirm Password</span>
            <input
              className="text-input"
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            {errors.confirmPassword && (
              <div className="error">{errors.confirmPassword}</div>
            )}
          </label>

          <label className="checkbox-field">
            <input
              type="checkbox"
              name="agreeTerms"
              checked={formData.agreeTerms}
              onChange={handleChange}
            />
            <span className="field-label">I agree to the Terms & Conditions</span>
          </label>
          {errors.agreeTerms && <div className="error">{errors.agreeTerms}</div>}

          <button type="submit" className="submit-btn">Register</button>
        </form>
      </div>
    </>
  );
};

export default Register;
