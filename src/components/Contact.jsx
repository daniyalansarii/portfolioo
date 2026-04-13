import React from "react";

function Contact() {
  return (
    <div>
      <section id="contact">
        <div className="container contact-container">
          <h2>Contact Me</h2>

          <form
            action="https://formspree.io/f/mqeaoggp"
            method="POST"
            className="contact-form"
          >
            <label htmlFor="name">Your Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              required
            />

            <label htmlFor="email">Your Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            />

            <label htmlFor="message">Your Message</label>
            <textarea
              id="message"
              name="message"
              placeholder="Type your message..."
              required
            ></textarea>

            <button type="submit" style={{ fontSize: "20px" }}>
              Send
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Contact;