import { useState } from "react";
import { Link } from "react-router-dom";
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
          <li><Link to = "/">Home </Link></li>
          <li> <Link to = "/service"> Services</Link> </li>
          <li> <Link to = "/about"> About</Link></li>
          <li><Link to = "/"> Contact </Link></li>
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
  <li>
    <Link to="/" onClick={() => setOpen(false)}>Home</Link>
  </li>
  <li>
    <Link to="/service" onClick={() => setOpen(false)}>Services</Link>
  </li>
  <li>
    <Link to="/about" onClick={() => setOpen(false)}>About</Link>
  </li>
  <li>Contact</li>
</ul>
    </nav>
  );
}

export default Navbar;
