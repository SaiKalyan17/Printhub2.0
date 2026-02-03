import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav-container">
      {/* LEFT: Logo */}
      <div className="nav-logo">
        <img src="/vite.svg" alt="PrintHub Logo" />
      </div>

      {/* CENTER: Title */}
      <div className="nav-title">
        <h1>The Print Hub</h1>
      </div>

      {/* RIGHT: Menu / Hamburger */}
      <div className="nav-menu">
        {/* Desktop Menu */}
        <ul className="menu-list">
          <li>Home</li>
          <li>Services</li>
          <li>About</li>
          <li>Contact</li>
        </ul>

        {/* Hamburger */}
        <div
          className={`hamburger ${open ? "active" : ""}`}
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <ul className={`mobile-menu ${open ? "show" : ""}`}>
        <li onClick={() => setOpen(false)}>Home</li>
        <li onClick={() => setOpen(false)}>Services</li>
        <li onClick={() => setOpen(false)}>About</li>
        <li onClick={() => setOpen(false)}>Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;
