import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-content">
        <h2>About Me</h2>
        <p>
          I'm Prudence Nthenya. Cybersecurity is where my curiosity actually lives - investigating,
          detecting, and responding to threats. I hold a BSc in Mathematics and
          Computer Science, and I'm currently working toward the SC-200
          (Microsoft Security Operations Analyst) certification.
        </p>
        <p>
          To build hands-on skill, I set up a home SOC lab running Wazuh, Splunk,
          and pfSense across Windows, Kali Linux, and pfSense VMs. I write up every
          exercise the way I'd want a real SOC ticket documented - mapped to MITRE
          ATT&CK, reported against NIST SP 800-61. I've authored a custom Wazuh
          detection rule for an insider-threat scenario, run disk forensics
          investigations with Autopsy, and built a Python vulnerability assessment
          tool that automates CVE lookups and OWASP-aligned checks end to end.
        </p>
      </div>
    </section>
  );
};

export default About;
