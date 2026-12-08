
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

function Header({ onLogin, onSignup, onNavigate }) {
  // Controls whether the mobile navigation menu is open.
  const [menuOpen, setMenuOpen] = useState(false);

  // Closes the mobile menu after a navigation link is clicked.
  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Handles navigation through the main website menu.
  const handleNavigation = (event, section) => {
    event.preventDefault();

    // Tell App.jsx which page or section the user wants.
    onNavigate(section);

    closeMenu();
  };

  return (
    <header className="site-header">
      <div className="header-container">

        {/* Campus Hive logo. */}
        <Logo />

        {/* Mobile menu toggle button. */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Main navigation links. */}
        <nav className={`nav ${menuOpen ? "nav-open" : ""}`}>

          <a
            href="#home"
            onClick={(event) => handleNavigation(event, "home")}
          >
            Home
          </a>

          <a
            href="#listings"
            onClick={(event) => handleNavigation(event, "listings")}
          >
            Listings
          </a>

          <a
            href="#about"
            onClick={(event) => handleNavigation(event, "about")}
          >
            About
          </a>

          <a
            href="#guide"
            onClick={(event) => handleNavigation(event, "guide")}
          >
            Guide
          </a>

          <a
            href="#contact"
            onClick={(event) => handleNavigation(event, "contact")}
          >
            Contact
          </a>

        </nav>

        {/* Login and signup actions. */}
        <div className="header-actions">

          <button
            className="login-link"
            onClick={onLogin}
          >
            Log in
          </button>

          <button
            className="btn btn-primary signup-btn"
            onClick={onSignup}
          >
            Sign up
          </button>

        </div>
      </div>
    </header>
  );
}

export default Header;
