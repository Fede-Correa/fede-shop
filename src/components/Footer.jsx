import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <section className="social-media">
          <a href="http://www.facebook.com" target="_blank" rel="noopener noreferrer" className="social-link">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="http://www.x.com" target="_blank" rel="noopener noreferrer" className="social-link">
            <i className="fa-brands fa-x-twitter"></i>
          </a>
          <a href="http://www.google.com" target="_blank" rel="noopener noreferrer" className="social-link">
            <i className="fab fa-google"></i>
          </a>
          <a href="http://www.instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="http://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">
            <i className="fab fa-linkedin"></i>
          </a>
          <a href="http://www.github.com" target="_blank" rel="noopener noreferrer" className="social-link">
            <i className="fab fa-github"></i>
          </a>
        </section>
      </div>

      <div className="footer-copy">
        © 2025 Copyright:
        <a href="https://google.com/" target="blank" className="footer-link">
          Fede Shop
        </a>
      </div>
    </footer>
  );
}

export default Footer;
