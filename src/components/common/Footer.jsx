import React from "react";
import Logo from "./Logo";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <Logo />
          <p>
            Find a comfortable place to stay while you focus
            on your academic journey.
          </p>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <a href="#home">Home</a>
          <a href="#listings">Listings</a>
          <a href="#about">About Us</a>
          <a href="#guide">How It Works</a>
        </div>

        <div className="footer-links">
          <h3>Get Started</h3>
          <a href="#listings">Find Accommodation</a>
          <a href="#contact">Contact Us</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Campus Hive. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
