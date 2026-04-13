import React from "react";
import person from "../assets/images/person.png";

function Hero() {
  return (
    <>
      <section id="hero">
        <div className="container hero-container">
          <div className="hero-text">
            <h1>
              Hello, I'm <span className="name">Daniyal Ansari</span>
            </h1>

            <p>
              I am a MERN Stack Developer based in Pakistan. I build full-stack
              web applications using{" "}
              <strong>MongoDB, Express.js, React.js, and Node.js</strong>. I
              specialize in creating responsive, modern, and dynamic web apps
              that provide excellent user experience. I am passionate about
              learning new technologies and continuously improving my skills.
            </p>
          </div>

          <div className="hero-image">
            <img src={person} alt="Daniyal Ansari" />
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
