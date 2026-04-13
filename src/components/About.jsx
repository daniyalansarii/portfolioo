import React from "react";
import person2 from '../assets/images/person2.png'

function About() {
  return (
    <>
      <section id="about">
        <div className="container about-container">
          <h2>About Me</h2>

          <div className="about-content">
            
            <div className="about-image">
              <img src={person2} alt="About Daniyal" />
            </div>

            <div className="about-text">
              <h3>Professional Web Developer & Designer</h3>

              <p>
                I design and develop modern web applications with a focus on{" "}
                <strong>MERN stack</strong>. I create stylish and responsive
                websites, web services, and online platforms that are
                user-friendly and scalable. My passion lies in crafting digital
                experiences that delight users while maintaining clean and
                efficient code.
              </p>

              <p>
                Technologies I work with include{" "}
                <strong>
                  HTML, CSS, JavaScript, React.js, Node.js, Express.js,
                  MongoDB
                </strong>
                , and more. I also implement authentication, dynamic content,
                REST APIs, and responsive UI designs.
              </p>

            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default About;