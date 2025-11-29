import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <h2 className="contact-title">Contact</h2>
      <p className="contact-text">
        Feel free to reach out for collaborations, internship opportunities, or tech-related projects.
      </p>

      <div className="contact-info">
        <p><strong>Email:</strong> nthenyaprudence9@gmail.com</p>
        <p>
          <strong>GitHub:</strong> 
          <a href="https://github.com/prueh" target="_blank" rel="noopener noreferrer">
            github.com/prueh
          </a>
        </p>
        <p>
          <strong>LinkedIn:</strong> 
          <a href="https://www.linkedin.com/in/prudence-nthenya" target="_blank" rel="noopener noreferrer">
            linkedin.com/in/prudence-nthenya
          </a>
        </p>
      </div>
    </section>
  );
}
