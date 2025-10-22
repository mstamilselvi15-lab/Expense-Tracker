import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Login from "./login";
import Home from "./home";
import About from "./about";
import Contact from "./contact";
import "./App.css";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Router>
    
      <nav>
        <Link to="/">Login</Link> | 
        <Link to="/home">Home</Link> | 
        <Link to="/about">About</Link>|
        <Link to="/contact">Contact</Link>
      </nav>

 
      <Routes>
        <Route path="/" element={<Login onLogin={() => setIsAuthenticated(true)} />} />
        <Route
          path="/home"
          element={isAuthenticated ? <Home /> : <Login onLogin={() => setIsAuthenticated(true)} />}
        />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;

