import React from "react";
import smartInventory from "../assets/smart-inventory-tracker.png";
import recipeFinder from "../assets/recipe-finder.png";
import todoMern from "../assets/todo-mern.png";
import "./Projects.css";

const projects = [
  {
    title: "Recipe Finder App",
    image: recipeFinder,
    description:
      "A user-friendly app to discover recipes based on available ingredients, with step-by-step cooking instructions and nutritional info.",
    github: "https://github.com/prueh/recipe-finder-app",
    tech: "React, Css",
    live: "#",
    
  },
  {
    title: "Smart Inventory Tracker",
    image: smartInventory,
    description:
      "A web app to track and manage inventory efficiently, featuring product listings, stock alerts, and real-time updates.",
    github: "https://github.com/prueh/smart-inventory-tracker",
  },
  {
    title: "To-Do MERN App",
    image: todoMern,
    description:
      "A full-stack MERN application for managing tasks. Users can create, update, delete, and mark tasks as completed, with data stored in MongoDB.",
    github: "https://github.com/prueh/todo-mern-app",
    tech: "Node.js, Express, MongoDB",
    live: "#",
    
  },
];

const Projects = () => (
  <section className="projects" id="projects">
    <h2>Portfolio Projects</h2>
    <p>Some of my work showcasing unique challenges and solutions.</p>

    <div className="projects-grid">
      {projects.map((project) => (
        <div key={project.title} className="project-card">
          <img src={project.image} alt={project.title} className="project-image" />
          <div className="project-info">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <span className="tech">{project.tech}</span>
            <div className="links">
              <a href={project.live} target="_blank" rel="noopener noreferrer">
                Live Site
              </a>
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Projects;
