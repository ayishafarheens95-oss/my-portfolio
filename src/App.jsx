import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">

      {/* Header Section */}
      <header>
        <h1>Your Full Name</h1>
        <p className="tagline">Aspiring Full-Stack Developer</p>
      </header>

      {/* About Me Section */}
      <section className="section">
        <h2>About Me</h2>
        <p>
          Hi! I'm a passionate learner currently exploring web development with
          React and Node.js. I enjoy building projects, understanding how
          things work, and improving my skills every day. I'm currently learning
          full-stack development and love working on creative ideas.
        </p>
      </section>

      {/* Hobbies Section */}
      <section className="section">
        <h2>Hobbies & Interests</h2>
        <ul>
          <li>
            <strong>Photography:</strong> I enjoy capturing landscapes and nature.
          </li>
          <li>
            <strong>Coding:</strong> I like solving problems and building small projects.
          </li>
          <li>
            <strong>Reading:</strong> I love reading self-improvement and tech content.
          </li>
        </ul>
      </section>

      {/* Skills Section */}
      <section className="section">
        <h2>Skills</h2>
        <ul>
          <li>JavaScript</li>
          <li>React + Vite</li>
          <li>HTML & CSS</li>
        </ul>
      </section>

    </div>
  );
}

export default App;

