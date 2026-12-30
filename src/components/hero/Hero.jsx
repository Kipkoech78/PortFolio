import React from "react";
import "./Hero.css";
import profileImg from "../../assets/profile-image.jpg";
import AnchorLink from "react-anchor-link-smooth-scroll";
import resume from "../../assets/resume.pdf";

function Hero() {
  return (
    <div id="home" className="hero">
      <div className="hero-inner">
        <div className="hero-badge">
          <span className="hero-badge-dot"></span>
          Available for opportunities
        </div>

        <img src={profileImg} alt="Kipkoech Linus Ngetich" />

        <h1>
          <span>Kipkoech Linus Ngetich</span>
          Systems &amp; Android Developer
        </h1>

        <p>
          I am a Software Systems Developer and Computer Science graduate from
          Kabarak University, with over three years of hands-on experience building
          scalable web applications, Android solutions, enterprise systems, and
          database-driven platforms. Experienced in RESTful API development,
          healthcare interoperability (HL7 FHIR), ERP systems, and database
          management. I leverage modern technologies including Kotlin, React,
          Node.js, Python, and SQL, while expanding my expertise in AI/ML to
          develop intelligent, reliable, and impactful software solutions.
        </p>

        <div className="hero-learning">
          <span className="hero-learning-label">Currently learning</span>
          <p>
            Microsoft Dynamics NAV (Navision) ERP development: building in C/SIDE
            and C/AL on NAV 2016, with a keen interest in enterprise systems and
            moving toward Business Central.
          </p>
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <h3>3+</h3>
            <p>Years hands-on experience</p>
          </div>
          <div className="hero-stat">
            <h3>2</h3>
            <p>Hackathons</p>
          </div>
          <div className="hero-stat">
            <h3>4+</h3>
            <p>Projects shipped</p>
          </div>
        </div>

        <div className="hero-action">
          <AnchorLink className="hero-con" href="#projects" offset={50}>
            View My Work
          </AnchorLink>
          <AnchorLink className="anchorlink hero-connect" href="#contact" offset={50}>
            Connect with me
          </AnchorLink>
          <a href={resume} download="Linus-Ngetich-Resume.pdf" className="hero-resume">
            Download CV
          </a>
        </div>

        <div className="hero-links">
          <a
            href="https://github.com/Kipkoech78"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}

export default Hero;