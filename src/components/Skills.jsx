import React from "react";
import "./Skills.css";

const skills = [
  {
    category: "Programming Languages",
    items: [
      { name: "Python", proficiency: 85 },
      { name: "JavaScript", proficiency: 80 },
      { name: "HTML/CSS", proficiency: 90 },
    ],
  },
  {
    category: "Frameworks & Tools",
    items: [
      { name: "React", proficiency: 80 },
      { name: "Node.js", proficiency: 75 },
      { name: "Express.js", proficiency: 70 },
      { name: "MongoDB", proficiency: 65 },
      { name: "Git", proficiency: 85 },
    ],
  },
  {
    category: "Core Competencies",
    items: [
      { name: "REST APIs", proficiency: 80 },
      { name: "UI/UX Design", proficiency: 70 },
      { name: "CRUD Operations", proficiency: 85 },
      { name: "Responsive Design", proficiency: 90 },
    ],
  },
  {
    category: "Learning Now",
    items: [
      { name: "Advanced JavaScript", proficiency: 70 },
    ],
  },
];

const cybersecurityCertifications = [
  {
    category: "Cisco Certifications",
    items: [
      { name: "Introduction to Cybersecurity" },
      { name: "Cyber Threat Management" },
      { name: "Ethical Hacking Essentials" },
    ],
  },
];

const Skills = () => (
  <section className="skills" id="skills">
    <h2>Skills & Cybersecurity Certifications</h2>

    <div className="skills-container">
      {skills.map((group) => (
        <div key={group.category} className="skill-group">
          <h3>{group.category}</h3>
          {group.items.map((item) => (
            <div key={item.name} className="skill">
              <div className="skill-name">{item.name}</div>
              <div className="skill-bar">
                <div
                  className="skill-level"
                  style={{ width: `${item.proficiency}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>

    {cybersecurityCertifications.map((certGroup) => (
      <div key={certGroup.category} className="certifications">
        <h3>{certGroup.category}</h3>
        <ul className="certifications-list">
          {certGroup.items.map((cert, idx) => (
            <li key={idx}>
              {cert.name} (Completed with Certification, Cisco Networking Academy)
            </li>
          ))}
        </ul>
      </div>
    ))}
  </section>
);

export default Skills;
