import { useState } from 'react';
import { useScrollAnimation } from '../lib/useScrollAnimation';
import './Contact.css';

export default function Contact() {
  const ref = useScrollAnimation();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to a server
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <h2 className="section-title" ref={ref}>
          Let's <span className="italic-gold">Connect</span>
        </h2>

        <div className="contact-grid">
          {/* Left Column */}
          <div className="contact-left" data-scroll-animate>
            <h3>Ready to build together?</h3>
            <p>
              I'm always interested in hearing about new projects and opportunities. Feel free to reach out through any channel.
            </p>

            <div className="contact-links">
              <a href="mailto:kashafhaq@gmail.com" className="contact-link">
                <span className="link-label">Email</span>
                <span className="link-value">kashafhaq@gmail.com</span>
              </a>
              <a href="https://github.com/kashafulhaq" target="_blank" rel="noopener noreferrer" className="contact-link">
                <span className="link-label">GitHub</span>
                <span className="link-value">github.com/kashafulhaq</span>
              </a>
              <a href="https://linkedin.com/in/kashafulhaq" target="_blank" rel="noopener noreferrer" className="contact-link">
                <span className="link-label">LinkedIn</span>
                <span className="link-value">linkedin.com/in/kashafulhaq</span>
              </a>
              <a href="tel:+923001234567" className="contact-link">
                <span className="link-label">Phone</span>
                <span className="link-value">+92 (300) 123-4567</span>
              </a>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="contact-right" data-scroll-animate>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="form-textarea"
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Send Message
              </button>

              {submitted && <p className="form-success">Message sent successfully!</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
