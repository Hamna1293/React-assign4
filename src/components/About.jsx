import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about">
      <h2>About Page</h2>
      <p>
        This page provides details about the project. It was created as part of
        Assignment 4 to demonstrate routing in React.
      </p>
      <ul>
        <li>✔ Built with React.js</li>
        <li>✔ Uses React Router for navigation</li>
        <li>✔ Styled with simple CSS</li>
      </ul>
    </div>
  );
}

export default About;
