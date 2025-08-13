import React, { useState } from "react";
import { Link } from "react-scroll";


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        
        <h2 className="navbar-logo">Jasvanth</h2>

        
        <ul className={`navbar-menu ${isOpen ? "active" : ""}`}>
          <li>
            <Link to="home" smooth={true} duration={500} onClick={() => setIsOpen(false)}>Home</Link>
          </li>
          <li>
            <Link to="about" smooth={true} duration={500} onClick={() => setIsOpen(false)}>About</Link>
          </li>
          <li>
            <Link to="skills" smooth={true} duration={500} onClick={() => setIsOpen(false)}>Skills</Link>
          </li>
          <li>
            <Link to="experience" smooth={true} duration={500} onClick={() => setIsOpen(false)}>Experience</Link>
          </li>
          <li>
            <Link to="projects" smooth={true} duration={500} onClick={() => setIsOpen(false)}>Projects</Link>
          </li>
        </ul>

        
        <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
          ☰
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
