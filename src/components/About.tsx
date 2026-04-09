import { useScrollAnimation } from '../lib/useScrollAnimation';
import './About.css';

export default function About() {
  const ref = useScrollAnimation();

  const highlights = [
    { icon: '💻', title: 'Web Development', desc: 'React, Laravel, Node.js' },
    { icon: '📱', title: 'Mobile Development', desc: 'Flutter, native development' },
    { icon: '🤖', title: 'AI Integration', desc: 'Machine learning applications' },
    { icon: '⚙️', title: 'DevOps', desc: 'Deployment & infrastructure' },
  ];

  const experience = [
    { date: 'Jul – Sep 2025', title: 'Web Dev Intern', company: 'Elevvo Pathways', desc: 'Built web applications and APIs' },
    { date: '2024', title: 'Developer', company: 'Encoder Bytes', desc: 'Full-stack development experience' },
  ];

  return (
    <section className="about section" id="about">
      <div className="container">
        <h2 className="section-title" ref={ref}>
          About <span className="italic-gold">Kashaf</span>
        </h2>

        <div className="about-grid">
          {/* Left Column */}
          <div className="about-left">
            {/* Highlights */}
            <div className="highlights-grid">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="highlight-card gold-border"
                  data-scroll-animate
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <div className="highlight-icon">{item.icon}</div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="about-right">
            <div className="bio-text" data-scroll-animate>
              <p>
                I'm a passionate full-stack developer from Pakistan with expertise in building scalable, user-centric applications. With a strong foundation in web technologies and emerging interests in mobile and AI development, I bring a unique perspective to solving complex problems.
              </p>
              <p>
                My journey in tech has been marked by continuous learning and practical application. From internships at renowned companies to personal projects, I've developed a comprehensive skill set spanning frontend, backend, and emerging technologies. I'm committed to writing clean, maintainable code and creating exceptional user experiences.
              </p>
            </div>

            {/* Experience Timeline */}
            <div className="experience-timeline">
              <h4 className="timeline-title">Experience</h4>
              {experience.map((item, idx) => (
                <div key={idx} className="timeline-item" data-scroll-animate>
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <span className="timeline-date">{item.date}</span>
                    <h5>{item.title}</h5>
                    <p className="timeline-company">{item.company}</p>
                    <p className="timeline-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
