import React, { useState } from 'react';
import './nav_bar.css';

const NavBar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">Welcome</div>

      <ul className={`nav-links ${open ? 'active' : ''}`}>
        <li>
          <a href="#home" onClick={() => setOpen(false)}>
            Home
          </a>
        </li>
        <li>
          <a href="#about" onClick={() => setOpen(false)}>
            About
          </a>
        </li>
        <li>
          <a href="#experience" onClick={() => setOpen(false)}>
            Experience
          </a>
        </li>
        <li>
          <a href="#projects" onClick={() => setOpen(false)}>
            Projects
          </a>
        </li>
      </ul>

      <button
        className="menu-icon"
        aria-label="Toggle navigation"
        onClick={() => setOpen(!open)}
      >
        &#9776;
      </button>
    </nav>
  );
};

export default NavBar;
