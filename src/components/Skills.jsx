import React from "react";

function Skills() {
  return (
    <>
      <section id="skills">
        <div className="container skills-container">
          <h2>Skills</h2>

          <div className="skill">
            <h4>HTML</h4>
            <div className="progress">
              <div className="progress-fill" style={{ width: "90%" }}></div>
            </div>
          </div>

          <div className="skill">
            <h4>CSS</h4>
            <div className="progress">
              <div className="progress-fill" style={{ width: "80%" }}></div>
            </div>
          </div>

          <div className="skill">
            <h4>JavaScript</h4>
            <div className="progress">
              <div className="progress-fill" style={{ width: "75%" }}></div>
            </div>
          </div>

          <div className="skill">
            <h4>React.js</h4>
            <div className="progress">
              <div className="progress-fill" style={{ width: "70%" }}></div>
            </div>
          </div>

          <div className="skill">
            <h4>Node.js & Express</h4>
            <div className="progress">
              <div className="progress-fill" style={{ width: "65%" }}></div>
            </div>
          </div>

          <div className="skill">
            <h4>MongoDB</h4>
            <div className="progress">
              <div className="progress-fill" style={{ width: "60%" }}></div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default Skills;