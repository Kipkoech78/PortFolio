import React from "react";
import "./About.css";
import profileImg from "../../assets/profile-image.jpg";

const skills = [
  { name: "Kotlin / Jetpack Compose", level: 85 },
   { name: "JavaScript", level: 82 },
  { name: "T-SQL / SQL Server", level: 80 },
  { name: "PostgreSQL & Firebase", level: 75 },
  { name: "C / C++", level: 70 },
  { name: "Python", level: 65 },
  { name: "ERP (Dynamics NAV/BC)", level: 60 },
  { name: "TensorFlow / Keras", level: 50 },
];

function About() {
  return (
    <div id="about" className="about">
      <div className="about-title">
        <h1>About me</h1>
      </div>
      <div className="about-sections">
        <div className="about-left">
          <img src={profileImg} alt="Kipkoech Linus Ngetich" />
        </div>
        <div className="about-right">
          <div className="about-paragraph">

            <p>
              I'm a Software Systems Developer with a strong foundation in Android development, backend engineering,
              databases, and enterprise integrations. I build Android applications using Kotlin and Jetpack Compose,
              implementing secure authentication, RESTful APIs, WebSocket communication, and payment
              integrations such as M-Pesa and PayPal. On the backend, I work with SQL Server (T-SQL),
              PostgreSQL, MongoDB, and Firebase, with practical experience in enterprise ERP systems,
              particularly Microsoft Dynamics NAV and Business Central.
            </p>

            <p>
              A Computer Science graduate from Kabarak University, I have hands-on experience delivering software solutions
              across healthcare, enterprise systems, and digital platforms. Beyond conventional software development,
              I'm expanding into AI/ML using Python, TensorFlow, and Keras, with a focus on building intelligent,
              scalable solutions that solve real-world problems. My experience spans collaborative innovation projects,
              hackathons and independent product development.
            </p>
          </div>
          <div className="about-skills">
            {skills.map((skill, i) => (
              <div className="about-skill" key={i}>
                <p>{skill.name}</p>
                <div className="about-skill-track">
                  <div
                    className="about-skill-fill"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="about-achievements">
        <div className="about-achievement">
          <h1>3+</h1>
          <p>YEARS OF EXPERIENCE</p>
        </div>
        <div className="about-achievement">
          <h1>5+</h1>
          <p>CERTIFICATIONS EARNED</p>
        </div>
        <div className="about-achievement">
          <h1>4+</h1>
          <p>PROJECTS SHIPPED</p>
        </div>
      </div>
    </div>
  );
}

export default About;