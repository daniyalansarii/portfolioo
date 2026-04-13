import React from "react";
import project1 from '../assets/images/project1.png' 
import project2 from '../assets/images/project2.png' 
function Projects() {
  return (
    <div>
      <section id="projects">
        <div className="container projects-container">
          <h2>Projects</h2>

          <div className="project-card">
            <img src={project1} alt="E-Commerce App" />
            <h3 style={{ fontSize: "40px" }}>E-Commerce App</h3>
            <p style={{ fontSize: "24px" }}>
              Built a full-stack e-commerce application with MERN stack,
              featuring product listing, search, filtering, dynamic cart, and
              secure checkout. Admin panel allows managing products, orders,
              and users.
            </p>
            <a
              href="https://adsstore-frontend.onrender.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              See Project
            </a>
          </div>

          <div className="project-card">
            <img src={project2} alt="Chat App" />
            <h3 style={{ fontSize: "40px" }}>Chat App</h3>
            <p style={{ fontSize: "24px" }}>
              Developed a real-time chat app using React, Node.js, and
              Socket.io. Supports multiple chat rooms, live messaging,
              typing indicators, and user authentication for secure sessions.
            </p>
            <a
              href="https://chat-appp-ktmw.onrender.com/login"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              See Project
            </a>
          </div>

        </div>
      </section>
    </div>
  );
}

export default Projects;