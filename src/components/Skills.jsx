import React from "react";
import "./Skills.css";

const skills = [
  {
    category: "Security Tools",
    items: [
      { name: "Wazuh (SIEM)", proficiency: 80 },
      { name: "Splunk", proficiency: 70 },
      { name: "pfSense", proficiency: 75 },
      { name: "Autopsy / FTK Imager", proficiency: 70 },
      { name: "MITRE ATT&CK mapping", proficiency: 75 },
    ],
  },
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
      { name: "Git", proficiency: 85 },
    ],
  },
  {
    category: "Learning Now",
    items: [
      { name: "SC-200 exam prep", proficiency: 60 },
    ],
  },
];

const cybersecurityCertifications = [
  {
    category: "Certifications",
    items: [
      { name: "HCIA-Security V4.0", issuer: "Huawei ICT Academy", status: "Completed" },
      { name: "Cloud and Network Security", issuer: "CyberShujaa (Serianu) - Distinction", status: "Completed" },
      { name: "SOC Analyst Program (incl. DFIR module)", issuer: "Cyberster", status: "Completed" },
      { name: "SC-200: Microsoft Security Operations Analyst", issuer: "Microsoft", status: "Scheduled - Sept 6, 2026" },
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
                  style={{ width: '${item.proficiency}%' }}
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
              <strong>{cert.name}</strong> - {cert.issuer} ({cert.status})
            </li>
          ))}
        </ul>
      </div>
    ))}
  </section>
);

export default Skills;
 
