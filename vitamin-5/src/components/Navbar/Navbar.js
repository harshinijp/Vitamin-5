import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../../context/ThemeContext";
import "./Navbar.css";

function Navbar() {
  // Get theme and toggleTheme from context
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className={theme === "dark" ? "navbar navbar-dark" : "navbar navbar-light"}>
      <div className="nav-left">
        <h1>My App</h1>
        <ul>
          {/* Link components navigate without page refresh */}
          <li>
            <Link to="/home" className="nav-link">
              Home
            </Link>
          </li>
          <li>
            <Link to="/counter" className="nav-link">
              Counter
            </Link>
          </li>
        </ul>
      </div>
      
      {/* Theme toggle button */}
      <button onClick={toggleTheme} className="theme-button">
        {theme === "light" ? "🌙 Dark" : "☀️ Light"}
      </button>
    </nav>
  );
}

export default Navbar;