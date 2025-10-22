import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);
  }, []);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  function handleLogin(e) {
    e.preventDefault();
    if (!username || !password) {
      setError("Enter username and password");
      return;
    }

    const userExists = users.find(
      (user) => user.username === username && user.password === password
    );

    if (userExists) {
      alert("✅ Login Successful!");
      setError("");
      onLogin();
      navigate("/home");
    } else {
      setError("❌ Invalid username or password");
    }
  }

  function handleRegister(e) {
    e.preventDefault();
    if (!username || !password) {
      setError("Enter username and password");
      return;
    }

    const userExists = users.find((user) => user.username === username);
    if (userExists) {
      setError("⚠️ Username already exists");
      return;
    }

    setUsers([...users, { username, password }]);
    setError("🎉 User registered! You can now login.");
  }

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form>
        <input
          type="text"
          value={username}
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          value={password}
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p className="error">{error}</p>}
        <div className="btn-group">
          <button type="submit" onClick={handleLogin}>
            Login
          </button>
          <button type="button" onClick={handleRegister}>
            Register
          </button>
        </div>
      </form>
    </div>
  );
}

export default Login;
