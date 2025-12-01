import React from "react";
import resume from "../assets/resume (3).pdf";
import myPhoto from "../assets/my-photo.png"; 
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay">
        <div className="hero-content">
          <img src={myPhoto} alt="Prudence Nthenya" className="hero-photo" />
          <h1>I'm Prudence Nthenya</h1>
          <p>Developer & Aspiring Security Analyst</p>
          <p>
            I love creating meaningful digital solutions and exploring the world of cybersecurity. When I'm not coding, you'll find me reading, travelling, or discovering new tools and tech.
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
            <a href="https://linkedin.com/in/Prudence Nthenya" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
