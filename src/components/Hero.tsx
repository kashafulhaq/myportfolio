import { useScrollAnimation } from '../lib/useScrollAnimation';
import './Hero.css';

export default function Hero() {
  const ref = useScrollAnimation();

  return (
    <section className="hero" id="home">
      <div className="hero-container container">
        {/* Left Side */}
        <div className="hero-left" ref={ref}>
          <div className="availability-tag">
            <span className="status-dot"></span>
            Available for work
          </div>

          <h1 className="hero-title">
            Full Stack Developer
            <br />
            <span className="italic-gold">& AI Specialist</span>
          </h1>

          <p className="hero-subtitle">Mobile Development · Backend · Frontend</p>

          <p className="hero-bio">
            Building scalable applications with modern technologies. Expert in Flutter mobile development, AI integration, and full-stack solutions.
          </p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              View Work
            </a>
            <a href="#contact" className="btn">
              Get in Touch
            </a>
          </div>
        </div>

        {/* Right Side - Card */}
        <div className="hero-right" ref={ref}>
          <div className="hero-card">
            {/* Avatar */}
            <div className="avatar-section">
              <div className="avatar">
                <div className="avatar-initials">MKH</div>
              </div>
            </div>

            {/* Role */}
            <div className="role-section">
              <p className="role-label">Full Stack Developer</p>
              <span className="location-badge">Pakistan 🌍</span>
            </div>

            {/* Stats */}
            <div className="stats-section">
              <div className="stat">
                <span className="stat-number">3+</span>
                <span className="stat-label">Projects</span>
              </div>
              <div className="stat">
                <span className="stat-number">2</span>
                <span className="stat-label">Internships</span>
              </div>
              <div className="stat">
                <span className="stat-number">5+</span>
                <span className="stat-label">Stacks</span>
              </div>
              <div className="stat">
                <span className="stat-number">2</span>
                <span className="stat-label">Certifications</span>
              </div>
            </div>

            {/* Divider */}
            <div className="card-divider"></div>

            {/* Social Links */}
            <div className="social-links">
              <a href="https://github.com/kashafulhaq" target="_blank" rel="noopener noreferrer" className="social-link" title="GitHub">
                GitHub
              </a>
              <a href="https://linkedin.com/in/kashafulhaq" target="_blank" rel="noopener noreferrer" className="social-link" title="LinkedIn">
                LinkedIn
              </a>
              <a href="mailto:kashafhaq@gmail.com" className="social-link" title="Email">
                Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
