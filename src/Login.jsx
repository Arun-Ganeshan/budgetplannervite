import { useState } from "react";
import "./Login.css";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      localStorage.setItem("loggedInUser", username);
      onLogin();
    } else {
      setError("Invalid username or password");
    }
  };

  const handleRegister = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (!username || !password) {
      setError("Enter username and password");
      return;
    }
    const exists = users.some((u) => u.username === username);
    if (exists) {
      setError("Username already exists");
      return;
    }
    users.push({ username, password });
    localStorage.setItem("users", JSON.stringify(users));
    setError("User registered! Please login");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">Budget Planner</h1>
        <p className="login-subtitle">Track your income and expenses easily</p>

        <div className="input-group">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <label>Username</label>
        </div>

        <div className="input-group">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <label>Password</label>
        </div>

        {error && <p className="error-message">{error}</p>}

        <div className="button-group">
          <button onClick={handleLogin}>Login</button>
          <button onClick={handleRegister} className="register-btn">
            Register
          </button>
        </div>

        <p className="login-footer">Your data is safe and secure</p>
      </div>
    </div>
  );
}
