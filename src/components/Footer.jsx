import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-nav">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
      <div className="footer-social">
        <a href="https://github.com/prueh" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/prudence-nthenya" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
      <p className="footer-copy">© 2025 Prudence Nthenya. All Rights Reserved.</p>
    </footer>
  );
}
