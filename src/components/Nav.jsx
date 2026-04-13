import React, { useState } from "react";

function Nav() {
  const [active, setActive] = useState(false);

  const closeMenu = () => setActive(false);

  return (
    <nav className="navbar">
      <div className="container">

        {/* Brand */}
        <a href="#hero" className="brand">
          The Coders
        </a>

        {/* Hamburger */}
        <div className="hamburger" onClick={() => setActive(!active)}>
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Links */}
        <ul className={`nav-links ${active ? "active" : ""}`}>
          <li><a href="#hero" onClick={closeMenu}>Home</a></li>
          <li><a href="#about" onClick={closeMenu}>About</a></li>
          <li><a href="#skills" onClick={closeMenu}>Skills</a></li>
          <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
          <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
        </ul>

      </div>
    </nav>
  );
}

export default Nav;