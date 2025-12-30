import React, { useState } from 'react';
import { NavLink } from "react-router-dom";
import { NavLinks } from '../Data/NavLinks';
import '../Styles/Navbar.css';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const handleLinkClick = () => setOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-inner">
          <h2 className="logo">Bookstore</h2>

          <button className="menu-toggle" onClick={() => setOpen(!open)}>
            ☰
          </button>

          <ul className={`nav-links ${open ? "open" : ""}`}>
            {NavLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                  }
                  onClick={handleLinkClick} 
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;