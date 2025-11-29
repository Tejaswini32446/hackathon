import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";

export default function Register() {
  const [user, setUser] = useState({
    fullname: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();

  const handleRegister = () => {
    if (!user.fullname || !user.email || !user.username || !user.password) {
      alert("Please fill all fields");
      return;
    }

    if (user.password !== user.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    localStorage.setItem("user", JSON.stringify(user));
    alert("Registration successful!");

    navigate("/");
  };

  return (
    <div className="reg-bg">
      <div className="reg-box">
        <h2>Create an Account</h2>

        <input placeholder="Full Name" onChange={(e) => setUser({ ...user, fullname: e.target.value })} />
        <input placeholder="Email" onChange={(e) => setUser({ ...user, email: e.target.value })} />
        <input placeholder="Username" onChange={(e) => setUser({ ...user, username: e.target.value })} />
        <input type="password" placeholder="Password" onChange={(e) => setUser({ ...user, password: e.target.value })} />
        <input type="password" placeholder="Confirm Password" onChange={(e) => setUser({ ...user, confirmPassword: e.target.value })} />

        <button onClick={handleRegister}>Register</button>
      </div>
    </div>
  );
}
