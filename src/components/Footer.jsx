import React from "react";

function Footer() {
  return (
    <div>
      <footer>
        <div className="container footer-container">

          <div className="footer-about">
            <h3>About Me</h3>
            <p>
              I am Daniyal Ansari, a MERN Stack Developer passionate about
              building modern web apps and learning new technologies.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-social">
            <h3>Follow Me</h3>
            <a
              href="https://www.linkedin.com/in/daniyal-ansarii/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/daniyalansarii"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>

        </div>

        <p className="footer-bottom">
          &copy; 2026 Daniyal Ansari. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

export default Footer;