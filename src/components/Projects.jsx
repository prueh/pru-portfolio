import React from "react";
import smartInventory from "../assets/smart-inventory-tracker.png";
import recipeFinder from "../assets/recipe-finder.png";
import todoMern from "../assets/todo-mern.png";
import "./Projects.css";

const projects = [
  {
    title: "Python Vulnerability Assessment Tool",
    description:
      "An end-to-end security scanner: crawls a target site, fingerprints its technology stack, cross-references detected tech against the NVD for known CVEs, runs passive OWASP Top 10-aligned configuration checks, pulls VirusTotal domain reputation, then generates and emails a PDF report automatically.",
    github: "https://github.com/prueh/vuln_scanner",
    tech: "Python, NVD API, VirusTotal API, OWASP Top 10, SMTP automation",
  },
  {
    title: "M365 Identity Breach Detection - Product Testing",
    description:
      "Simulated account compromise scenarios across a Microsoft 365 tenant for a paid client engagement, delivering structured technical feedback on identity breach detection.",
    tech: "Microsoft 365, Identity threat simulation, Security testing",
  },
  {
    title: "Custom Wazuh Detection Rule - Insider Threat Simulation",
    description:
      "Authored a custom Wazuh rule (Rule ID 100002) mapped to MITRE ATT&CK T1027 (Obfuscated Files or Information) to detect an insider-threat simulation scenario, then wrote a full incident response report against the NIST SP 800-61 lifecycle covering detection, containment, and lessons learned.",
    tech: "Wazuh, Custom rule authoring, MITRE ATT&CK, NIST SP 800-61",
    github: "https://github.com/prueh/Cyber-Security-Labs",
  },
  {
    title: "Disk Image Forensic Investigation - Mantooth.E01",
    description:
      "Full forensic investigation of a provided disk image (Cyberster Week 10 exercise) using Autopsy and supporting tooling to reconstruct file system activity and identify artifacts of interest.",
    tech: "Autopsy, Disk forensics, Artifact analysis",
    github: "https://github.com/prueh/Forencics-Artifact-Analysis-Reports",
  },
  {
    title: "Home SOC Lab",
    description:
      "Self-hosted lab built on QEMU/KVM with Windows, Kali Linux, and pfSense VMs plus a Dockerized Wazuh SIEM, used for hands-on detection and response practice against the same tools used in production SOCs.",
    tech: "QEMU/KVM, Wazuh, Splunk, pfSense, FTK Imager, Autopsy, ANY.RUN",
    github: "https://github.com/prueh/Cyber-Security-Labs",
  },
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
    <p>Security work leads - hands-on detection, forensics, and tooling - followed by earlier development projects.</p>

    <div className="projects-grid">
      {projects.map((project) => (
        <div key={project.title} className="project-card">
          {project.image && (
            <img src={project.image} alt={project.title} className="project-image" />
          )}
          <div className="project-info">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <span className="tech">{project.tech}</span>
            <div className="links">
              {project.live && project.live !== "#" && (
                <a href={project.live} target="_blank" rel="noopener noreferrer">
                  Live Site
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Projects;
