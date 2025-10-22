import React from "react";
import { Link } from "react-router-dom";

function Welcome() {
  const username = localStorage.getItem("username") || "User";
  return (
    <div>
      <h1>🎉 Welcome, {username}!</h1>
      <p><Link to="/home">Go to Home</Link></p>
    </div>
  );
}

export default Welcome;
