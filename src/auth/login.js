import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";
import boxImage from "../assets/box.png"; // make sure box.png is in src/assets/

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (email === "admin" && password === "admin123") {
      navigate("/dashboard");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>login</h2>
        <input
          type="text"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleLogin}>Login</button>
      </div>

      <div className="right-side">
        <img src={boxImage} alt="Inventory Illustration" />
      </div>

      <div className="footer">
        <strong>INVENTORY MANAGEMENT SYSTEM</strong>
        <p>
          Richard C. Cuario, Jovelyn Resco, Jay N Buban, Bryan Buella, Jody
          Vista
        </p>
      </div>
    </div>
  );
}

export default Login;
