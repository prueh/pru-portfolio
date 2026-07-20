import React from "react";
import resume from "../assets/resume.pdf";
import myPhoto from "../assets/my-photo.png";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay">
        <div className="hero-content">
          <img src={myPhoto} alt="Prudence Nthenya" className="hero-photo" />
          <h1>I'm Prudence Nthenya</h1>
          <p>Aspiring SOC Analyst | Cybersecurity Learner</p>
          <p>
            Cybersecurity is where my curiosity actually lives - investigating,
            detecting, and responding to threats. Home SOC lab, detection
            engineering, and hands-on security tooling.
          </p>
          <div className="hero-buttons">
            <a href={resume} className="btn primary-btn" target="_blank" rel="noopener noreferrer">
              Resume
            </a>
            <a href="#contact" className="btn secondary-btn">
              Contact
            </a>
          </div>
          <div className="social-icons">
            <a href="https://github.com/prueh" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/prudence-nthenya" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
